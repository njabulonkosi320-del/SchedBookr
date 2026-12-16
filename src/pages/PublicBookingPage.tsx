import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  computeOpenSlotsForDay,
  formatDateShort,
  formatPrice,
  getInitials,
  type PublicBookingBundle,
  type ServiceItem,
} from '../types.ts';

interface PublicBookingPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

function addDaysIso(baseIso: string, offsetDays: number): string {
  const d = new Date(`${baseIso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function getWeekdayShort(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()];
}

function getDayMonthLabel(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${String(d.getUTCDate()).padStart(2, '0')} ${months[d.getUTCMonth()]}`;
}

export const PublicBookingPage: React.FC<PublicBookingPageProps> = ({ slug, onNavigate }) => {
  const [bundle, setBundle] = useState<PublicBookingBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-15');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const loadBundle = useCallback(async () => {
    setLoading(true);
    setNotFound(false);
    try {
      const res = await fetch(`/api/public/${encodeURIComponent(slug || 'kloofstreet')}`);
      if (res.status === 404) {
        setNotFound(true);
        setBundle(null);
        return;
      }
      if (!res.ok) throw new Error('Unable to load booking page');
      const data = (await res.json()) as PublicBookingBundle;
      setBundle(data);
      const activeSvcs = data.services.filter((s) => s.status === 'active');
      setSelectedServiceId((prev) => {
        if (prev && activeSvcs.some((s) => s.id === prev)) return prev;
        return activeSvcs[0]?.id ?? null;
      });
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadBundle();
  }, [loadBundle]);

  const activeServices = useMemo(
    () => (bundle ? bundle.services.filter((s) => s.status === 'active') : []),
    [bundle],
  );

  const selectedService: ServiceItem | undefined = useMemo(
    () => activeServices.find((s) => s.id === selectedServiceId) ?? activeServices[0],
    [activeServices, selectedServiceId],
  );

  const { dayOptions, blockedNotices } = useMemo(() => {
    if (!bundle || !selectedService) {
      return { dayOptions: [] as Array<{ date: string; slots: string[] }>, blockedNotices: [] as string[] };
    }
    const baseIso = '2026-12-15';
    const openDays: Array<{ date: string; slots: string[] }> = [];
    const notices: string[] = [];

    for (let i = 0; i < 14 && openDays.length < 4; i++) {
      const iso = addDaysIso(baseIso, i);
      const result = computeOpenSlotsForDay({
        date: iso,
        durationMin: selectedService.durationMin,
        slotIntervalMin: bundle.business.slotIntervalMin,
        bufferMin: bundle.business.bufferMin,
        hours: bundle.weeklyHours,
        blockedDates: bundle.blockedDates,
        bookedWindows: bundle.bookedWindows,
      });

      const explicitBlock = bundle.blockedDates.find((b) => b.date === iso);
      if (explicitBlock) {
        notices.push(`${formatDateShort(iso)} is closed (${explicitBlock.reason.replace(/\s*·\s*Closed$/i, '')}).`);
        continue;
      }

      if (!result.isBlocked && result.slots.length > 0) {
        openDays.push({ date: iso, slots: result.slots });
      }
    }

    return { dayOptions: openDays, blockedNotices: notices };
  }, [bundle, selectedService]);

  // Keep selectedDate and selectedTime valid when bundle or service changes
  useEffect(() => {
    if (dayOptions.length === 0) return;
    const matchedDay = dayOptions.find((d) => d.date === selectedDate) ?? dayOptions[0];
    if (matchedDay.date !== selectedDate) {
      setSelectedDate(matchedDay.date);
    }
    if (!matchedDay.slots.includes(selectedTime)) {
      setSelectedTime(matchedDay.slots[0] ?? '');
    }
  }, [dayOptions, selectedDate, selectedTime]);

  const currentDaySlots = useMemo(() => {
    const day = dayOptions.find((d) => d.date === selectedDate);
    return day ? day.slots : [];
  }, [dayOptions, selectedDate]);

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bundle || !selectedService || !selectedDate || !selectedTime) return;
    setBookingError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/public/${encodeURIComponent(bundle.business.slug)}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: selectedService.id,
          date: selectedDate,
          startTime: selectedTime,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          notes: notes.trim(),
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setBookingError(payload.error || 'Could not complete your booking.');
        if (res.status === 409) {
          await loadBundle();
          setStep(2);
        }
        return;
      }
      await loadBundle();
      setStep(4);
    } catch {
      setBookingError('Network error while confirming your booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookAnother = async () => {
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
    setBookingError(null);
    await loadBundle();
    setStep(1);
  };

  if (loading && !bundle) {
    return (
      <div className="bg-surface-container-low text-on-surface font-body antialiased min-h-screen flex items-center justify-center px-lg">
        <div className="w-full max-w-[560px] rounded-xl bg-surface border border-outline p-2xl text-center">
          <p className="font-title text-title-md text-on-surface">Loading booking page...</p>
        </div>
      </div>
    );
  }

  if (notFound || !bundle) {
    return (
      <div className="bg-surface-container-low text-on-surface font-body antialiased min-h-screen flex items-center justify-center px-lg">
        <div className="w-full max-w-[560px] rounded-xl bg-surface border border-outline p-2xl text-center flex flex-col items-center gap-md">
          <h1 className="font-headline text-headline-lg-mobile text-on-surface">Booking page not found</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            We couldn&apos;t find a SchedBookr page at schedbookr.com/{slug}.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/book/kloofstreet')}
            className="px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg"
          >
            View Kloof Street Grooming
          </button>
        </div>
      </div>
    );
  }

  const { business } = bundle;
  const currency = business.currency || 'ZAR';
  const tzShort = business.timezone?.includes('SAST') ? 'SAST' : 'Local';

  return (
    <div className="bg-surface-container-low text-on-surface font-body antialiased min-h-screen flex flex-col">
      {/* Focused Single-Column Container (max 560px) */}
      <div className="flex-1 w-full max-w-[560px] mx-auto px-lg py-xl flex flex-col justify-between gap-xl">
        <div className="flex flex-col gap-xl">
          {/* Business Identity Header */}
          <header className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-md">
            <div className="flex items-start justify-between gap-md">
              <div className="flex items-center gap-md">
                <span className="w-12 h-12 rounded-full bg-primary-navy text-white font-headline text-title-md flex items-center justify-center shrink-0">
                  {getInitials(business.name)}
                </span>
                <div>
                  <h1 className="font-headline text-headline-lg-mobile text-on-surface">{business.name}</h1>
                  <p className="font-body text-body-sm text-on-surface-variant text-balance">{business.location}</p>
                </div>
              </div>
              <span
                className={`px-md py-xs rounded-full font-label text-label-sm shrink-0 ${
                  business.isLive
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                {business.isLive ? 'Open' : 'Paused'}
              </span>
            </div>

            {business.isLive && (
              <nav aria-label="Booking progress" className="grid grid-cols-3 gap-xs pt-md border-t border-outline">
                {[
                  { num: 1 as const, label: '1. Service' },
                  { num: 2 as const, label: '2. Time' },
                  { num: 3 as const, label: '3. Details' },
                ].map((item) => {
                  const active = step === item.num || (step === 4 && item.num === 3);
                  const canJump =
                    item.num === 1 ||
                    (item.num === 2 && Boolean(selectedService)) ||
                    (item.num === 3 && Boolean(selectedService && selectedDate && selectedTime));
                  return (
                    <button
                      key={item.num}
                      type="button"
                      disabled={!canJump || step === 4}
                      aria-current={active ? 'step' : undefined}
                      onClick={() => {
                        if (canJump && step !== 4) setStep(item.num);
                      }}
                      className={`py-xs px-sm rounded-full font-label text-label-sm text-center transition-colors ${
                        active
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container-low text-on-surface-variant'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            )}
          </header>

          {!business.isLive ? (
            <section className="rounded-xl bg-surface border border-outline p-2xl text-center flex flex-col items-center gap-md">
              <span className="w-12 h-12 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  pause_circle
                </span>
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">Online bookings are paused</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {business.name} is temporarily not accepting new online bookings. Please check back soon.
              </p>
            </section>
          ) : (
            <>
              {/* STEP 1: Select Service */}
              {step === 1 && (
                <main className="flex flex-col gap-lg">
                  <div className="flex items-baseline justify-between gap-sm">
                    <h2 className="font-title text-title-lg text-on-surface">Choose a service</h2>
                    <span className="font-label text-label-sm text-on-surface-variant">No account needed</span>
                  </div>

                  {activeServices.length === 0 ? (
                    <div className="rounded-xl bg-surface border border-outline p-xl text-center font-body text-body-md text-on-surface-variant">
                      No active services available right now.
                    </div>
                  ) : (
                    <div className="flex flex-col gap-sm" role="radiogroup" aria-label="Available services">
                      {activeServices.map((svc) => {
                        const isSel = selectedService?.id === svc.id;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            role="radio"
                            aria-checked={isSel}
                            onClick={() => setSelectedServiceId(svc.id)}
                            className={`w-full text-left rounded-xl bg-surface p-lg flex items-center justify-between gap-md transition-colors duration-state-change ${
                              isSel ? 'border-2 border-primary' : 'border border-outline hover:border-outline-strong'
                            }`}
                          >
                            <div className="flex flex-col gap-xs">
                              <span className="font-title text-title-md text-on-surface">{svc.name}</span>
                              <span className="font-body text-body-sm text-on-surface-variant">{svc.description}</span>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-headline text-title-md text-on-surface tabular-nums">
                                {formatPrice(svc.priceZar, currency)}
                              </p>
                              <p className="font-label text-label-sm text-on-surface-variant tabular-nums">
                                {svc.durationMin} min
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!selectedService}
                    onClick={() => setStep(2)}
                    className="w-full py-md px-xl rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 disabled:opacity-50"
                  >
                    Continue to Date &amp; Time
                  </button>
                </main>
              )}

              {/* STEP 2: Pick Date & Time */}
              {step === 2 && selectedService && (
                <section className="flex flex-col gap-lg">
                  <div className="flex items-center justify-between gap-sm">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-xs font-label text-label-md text-on-surface-variant hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_back
                      </span>
                      <span>Services</span>
                    </button>
                    <span className="px-md py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                      {selectedService.name} · {formatPrice(selectedService.priceZar, currency)}
                    </span>
                  </div>

                  {bookingError && (
                    <div className="rounded-lg bg-error-container text-on-error-container px-md py-sm font-body text-body-sm">
                      {bookingError}
                    </div>
                  )}

                  <div className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-lg">
                    <div className="flex flex-col gap-sm">
                      <h2 className="font-title text-title-md text-on-surface">Select a day</h2>
                      {dayOptions.length === 0 ? (
                        <p className="font-body text-body-sm text-on-surface-variant">
                          No open dates available over the next two weeks.
                        </p>
                      ) : (
                        <div className="grid grid-cols-4 gap-xs">
                          {dayOptions.map((day) => {
                            const isSel = day.date === selectedDate;
                            return (
                              <button
                                key={day.date}
                                type="button"
                                onClick={() => {
                                  setSelectedDate(day.date);
                                  setSelectedTime(day.slots[0] ?? '');
                                }}
                                className={`py-sm px-xs rounded-lg flex flex-col items-center transition-colors ${
                                  isSel
                                    ? 'border-2 border-primary bg-primary-container text-on-primary-container'
                                    : 'border border-outline bg-surface-container-low text-on-surface hover:border-outline-strong'
                                }`}
                              >
                                <span
                                  className={`font-label text-label-sm ${
                                    isSel ? '' : 'text-on-surface-variant'
                                  }`}
                                >
                                  {getWeekdayShort(day.date)}
                                </span>
                                <span className="font-title text-title-md tabular-nums">
                                  {getDayMonthLabel(day.date)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                      {blockedNotices.length > 0 && (
                        <p className="font-body text-body-sm text-on-surface-variant">{blockedNotices[0]}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-sm pt-md border-t border-outline">
                      <h2 className="font-title text-title-md text-on-surface">Available times ({tzShort})</h2>
                      {currentDaySlots.length === 0 ? (
                        <p className="font-body text-body-sm text-on-surface-variant">
                          All times for this date are booked. Choose another day above.
                        </p>
                      ) : (
                        <div className="grid grid-cols-3 gap-sm">
                          {currentDaySlots.map((slot) => {
                            const isSel = slot === selectedTime;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedTime(slot)}
                                className={`py-sm px-md rounded-lg font-mono text-mono-sm tabular-nums transition-colors ${
                                  isSel
                                    ? 'border-2 border-primary bg-primary-container text-on-primary-container'
                                    : 'border border-outline bg-surface-container-low text-on-surface hover:border-outline-strong'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => {
                      setBookingError(null);
                      setStep(3);
                    }}
                    className="w-full py-md px-xl rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 disabled:opacity-50"
                  >
                    Continue to Details
                  </button>
                </section>
              )}

              {/* STEP 3: Customer Details & Confirm */}
              {step === 3 && selectedService && (
                <section className="flex flex-col gap-lg">
                  <div className="flex items-center justify-between gap-sm">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-xs font-label text-label-md text-on-surface-variant hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_back
                      </span>
                      <span>Date &amp; Time</span>
                    </button>
                  </div>

                  {/* Summary Card */}
                  <div className="rounded-xl bg-surface border border-outline p-lg flex items-center justify-between gap-md">
                    <div>
                      <p className="font-title text-title-md text-on-surface">{selectedService.name}</p>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {formatDateShort(selectedDate)} · {selectedTime}
                      </p>
                    </div>
                    <span className="font-headline text-title-lg text-primary tabular-nums">
                      {formatPrice(selectedService.priceZar, currency)}
                    </span>
                  </div>

                  {bookingError && (
                    <div className="rounded-lg bg-error-container text-on-error-container px-md py-sm font-body text-body-sm">
                      {bookingError}
                    </div>
                  )}

                  <form
                    onSubmit={handleConfirmBooking}
                    className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-md"
                  >
                    <h2 className="font-title text-title-lg text-on-surface">Your details</h2>

                    {business.instructions && (
                      <p className="font-body text-body-sm text-on-surface-variant bg-surface-container-low rounded-lg px-md py-sm border border-outline">
                        {business.instructions}
                      </p>
                    )}

                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-on-surface">Full name</span>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Lindiwe Mokoena"
                        className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-on-surface">
                        Mobile number (for SMS reminder)
                      </span>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+27 82 000 0000"
                        className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-on-surface">Notes (optional)</span>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Anything your provider should know?"
                        className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-sm w-full py-md px-xl rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 disabled:opacity-60"
                    >
                      {submitting ? 'Confirming...' : 'Confirm Booking'}
                    </button>
                  </form>
                </section>
              )}

              {/* STEP 4: Confirmation */}
              {step === 4 && selectedService && (
                <section className="rounded-xl bg-surface border border-outline p-2xl text-center flex flex-col items-center gap-lg">
                  <span className="w-14 h-14 rounded-full bg-success-container text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                      check_circle
                    </span>
                  </span>
                  <div className="flex flex-col gap-xs">
                    <h2 className="font-headline text-headline-lg-mobile text-on-surface">You&apos;re booked!</h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      We&apos;ve sent a confirmation SMS with your appointment details.
                    </p>
                  </div>
                  <div className="w-full rounded-lg bg-surface-container-low border border-outline p-lg text-left flex flex-col gap-xs">
                    <p className="font-title text-title-md text-on-surface">
                      {selectedService.name} · {formatPrice(selectedService.priceZar, currency)}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {formatDateShort(selectedDate)} · {selectedTime} ({tzShort})
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {business.name} · {business.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleBookAnother}
                    className="w-full py-sm px-xl rounded-full border border-outline-strong font-label text-label-lg text-on-surface hover:bg-surface-container-low"
                  >
                    Book Another Appointment
                  </button>
                </section>
              )}
            </>
          )}
        </div>

        {/* Minimal Footer */}
        <footer className="flex items-center justify-center gap-sm pt-md">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-sm hover:opacity-80 transition-opacity"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-navy text-white">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <ellipse cx="14.2" cy="8.2" rx="5.2" ry="2.5" transform="rotate(38 14.2 8.2)" fill="#FFFFFF" />
                <ellipse cx="12" cy="16.5" rx="7.5" ry="3.7" fill="#FFFFFF" />
              </svg>
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">Powered by SchedBookr</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
