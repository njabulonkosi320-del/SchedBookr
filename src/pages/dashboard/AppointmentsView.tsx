import React, { useMemo, useState } from 'react';
import {
  formatDateShort,
  formatPrice,
  getInitials,
  type AppointmentItem,
  type WorkspaceData,
} from '../../types.ts';

interface AppointmentsViewProps {
  workspace: WorkspaceData;
  onCreateAppointment: (input: {
    customerName: string;
    customerPhone: string;
    serviceId: number | null;
    serviceName: string;
    durationMin: number;
    priceZar: number;
    date: string;
    startTime: string;
  }) => Promise<void>;
  onUpdateStatus: (id: number, status: AppointmentItem['status']) => Promise<void>;
}

const AVATAR_TONES = [
  'bg-pale-lavender text-on-tertiary-container',
  'bg-primary-container text-on-primary-container',
  'bg-success-container text-on-success-container',
  'bg-warning-container text-on-warning-container',
];

export const AppointmentsView: React.FC<AppointmentsViewProps> = ({
  workspace,
  onCreateAppointment,
  onUpdateStatus,
}) => {
  const { business, services, appointments } = workspace;
  const [statusFilter, setStatusFilter] = useState<'all' | AppointmentItem['status']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [copied, setCopied] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<number>(services[0]?.id ?? 0);
  const [apptDate, setApptDate] = useState('2026-12-15');
  const [apptTime, setApptTime] = useState('16:00');
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);

  const counts = useMemo(() => {
    return {
      all: appointments.length,
      confirmed: appointments.filter((a) => a.status === 'confirmed').length,
      upcoming: appointments.filter((a) => a.status === 'upcoming').length,
      completed: appointments.filter((a) => a.status === 'completed').length,
      cancelled: appointments.filter((a) => a.status === 'cancelled').length,
    };
  }, [appointments]);

  const serviceNames = useMemo(() => {
    const set = new Set<string>(services.map((s) => s.name));
    appointments.forEach((a) => set.add(a.serviceName));
    return Array.from(set);
  }, [services, appointments]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((a) => {
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      const matchService = serviceFilter === 'all' || a.serviceName === serviceFilter;
      const matchSearch =
        !q || a.customerName.toLowerCase().includes(q) || a.customerPhone.toLowerCase().includes(q);
      return matchStatus && matchService && matchSearch;
    });
  }, [appointments, statusFilter, serviceFilter, searchQuery]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/book/${business.slug}`);
    } catch {
      // Ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleStatusChange = async (id: number, status: AppointmentItem['status']) => {
    setBusyId(id);
    try {
      await onUpdateStatus(id, status);
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveNew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custPhone.trim()) return;
    const svc = services.find((s) => s.id === selectedServiceId) || services[0];
    setSaving(true);
    try {
      await onCreateAppointment({
        customerName: custName.trim(),
        customerPhone: custPhone.trim(),
        serviceId: svc?.id ?? null,
        serviceName: svc?.name ?? 'Signature Fade & Beard',
        durationMin: svc?.durationMin ?? 45,
        priceZar: svc?.priceZar ?? 350,
        date: apptDate,
        startTime: apptTime,
      });
      setCustName('');
      setCustPhone('');
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Page Header & Primary Action */}
      <section className="flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <p className="font-label text-label-sm text-on-surface-variant">Tuesday, 15 Dec · Cape Town, ZA</p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface">
            Appointments
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-sm">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              content_copy
            </span>
            <span>{copied ? 'Copied' : 'Copy Booking Link'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedServiceId(services[0]?.id ?? 0);
              setModalOpen(true);
            }}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>New Appointment</span>
          </button>
        </div>
      </section>

      {/* Filter Tabs + Search & Service Filter Toolbar */}
      <section aria-label="Filter appointments" className="rounded-xl bg-surface border border-outline p-lg flex flex-col gap-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-md">
          <div role="tablist" aria-label="Appointment status" className="flex flex-wrap items-center gap-xs">
            {(
              [
                ['all', 'All', counts.all],
                ['confirmed', 'Confirmed', counts.confirmed],
                ['upcoming', 'Upcoming', counts.upcoming],
                ['completed', 'Completed', counts.completed],
                ['cancelled', 'Cancelled', counts.cancelled],
              ] as const
            ).map(([key, label, count]) => {
              const active = statusFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(key)}
                  className={`px-md py-xs rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                    active
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  {label} <span className="tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-sm">
            <div className="relative flex-1 sm:w-52">
              <span
                className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search customer name or phone"
                placeholder="Search customer or phone..."
                className="w-full pl-9 pr-md py-xs rounded-full bg-surface-container-low border border-outline font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
              />
            </div>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              aria-label="Filter by service"
              className="px-md py-xs rounded-full bg-surface-container-low border border-outline font-label text-label-md text-on-surface focus:border-primary focus:ring-primary"
            >
              <option value="all">All services</option>
              {serviceNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Appointments Table / List */}
      <section aria-label="Appointments list" className="rounded-xl bg-surface border border-outline overflow-hidden">
        <div className="hidden md:grid md:grid-cols-12 gap-md px-xl py-md bg-surface-container-low border-b border-outline">
          <span className="md:col-span-3 font-label text-label-sm text-on-surface-variant">Customer</span>
          <span className="md:col-span-3 font-label text-label-sm text-on-surface-variant">Service &amp; Price</span>
          <span className="md:col-span-2 font-label text-label-sm text-on-surface-variant">Date &amp; Time</span>
          <span className="md:col-span-2 font-label text-label-sm text-on-surface-variant">Status</span>
          <span className="md:col-span-2 font-label text-label-sm text-on-surface-variant text-right">Actions</span>
        </div>

        {filtered.length === 0 ? (
          <div className="px-xl py-3xl text-center flex flex-col items-center gap-sm">
            <span className="material-symbols-outlined text-[32px] text-on-surface-variant" aria-hidden="true">
              event_busy
            </span>
            <p className="font-title text-title-md text-on-surface">No matching appointments</p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Try clearing your search or switching status filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-outline">
            {filtered.map((appt, idx) => {
              const avatarTone =
                appt.status === 'cancelled'
                  ? 'bg-error-container text-on-error-container'
                  : appt.status === 'completed'
                    ? 'bg-surface-container text-on-surface'
                    : AVATAR_TONES[idx % AVATAR_TONES.length];

              return (
                <article
                  key={appt.id}
                  className="px-xl py-lg grid grid-cols-1 md:grid-cols-12 gap-md items-center"
                >
                  <div className="md:col-span-3 flex items-center gap-md min-w-0">
                    <span
                      className={`w-10 h-10 rounded-full font-label text-label-md flex items-center justify-center shrink-0 ${avatarTone}`}
                    >
                      {getInitials(appt.customerName)}
                    </span>
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">{appt.customerName}</p>
                      <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums truncate">
                        {appt.customerPhone}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-3 min-w-0">
                    <p className="font-label text-label-lg text-on-surface truncate">{appt.serviceName}</p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {appt.durationMin} min · {formatPrice(appt.priceZar, business.currency)}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="font-label text-label-md text-on-surface tabular-nums">
                      {formatDateShort(appt.date)}
                    </p>
                    <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{appt.startTime}</p>
                  </div>

                  <div className="md:col-span-2">
                    {appt.status === 'confirmed' && (
                      <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                        <span>Confirmed</span>
                      </span>
                    )}
                    {appt.status === 'upcoming' && (
                      <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
                        <span>Upcoming</span>
                      </span>
                    )}
                    {appt.status === 'completed' && (
                      <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container text-on-surface font-label text-label-sm">
                        <span>Completed</span>
                      </span>
                    )}
                    {appt.status === 'cancelled' && (
                      <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-error-container text-on-error-container font-label text-label-sm">
                        <span>Cancelled</span>
                      </span>
                    )}
                  </div>

                  <div className="md:col-span-2 flex flex-wrap items-center md:justify-end gap-xs">
                    {appt.status === 'completed' ? (
                      <span className="font-label text-label-sm text-on-surface-variant">Done</span>
                    ) : appt.status === 'cancelled' ? (
                      <span className="font-label text-label-sm text-on-surface-variant">Closed</span>
                    ) : (
                      <>
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleStatusChange(appt.id, 'completed')}
                          className="px-md py-xs rounded-full border border-outline-strong font-label text-label-sm text-on-surface hover:bg-surface-container-low disabled:opacity-50"
                        >
                          Complete
                        </button>
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleStatusChange(appt.id, 'cancelled')}
                          aria-label={`Cancel appointment for ${appt.customerName}`}
                          className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface-variant hover:bg-error-container hover:text-error disabled:opacity-50"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            close
                          </span>
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* New Appointment Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-lg">
          <div
            className="fixed inset-0 bg-primary-navy/30"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-appt-title"
            className="relative z-10 w-full max-w-[460px] rounded-xl bg-surface border border-outline shadow-[0_24px_56px_-16px_rgba(20,33,61,0.18)] p-2xl flex flex-col gap-lg"
          >
            <div className="flex items-center justify-between gap-md">
              <h2 id="new-appt-title" className="font-headline text-headline-sm text-on-surface">
                New appointment
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form onSubmit={handleSaveNew} className="flex flex-col gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">Customer name</span>
                <input
                  type="text"
                  required
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="e.g. Lerato Molefe"
                  className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">Phone number</span>
                <input
                  type="tel"
                  required
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="+27 82 000 0000"
                  className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-primary"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">Service</span>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(Number(e.target.value))}
                  className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} · {s.durationMin} min · {formatPrice(s.priceZar, business.currency)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">Date</span>
                  <input
                    type="date"
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                    className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">Time</span>
                  <input
                    type="time"
                    value={apptTime}
                    onChange={(e) => setApptTime(e.target.value)}
                    className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-primary"
                  />
                </label>
              </div>
              <div className="flex items-center justify-end gap-sm pt-sm">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-xl py-sm rounded-full border border-outline-strong font-label text-label-lg text-on-surface hover:bg-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] hover:opacity-90 disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
