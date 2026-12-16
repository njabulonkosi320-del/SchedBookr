import React, { useMemo, useState } from 'react';
import { formatDateWithYear, type WeeklyHour, type WorkspaceData } from '../../types.ts';

interface AvailabilityViewProps {
  workspace: WorkspaceData;
  onSaveAvailability: (input: {
    slotIntervalMin: number;
    bufferMin: number;
    minNoticeHours: number;
    hours: WeeklyHour[];
  }) => Promise<void>;
  onAddBlockedDate: (date: string, reason: string) => Promise<void>;
  onRemoveBlockedDate: (id: number) => Promise<void>;
}

const ORDERED_DAYS: Array<{ dayOfWeek: number; label: string }> = [
  { dayOfWeek: 1, label: 'Monday' },
  { dayOfWeek: 2, label: 'Tuesday' },
  { dayOfWeek: 3, label: 'Wednesday' },
  { dayOfWeek: 4, label: 'Thursday' },
  { dayOfWeek: 5, label: 'Friday' },
  { dayOfWeek: 6, label: 'Saturday' },
  { dayOfWeek: 0, label: 'Sunday' },
];

export const AvailabilityView: React.FC<AvailabilityViewProps> = ({
  workspace,
  onSaveAvailability,
  onAddBlockedDate,
  onRemoveBlockedDate,
}) => {
  const { business, weeklyHours, blockedDates } = workspace;

  const [hoursState, setHoursState] = useState<WeeklyHour[]>(() =>
    ORDERED_DAYS.map((d) => {
      const found = weeklyHours.find((w) => w.dayOfWeek === d.dayOfWeek);
      return (
        found || {
          dayOfWeek: d.dayOfWeek,
          isOpen: d.dayOfWeek !== 0,
          openTime: d.dayOfWeek === 6 ? '09:00' : '08:30',
          closeTime: d.dayOfWeek === 6 ? '14:00' : d.dayOfWeek === 4 || d.dayOfWeek === 5 ? '18:00' : '17:30',
          breakStart: d.dayOfWeek >= 1 && d.dayOfWeek <= 5 ? '13:00' : null,
          breakEnd: d.dayOfWeek >= 1 && d.dayOfWeek <= 5 ? '13:30' : null,
        }
      );
    }),
  );

  const [slotIntervalMin, setSlotIntervalMin] = useState<number>(business.slotIntervalMin || 30);
  const [bufferMin, setBufferMin] = useState<number>(business.bufferMin ?? 10);
  const [minNoticeHours, setMinNoticeHours] = useState<number>(business.minNoticeHours ?? 2);

  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [copied, setCopied] = useState(false);

  const [addingBlocked, setAddingBlocked] = useState(false);
  const [newBlockedDate, setNewBlockedDate] = useState('2026-12-26');
  const [newBlockedReason, setNewBlockedReason] = useState('Day of Goodwill · Closed');
  const [addingBusy, setAddingBusy] = useState(false);

  const openDaysCount = useMemo(() => hoursState.filter((h) => h.isOpen).length, [hoursState]);

  const handleToggleDay = (dayOfWeek: number) => {
    setHoursState((prev) =>
      prev.map((row) => (row.dayOfWeek === dayOfWeek ? { ...row, isOpen: !row.isOpen } : row)),
    );
  };

  const handleTimeChange = (dayOfWeek: number, field: 'openTime' | 'closeTime', value: string) => {
    setHoursState((prev) =>
      prev.map((row) => (row.dayOfWeek === dayOfWeek ? { ...row, [field]: value } : row)),
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSaveAvailability({
        slotIntervalMin,
        bufferMin,
        minNoticeHours,
        hours: hoursState,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 1800);
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/book/${business.slug}`);
    } catch {
      // Ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleCreateBlocked = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlockedDate) return;
    setAddingBusy(true);
    try {
      await onAddBlockedDate(newBlockedDate, newBlockedReason.trim() || 'Closed');
      setAddingBlocked(false);
      setNewBlockedReason('');
    } finally {
      setAddingBusy(false);
    }
  };

  return (
    <>
      {/* Page Header & Save Action */}
      <section className="flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <p className="font-label text-label-sm text-on-surface-variant">
            {business.timezone || 'Africa/Johannesburg (SAST, UTC+2)'} · Cape Town, ZA
          </p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface">Availability</h1>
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
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
          >
            <span>{saving ? 'Saving...' : savedToast ? 'Schedule Saved' : 'Save Schedule'}</span>
          </button>
        </div>
      </section>

      {/* Weekly Schedule & Rules Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* Left 8 Cols: Weekly Working Hours */}
        <article className="lg:col-span-8 rounded-xl bg-surface border border-outline overflow-hidden">
          <header className="px-xl py-lg border-b border-outline flex flex-wrap items-center justify-between gap-sm">
            <div>
              <h2 className="font-title text-title-lg text-on-surface">Weekly working hours</h2>
              <p className="font-body text-body-sm text-on-surface-variant text-balance">
                Customers can only book open slots within these hours.
              </p>
            </div>
            <span className="px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm tabular-nums">
              {openDaysCount} {openDaysCount === 1 ? 'day' : 'days'} open
            </span>
          </header>

          <div className="divide-y divide-outline">
            {ORDERED_DAYS.map((dayMeta) => {
              const row = hoursState.find((h) => h.dayOfWeek === dayMeta.dayOfWeek)!;
              return (
                <div
                  key={dayMeta.dayOfWeek}
                  className="px-xl py-md flex flex-col sm:flex-row sm:items-center justify-between gap-md"
                >
                  <div className="flex items-center gap-md w-36 shrink-0">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={row.isOpen}
                      aria-label={`Toggle ${dayMeta.label} availability`}
                      onClick={() => handleToggleDay(dayMeta.dayOfWeek)}
                      className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-state-change ${
                        row.isOpen ? 'bg-primary justify-end' : 'bg-surface-container-high justify-start'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                    </button>
                    <span className="font-title text-title-md text-on-surface">{dayMeta.label}</span>
                  </div>

                  {row.isOpen ? (
                    <div className="flex flex-wrap items-center gap-sm">
                      <input
                        type="time"
                        aria-label={`${dayMeta.label} start time`}
                        value={row.openTime}
                        onChange={(e) => handleTimeChange(dayMeta.dayOfWeek, 'openTime', e.target.value)}
                        className="rounded-md border border-outline bg-surface-container-low px-sm py-xs font-mono text-mono-sm text-on-surface tabular-nums focus:border-primary focus:ring-primary"
                      />
                      <span className="font-body text-body-sm text-on-surface-variant">to</span>
                      <input
                        type="time"
                        aria-label={`${dayMeta.label} end time`}
                        value={row.closeTime}
                        onChange={(e) => handleTimeChange(dayMeta.dayOfWeek, 'closeTime', e.target.value)}
                        className="rounded-md border border-outline bg-surface-container-low px-sm py-xs font-mono text-mono-sm text-on-surface tabular-nums focus:border-primary focus:ring-primary"
                      />
                      {row.breakStart && row.breakEnd && (
                        <span className="px-sm py-xs rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm tabular-nums">
                          Break {row.breakStart}–{row.breakEnd}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="px-md py-xs rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm w-fit">
                      Unavailable
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </article>

        {/* Right 4 Cols: Booking Rules & Blocked Dates */}
        <div className="lg:col-span-4 flex flex-col gap-xl">
          {/* Booking Rules Card */}
          <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-lg">
            <h2 className="font-title text-title-lg text-on-surface">Booking rules</h2>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Slot interval</span>
              <select
                value={slotIntervalMin}
                onChange={(e) => setSlotIntervalMin(Number(e.target.value))}
                className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              >
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
              </select>
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Buffer between appointments</span>
              <select
                value={bufferMin}
                onChange={(e) => setBufferMin(Number(e.target.value))}
                className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              >
                <option value={0}>No buffer</option>
                <option value={5}>5 minutes</option>
                <option value={10}>10 minutes</option>
                <option value={15}>15 minutes</option>
              </select>
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Minimum notice</span>
              <select
                value={minNoticeHours}
                onChange={(e) => setMinNoticeHours(Number(e.target.value))}
                className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              >
                <option value={1}>1 hour before</option>
                <option value={2}>2 hours before</option>
                <option value={0}>Same day</option>
                <option value={24}>24 hours before</option>
              </select>
            </label>
          </article>

          {/* Blocked Dates / Public Holidays */}
          <article className="rounded-xl bg-surface border border-outline overflow-hidden">
            <header className="px-xl py-lg border-b border-outline flex items-center justify-between gap-sm">
              <h2 className="font-title text-title-lg text-on-surface">Blocked dates</h2>
              <button
                type="button"
                onClick={() => setAddingBlocked((v) => !v)}
                className="font-label text-label-md text-primary hover:underline"
              >
                {addingBlocked ? 'Cancel' : '+ Block date'}
              </button>
            </header>

            {addingBlocked && (
              <form
                onSubmit={handleCreateBlocked}
                className="px-xl py-md bg-surface-container-low border-b border-outline flex flex-col gap-sm"
              >
                <input
                  type="date"
                  required
                  value={newBlockedDate}
                  onChange={(e) => setNewBlockedDate(e.target.value)}
                  className="rounded-md border border-outline bg-surface px-sm py-xs font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-primary"
                />
                <input
                  type="text"
                  value={newBlockedReason}
                  onChange={(e) => setNewBlockedReason(e.target.value)}
                  placeholder="Reason (e.g. Public Holiday · Closed)"
                  className="rounded-md border border-outline bg-surface px-sm py-xs font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary"
                />
                <button
                  type="submit"
                  disabled={addingBusy}
                  className="w-full py-xs px-md rounded-full bg-primary text-on-primary font-label text-label-sm hover:opacity-90 disabled:opacity-60"
                >
                  {addingBusy ? 'Blocking...' : 'Add Blocked Date'}
                </button>
              </form>
            )}

            {blockedDates.length === 0 ? (
              <div className="px-xl py-xl text-center font-body text-body-sm text-on-surface-variant">
                No blocked dates configured.
              </div>
            ) : (
              <div className="divide-y divide-outline">
                {blockedDates.map((item) => (
                  <div key={item.id} className="px-xl py-md flex items-center justify-between gap-md">
                    <div>
                      <p className="font-title text-title-md text-on-surface tabular-nums">
                        {formatDateWithYear(item.date)}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">{item.reason}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveBlockedDate(item.id)}
                      aria-label={`Remove blocked date ${item.date}`}
                      className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface-variant hover:bg-error-container hover:text-error shrink-0"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>
    </>
  );
};
