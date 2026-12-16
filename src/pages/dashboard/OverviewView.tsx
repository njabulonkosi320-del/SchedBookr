import React, { useState } from 'react';
import {
  formatDateShort,
  formatPrice,
  getInitials,
  type AppointmentItem,
  type WorkspaceData,
} from '../../types.ts';
import type { DashboardTab } from '../../components/DashboardShell.tsx';

interface OverviewViewProps {
  workspace: WorkspaceData;
  onSelectTab: (tab: DashboardTab) => void;
  onOpenBookingPage: () => void;
  onUpdateAppointmentStatus: (id: number, status: AppointmentItem['status']) => Promise<void>;
}

const AVATAR_TONES = [
  'bg-pale-lavender text-on-tertiary-container',
  'bg-primary-container text-on-primary-container',
  'bg-success-container text-on-success-container',
  'bg-warning-container text-on-warning-container',
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  workspace,
  onSelectTab,
  onOpenBookingPage,
  onUpdateAppointmentStatus,
}) => {
  const [copied, setCopied] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const todayIso = '2026-12-15';
  const { user, business, appointments } = workspace;

  const firstName = user.ownerName.split(' ')[0] || 'Thabo';
  const todaysAppointments = appointments.filter((a) => a.date === todayIso && a.status !== 'cancelled');
  const todayCompleted = todaysAppointments.filter((a) => a.status === 'completed').length;
  const todayRemaining = todaysAppointments.length - todayCompleted;

  const upcomingAppointments = appointments.filter(
    (a) => a.date > todayIso && a.status !== 'cancelled' && a.status !== 'completed',
  );
  const totalBookings = appointments.length;
  const completedAllTime = appointments.filter((a) => a.status === 'completed').length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/book/${business.slug}`);
    } catch {
      // Ignore clipboard permission errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleMarkCompleted = async (id: number) => {
    setUpdatingId(id);
    try {
      await onUpdateAppointmentStatus(id, 'completed');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <>
      {/* Welcome Header & Quick Actions */}
      <section className="flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <p className="font-label text-label-sm text-on-surface-variant">Tuesday, 15 Dec · Cape Town, ZA</p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface">
            Welcome back, {firstName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-sm">
          <button
            type="button"
            onClick={onOpenBookingPage}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              open_in_new
            </span>
            <span>View Booking Page</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('services')}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Add Service</span>
          </button>
        </div>
      </section>

      {/* 4 Key Appointment Statistics */}
      <section aria-label="Booking statistics" className="grid grid-cols-2 lg:grid-cols-4 gap-md">
        <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-xs">
          <span className="font-label text-label-sm text-on-surface-variant">Today&apos;s appointments</span>
          <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tabular-nums">
            {todaysAppointments.length}
          </span>
          <span className="font-body text-body-sm text-secondary">
            {todayCompleted} completed · {todayRemaining} remaining
          </span>
        </article>

        <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-xs">
          <span className="font-label text-label-sm text-on-surface-variant">Upcoming appointments</span>
          <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tabular-nums">
            {upcomingAppointments.length}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">Next 7 days</span>
        </article>

        <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-xs">
          <span className="font-label text-label-sm text-on-surface-variant">Total bookings</span>
          <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tabular-nums">
            {totalBookings}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">In schedule</span>
        </article>

        <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-xs">
          <span className="font-label text-label-sm text-on-surface-variant">Completed appointments</span>
          <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-secondary tabular-nums">
            {completedAllTime}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">All time</span>
        </article>
      </section>

      {/* Today's Appointments & Upcoming Bookings Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* Today's Appointment List (Left 7 cols) */}
        <article className="lg:col-span-7 rounded-xl bg-surface border border-outline overflow-hidden">
          <header className="px-xl py-lg border-b border-outline flex flex-wrap items-center justify-between gap-sm">
            <div className="flex items-center gap-sm">
              <h2 className="font-title text-title-lg text-on-surface">Today&apos;s appointments</h2>
              <span className="px-md py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm tabular-nums">
                {todaysAppointments.length} total
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('appointments')}
              className="font-label text-label-md text-primary hover:underline"
            >
              View all
            </button>
          </header>

          {todaysAppointments.length === 0 ? (
            <div className="px-xl py-3xl text-center flex flex-col items-center gap-sm">
              <span className="material-symbols-outlined text-[28px] text-on-surface-variant" aria-hidden="true">
                event_available
              </span>
              <p className="font-title text-title-md text-on-surface">No appointments scheduled for today</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Share your booking link or add an appointment manually.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-outline">
              {todaysAppointments.map((appt, idx) => {
                const avatarTone = AVATAR_TONES[idx % AVATAR_TONES.length];
                const isCompleted = appt.status === 'completed';
                const isUpcoming = appt.status === 'upcoming';
                return (
                  <div key={appt.id} className="px-xl py-lg flex flex-wrap items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-[200px]">
                      <span
                        className={`w-10 h-10 rounded-full font-label text-label-md flex items-center justify-center shrink-0 ${avatarTone}`}
                      >
                        {getInitials(appt.customerName)}
                      </span>
                      <div>
                        <p className="font-title text-title-md text-on-surface">{appt.customerName}</p>
                        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {appt.serviceName} · {appt.durationMin} min · {formatPrice(appt.priceZar, business.currency)}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-sm">
                      <span className="font-mono text-mono-sm text-on-surface tabular-nums">{appt.startTime}</span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container text-on-surface font-label text-label-sm">
                          <span>Completed</span>
                        </span>
                      ) : isUpcoming ? (
                        <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
                          <span>Upcoming</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                          <span>Confirmed</span>
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={isCompleted || updatingId === appt.id}
                        onClick={() => handleMarkCompleted(appt.id)}
                        className={`px-md py-xs rounded-full border border-outline-strong font-label text-label-sm text-on-surface transition-colors ${
                          isCompleted ? 'opacity-50 cursor-default' : 'hover:bg-surface-container-low'
                        }`}
                      >
                        {isCompleted ? 'Completed' : updatingId === appt.id ? 'Saving...' : 'Mark Completed'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </article>

        {/* Right Column: Upcoming Bookings + Booking Link */}
        <div className="lg:col-span-5 flex flex-col gap-xl">
          <article className="rounded-xl bg-surface border border-outline overflow-hidden">
            <header className="px-xl py-lg border-b border-outline flex items-center justify-between gap-sm">
              <h2 className="font-title text-title-lg text-on-surface">Upcoming bookings</h2>
              <span className="font-label text-label-sm text-on-surface-variant">Next 7 days</span>
            </header>

            {upcomingAppointments.length === 0 ? (
              <div className="px-xl py-xl text-center font-body text-body-sm text-on-surface-variant">
                No upcoming bookings yet.
              </div>
            ) : (
              <div className="divide-y divide-outline">
                {upcomingAppointments.slice(0, 4).map((appt) => (
                  <div key={appt.id} className="px-xl py-md flex items-center justify-between gap-md">
                    <div>
                      <p className="font-title text-title-md text-on-surface">{appt.customerName}</p>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {appt.serviceName} · {formatPrice(appt.priceZar, business.currency)}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-label text-label-sm text-on-surface tabular-nums">
                        {formatDateShort(appt.date)}
                      </p>
                      <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{appt.startTime}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>

          {/* Share Booking Link Card */}
          <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <h2 className="font-title text-title-md text-on-surface">Share your booking page</h2>
              <span
                className={`px-sm py-0.5 rounded-full font-label text-label-sm ${
                  business.isLive
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-surface-container text-on-surface'
                }`}
              >
                {business.isLive ? 'Live' : 'Paused'}
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Customers can book available slots directly—no account required.
            </p>
            <div className="flex items-center justify-between gap-sm rounded-lg bg-surface-container-low border border-outline px-md py-sm">
              <span className="font-mono text-mono-sm text-on-surface truncate">
                schedbookr.com/{business.slug}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="px-md py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shrink-0"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </article>
        </div>
      </section>
    </>
  );
};
