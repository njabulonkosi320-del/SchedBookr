import React, { useState } from 'react';
import { BrandMark } from './BrandMark.tsx';
import { getInitials } from '../types.ts';

export type DashboardTab =
  | 'overview'
  | 'appointments'
  | 'services'
  | 'availability'
  | 'booking-page'
  | 'settings';

interface DashboardShellProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  onNavigate: (path: string) => void;
  onSignOut: () => void;
  businessName: string;
  businessLocation: string;
  businessSlug: string;
  ownerName: string;
  ownerEmail: string;
  activeAppointmentBadge: number;
  children: React.ReactNode;
}

const TAB_TITLES: Record<DashboardTab, string> = {
  overview: 'Overview',
  appointments: 'Appointments',
  services: 'Services',
  availability: 'Availability',
  'booking-page': 'Booking Page',
  settings: 'Settings',
};

const NAV_ITEMS: Array<{ id: DashboardTab; label: string; icon: string }> = [
  { id: 'overview', label: 'Overview', icon: 'dashboard' },
  { id: 'appointments', label: 'Appointments', icon: 'event_note' },
  { id: 'services', label: 'Services', icon: 'design_services' },
  { id: 'availability', label: 'Availability', icon: 'schedule' },
  { id: 'booking-page', label: 'Booking Page', icon: 'language' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export const DashboardShell: React.FC<DashboardShellProps> = ({
  activeTab,
  onSelectTab,
  onNavigate,
  onSignOut,
  businessName,
  businessLocation,
  businessSlug,
  ownerName,
  ownerEmail,
  activeAppointmentBadge,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [copiedSidebar, setCopiedSidebar] = useState(false);

  const initials = getInitials(ownerName);
  const shortLocation = businessLocation.includes('Cape Town') ? 'Cape Town' : businessLocation;

  const handleCopySidebarLink = async () => {
    const url = `${window.location.origin}/book/${businessSlug}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedSidebar(true);
    setTimeout(() => setCopiedSidebar(false), 1600);
  };

  const renderNavLinks = (isMobile = false) => (
    <nav aria-label={isMobile ? 'Mobile Dashboard' : 'Dashboard'} className="flex flex-col gap-xs">
      {NAV_ITEMS.map((item) => {
        const isCurrent = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-current={isCurrent ? 'page' : undefined}
            onClick={() => {
              onSelectTab(item.id);
              if (isMobile) setDrawerOpen(false);
            }}
            className={`w-full flex items-center justify-between px-md py-sm rounded-md font-label text-label-lg transition-colors duration-state-change text-left ${
              isCurrent
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
            }`}
          >
            <span className="flex items-center gap-sm">
              <span
                className={`material-symbols-outlined text-[20px] ${isCurrent ? 'text-primary' : ''}`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </span>
            {item.id === 'appointments' && (
              <span
                className={`px-sm py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                  isCurrent ? 'bg-surface text-on-primary-container' : 'bg-surface-container text-on-surface'
                }`}
              >
                {activeAppointmentBadge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="bg-surface-container-low text-on-surface font-body antialiased min-h-screen flex">
      {/* Desktop Persistent Left Sidebar (240px) */}
      <aside className="hidden lg:flex lg:w-[240px] lg:shrink-0 flex-col justify-between bg-surface border-r border-outline p-lg min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col gap-2xl">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-sm px-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full w-fit"
          >
            <BrandMark />
          </button>
          {renderNavLinks(false)}
        </div>

        {/* Bottom Business Link Card */}
        <div className="rounded-lg bg-surface-container-low border border-outline p-md flex flex-col gap-sm">
          <div className="flex items-center justify-between gap-xs">
            <span className="font-label text-label-sm text-on-surface-variant">Your booking link</span>
            <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
          </div>
          <span className="font-mono text-mono-sm text-on-surface truncate">schedbookr.com/{businessSlug}</span>
          <button
            type="button"
            onClick={handleCopySidebarLink}
            className="w-full py-xs px-sm rounded-full bg-surface border border-outline-strong font-label text-label-sm text-on-surface transition-colors duration-state-change hover:bg-surface-container"
          >
            {copiedSidebar ? 'Copied' : 'Copy link'}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-primary-navy/30"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[260px] bg-surface border-r border-outline p-lg flex flex-col justify-between min-h-screen">
            <div className="flex flex-col gap-2xl">
              <div className="flex items-center justify-between">
                <button type="button" onClick={() => onNavigate('/')}>
                  <BrandMark variant="compact" />
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-on-surface"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              {renderNavLinks(true)}
            </div>
          </aside>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar with Profile Menu */}
        <header className="sticky top-0 z-30 bg-surface border-b border-outline px-lg lg:px-2xl h-[68px] flex items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open dashboard menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low border border-outline text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>
            <div className="flex items-center gap-sm">
              <span className="font-title text-title-md text-on-surface">{TAB_TITLES[activeTab]}</span>
              <span className="hidden sm:inline-block text-outline-strong" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline-block font-body text-body-sm text-on-surface-variant truncate max-w-[280px]">
                {businessName} ({shortLocation})
              </span>
            </div>
          </div>

          {/* Profile Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((v) => !v)}
              aria-expanded={profileMenuOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-sm px-sm py-xs rounded-full border border-outline bg-surface hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <span className="w-8 h-8 rounded-full bg-primary-navy text-white font-label text-label-sm flex items-center justify-center shrink-0">
                {initials}
              </span>
              <span className="hidden sm:inline font-label text-label-md text-on-surface">{ownerName}</span>
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">
                expand_more
              </span>
            </button>
            {profileMenuOpen && (
              <div className="absolute right-0 mt-sm w-56 rounded-lg bg-surface border border-outline shadow-[0_16px_40px_-12px_rgba(20,33,61,0.12)] p-xs z-40">
                <div className="px-md py-sm border-b border-outline">
                  <p className="font-label text-label-md text-on-surface">{ownerName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant truncate">{ownerEmail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onSelectTab('settings');
                  }}
                  className="w-full text-left block px-md py-sm rounded-sm font-body text-body-sm text-on-surface hover:bg-surface-container-low"
                >
                  Account settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full text-left block px-md py-sm rounded-sm font-body text-body-sm text-error hover:bg-error-container"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Workspace Content */}
        <main className="flex-1 p-lg lg:p-2xl max-w-[1200px] w-full mx-auto flex flex-col gap-xl">{children}</main>
      </div>
    </div>
  );
};
