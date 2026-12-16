import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { authFetch, logOut, supabase } from './lib/supabase.ts';
import { LandingPage } from './pages/LandingPage.tsx';
import { AuthPage } from './pages/AuthPage.tsx';
import { PublicBookingPage } from './pages/PublicBookingPage.tsx';
import { DashboardShell, type DashboardTab } from './components/DashboardShell.tsx';
import { OverviewView } from './pages/dashboard/OverviewView.tsx';
import { AppointmentsView } from './pages/dashboard/AppointmentsView.tsx';
import { ServicesView } from './pages/dashboard/ServicesView.tsx';
import { AvailabilityView } from './pages/dashboard/AvailabilityView.tsx';
import { BookingPageView } from './pages/dashboard/BookingPageView.tsx';
import { SettingsView } from './pages/dashboard/SettingsView.tsx';
import type {
  AppointmentItem,
  BlockedDateItem,
  Business,
  OwnerUser,
  ServiceItem,
  WeeklyHour,
  WorkspaceData,
} from './types.ts';

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].replace(/\/+$/, '');
  return clean || '/';
}

function getDashboardTab(pathname: string): DashboardTab | null {
  if (pathname === '/dashboard') return 'overview';
  if (pathname === '/dashboard/appointments') return 'appointments';
  if (pathname === '/dashboard/services') return 'services';
  if (pathname === '/dashboard/availability') return 'availability';
  if (pathname === '/dashboard/booking-page') return 'booking-page';
  if (pathname === '/dashboard/settings') return 'settings';
  return null;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => normalizePath(window.location.pathname));
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<SupabaseUser | null>(null);
  const [workspace, setWorkspace] = useState<WorkspaceData | null>(null);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);

  const navigate = useCallback((targetPath: string) => {
    const next = normalizePath(targetPath);
    if (next !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', next);
    }
    setPathname(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const loadWorkspace = useCallback(async (businessName?: string) => {
    setWorkspaceError(null);
    try {
      const res = await authFetch('/api/dashboard/bootstrap', {
        method: 'POST',
        body: JSON.stringify(businessName ? { businessName } : {}),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to load workspace');
      }
      setWorkspace(data as WorkspaceData);
    } catch (err: unknown) {
      setWorkspaceError(err instanceof Error ? err.message : 'Unable to load workspace');
    }
  }, []);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user ?? null;
      setAuthUser(user);
      setAuthReady(true);
      if (user && (event === 'INITIAL_SESSION' || event === 'SIGNED_IN')) {
        const businessName = user.user_metadata['business_name'];
        window.setTimeout(() => {
          void loadWorkspace(typeof businessName === 'string' ? businessName : undefined);
        }, 0);
      } else if (!user) {
        setWorkspace(null);
      }
    });
    return () => subscription.unsubscribe();
  }, [loadWorkspace]);

  const dashboardTab = useMemo(() => getDashboardTab(pathname), [pathname]);

  // Redirect unauthenticated users away from protected dashboard paths
  useEffect(() => {
    if (!authReady) return;
    if (dashboardTab && !authUser) {
      navigate('/login');
    }
  }, [authReady, dashboardTab, authUser, navigate]);

  useEffect(() => {
    if (authReady && authUser && pathname === '/login') {
      navigate('/dashboard');
    }
  }, [authReady, authUser, pathname, navigate]);

  const handleSignOut = async () => {
    await logOut();
    setWorkspace(null);
    navigate('/login');
  };

  const handleSelectTab = (tab: DashboardTab) => {
    navigate(tab === 'overview' ? '/dashboard' : `/dashboard/${tab}`);
  };

  const handleUpdateAppointmentStatus = async (id: number, status: AppointmentItem['status']) => {
    const res = await authFetch(`/api/dashboard/appointments/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to update appointment');
    const updated = payload.appointment as AppointmentItem;
    setWorkspace((prev) =>
      prev
        ? {
            ...prev,
            appointments: prev.appointments.map((a) => (a.id === id ? updated : a)),
          }
        : prev,
    );
  };

  const handleCreateAppointment = async (input: {
    customerName: string;
    customerPhone: string;
    serviceId: number | null;
    serviceName: string;
    durationMin: number;
    priceZar: number;
    date: string;
    startTime: string;
  }) => {
    const res = await authFetch('/api/dashboard/appointments', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to create appointment');
    const created = payload.appointment as AppointmentItem;
    setWorkspace((prev) =>
      prev
        ? {
            ...prev,
            appointments: [created, ...prev.appointments],
          }
        : prev,
    );
  };

  const handleSaveService = async (input: {
    id?: number;
    name: string;
    category: string;
    description: string;
    durationMin: number;
    priceZar: number;
  }) => {
    const res = await authFetch('/api/dashboard/services', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to save service');
    const saved = payload.service as ServiceItem;
    setWorkspace((prev) => {
      if (!prev) return prev;
      const exists = prev.services.some((s) => s.id === saved.id);
      return {
        ...prev,
        services: exists
          ? prev.services.map((s) => (s.id === saved.id ? saved : s))
          : [...prev.services, saved],
      };
    });
  };

  const handleToggleServiceStatus = async (id: number, status: 'active' | 'paused') => {
    const res = await authFetch(`/api/dashboard/services/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to update service status');
    const updated = payload.service as ServiceItem;
    setWorkspace((prev) =>
      prev
        ? {
            ...prev,
            services: prev.services.map((s) => (s.id === id ? updated : s)),
          }
        : prev,
    );
  };

  const handleSaveAvailability = async (input: {
    slotIntervalMin: number;
    bufferMin: number;
    minNoticeHours: number;
    hours: WeeklyHour[];
  }) => {
    const res = await authFetch('/api/dashboard/availability', {
      method: 'PUT',
      body: JSON.stringify(input),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to save availability');
    const weeklyHours = payload.weeklyHours as WeeklyHour[];
    setWorkspace((prev) =>
      prev
        ? {
            ...prev,
            business: {
              ...prev.business,
              slotIntervalMin: input.slotIntervalMin,
              bufferMin: input.bufferMin,
              minNoticeHours: input.minNoticeHours,
            },
            weeklyHours,
          }
        : prev,
    );
  };

  const handleAddBlockedDate = async (date: string, reason: string) => {
    const res = await authFetch('/api/dashboard/blocked-dates', {
      method: 'POST',
      body: JSON.stringify({ date, reason }),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to block date');
    const created = payload.blockedDate as BlockedDateItem;
    setWorkspace((prev) =>
      prev
        ? {
            ...prev,
            blockedDates: [...prev.blockedDates, created].sort((a, b) => a.date.localeCompare(b.date)),
          }
        : prev,
    );
  };

  const handleRemoveBlockedDate = async (id: number) => {
    const res = await authFetch(`/api/dashboard/blocked-dates/${id}`, {
      method: 'DELETE',
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to remove blocked date');
    setWorkspace((prev) =>
      prev
        ? {
            ...prev,
            blockedDates: prev.blockedDates.filter((b) => b.id !== id),
          }
        : prev,
    );
  };

  const handleSaveBookingPage = async (input: {
    slug: string;
    name: string;
    location: string;
    bio: string;
    instructions: string;
    isLive: boolean;
  }) => {
    const res = await authFetch('/api/dashboard/booking-page', {
      method: 'PUT',
      body: JSON.stringify(input),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to update booking page');
    const updatedBiz = payload.business as Business;
    setWorkspace((prev) => (prev ? { ...prev, business: updatedBiz } : prev));
  };

  const handleSaveSettings = async (input: {
    ownerName: string;
    phone: string;
    country: string;
    currency: string;
    timezone: string;
    notifySmsConfirm: boolean;
    notifyReminder24h: boolean;
    notifyEmailAlert: boolean;
  }) => {
    const res = await authFetch('/api/dashboard/settings', {
      method: 'PUT',
      body: JSON.stringify(input),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Failed to save settings');
    const updatedUser = payload.user as OwnerUser;
    const updatedBiz = payload.business as Business;
    setWorkspace((prev) =>
      prev
        ? {
            ...prev,
            user: updatedUser,
            business: updatedBiz,
          }
        : prev,
    );
  };

  const handleDeleteAccount = async () => {
    const res = await authFetch('/api/dashboard/account', {
      method: 'DELETE',
    });
    if (!res.ok) {
      const payload = await res.json();
      throw new Error(payload.error || 'Failed to delete account');
    }
    await logOut('local');
    setWorkspace(null);
    navigate('/');
  };

  // Public customer booking page (/book or /book/:slug)
  if (pathname === '/book' || pathname.startsWith('/book/')) {
    const slug = pathname === '/book' ? 'kloofstreet' : pathname.slice('/book/'.length);
    return <PublicBookingPage slug={slug} onNavigate={navigate} />;
  }

  // Auth page (/login)
  if (pathname === '/login') {
    return <AuthPage onNavigate={navigate} />;
  }

  // Business Dashboard routes (/dashboard/*)
  if (dashboardTab) {
    if (!authReady || (authUser && !workspace && !workspaceError)) {
      return (
        <div className="bg-surface-container-low text-on-surface font-body antialiased min-h-screen flex items-center justify-center px-lg">
          <div className="rounded-xl bg-surface border border-outline p-2xl text-center">
            <p className="font-title text-title-md text-on-surface">Loading your workspace...</p>
          </div>
        </div>
      );
    }

    if (!authUser) {
      return null;
    }

    if (workspaceError || !workspace) {
      return (
        <div className="bg-surface-container-low text-on-surface font-body antialiased min-h-screen flex items-center justify-center px-lg">
          <div className="max-w-[440px] w-full rounded-xl bg-surface border border-outline p-2xl text-center flex flex-col items-center gap-md">
            <h1 className="font-headline text-headline-sm text-on-surface">Unable to open workspace</h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              {workspaceError || 'Something went wrong while loading your business schedule.'}
            </p>
            <div className="flex items-center gap-sm">
              <button
                type="button"
                onClick={() => loadWorkspace()}
                className="px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg"
              >
                Retry
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-xl py-sm rounded-full border border-outline-strong font-label text-label-lg text-on-surface"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      );
    }

    const activeAppointmentBadge = workspace.appointments.filter(
      (a) => a.status === 'confirmed' || a.status === 'upcoming',
    ).length;

    return (
      <DashboardShell
        activeTab={dashboardTab}
        onSelectTab={handleSelectTab}
        onNavigate={navigate}
        onSignOut={handleSignOut}
        businessName={workspace.business.name}
        businessLocation={workspace.business.location}
        businessSlug={workspace.business.slug}
        ownerName={workspace.user.ownerName}
        ownerEmail={workspace.user.email}
        activeAppointmentBadge={activeAppointmentBadge}
      >
        {dashboardTab === 'overview' && (
          <OverviewView
            workspace={workspace}
            onSelectTab={handleSelectTab}
            onOpenBookingPage={() => navigate(`/book/${workspace.business.slug}`)}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
          />
        )}
        {dashboardTab === 'appointments' && (
          <AppointmentsView
            workspace={workspace}
            onCreateAppointment={handleCreateAppointment}
            onUpdateStatus={handleUpdateAppointmentStatus}
          />
        )}
        {dashboardTab === 'services' && (
          <ServicesView
            workspace={workspace}
            onSaveService={handleSaveService}
            onToggleServiceStatus={handleToggleServiceStatus}
          />
        )}
        {dashboardTab === 'availability' && (
          <AvailabilityView
            workspace={workspace}
            onSaveAvailability={handleSaveAvailability}
            onAddBlockedDate={handleAddBlockedDate}
            onRemoveBlockedDate={handleRemoveBlockedDate}
          />
        )}
        {dashboardTab === 'booking-page' && (
          <BookingPageView
            workspace={workspace}
            onOpenPublicPage={(slug) => navigate(`/book/${slug}`)}
            onSaveBookingPage={handleSaveBookingPage}
          />
        )}
        {dashboardTab === 'settings' && (
          <SettingsView
            workspace={workspace}
            onSaveSettings={handleSaveSettings}
            onDeleteAccount={handleDeleteAccount}
          />
        )}
      </DashboardShell>
    );
  }

  // Default: Marketing Landing Page (/)
  return <LandingPage onNavigate={navigate} isSignedIn={Boolean(authUser)} />;
}
