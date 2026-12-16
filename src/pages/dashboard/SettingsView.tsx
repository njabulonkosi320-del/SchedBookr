import React, { useState } from 'react';
import { getInitials, type WorkspaceData } from '../../types.ts';

interface SettingsViewProps {
  workspace: WorkspaceData;
  onSaveSettings: (input: {
    ownerName: string;
    phone: string;
    country: string;
    currency: string;
    timezone: string;
    notifySmsConfirm: boolean;
    notifyReminder24h: boolean;
    notifyEmailAlert: boolean;
  }) => Promise<void>;
  onDeleteAccount: () => Promise<void>;
}

const COUNTRY_TO_CURRENCY: Record<string, string> = {
  ZA: 'ZAR',
  NA: 'NAD',
  BW: 'BWP',
  GB: 'GBP',
  US: 'USD',
};

export const SettingsView: React.FC<SettingsViewProps> = ({
  workspace,
  onSaveSettings,
  onDeleteAccount,
}) => {
  const { user, business } = workspace;

  const [ownerName, setOwnerName] = useState(user.ownerName);
  const [phone, setPhone] = useState(user.phone);
  const [country, setCountry] = useState(business.country || 'ZA');
  const [currency, setCurrency] = useState(business.currency || 'ZAR');
  const [timezone, setTimezone] = useState(business.timezone || 'Africa/Johannesburg (SAST)');
  const [notifySmsConfirm, setNotifySmsConfirm] = useState(business.notifySmsConfirm ?? true);
  const [notifyReminder24h, setNotifyReminder24h] = useState(business.notifyReminder24h ?? true);
  const [notifyEmailAlert, setNotifyEmailAlert] = useState(business.notifyEmailAlert ?? true);

  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleCountryChange = (nextCountry: string) => {
    setCountry(nextCountry);
    if (COUNTRY_TO_CURRENCY[nextCountry]) {
      setCurrency(COUNTRY_TO_CURRENCY[nextCountry]);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSaveSettings({
        ownerName: ownerName.trim() || user.ownerName,
        phone: phone.trim() || user.phone,
        country,
        currency,
        timezone,
        notifySmsConfirm,
        notifyReminder24h,
        notifyEmailAlert,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 1800);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await onDeleteAccount();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-[960px] w-full mx-auto flex flex-col gap-xl">
      {/* Page Header */}
      <section className="flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <p className="font-label text-label-sm text-on-surface-variant">{business.name} · Cape Town, ZA</p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface">Settings</h1>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
        >
          <span>{saving ? 'Saving...' : savedToast ? 'Settings Saved' : 'Save Settings'}</span>
        </button>
      </section>

      {/* 1. Identity & Account Block */}
      <section className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-lg">
        <div className="flex flex-wrap items-center justify-between gap-md pb-lg border-b border-outline">
          <div className="flex items-center gap-md">
            <span className="w-12 h-12 rounded-full bg-primary-navy text-white font-headline text-title-md flex items-center justify-center shrink-0">
              {getInitials(ownerName)}
            </span>
            <div>
              <h2 className="font-title text-title-lg text-on-surface">{ownerName}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">{user.email}</p>
            </div>
          </div>
          <span className="px-md py-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
            {business.planTier || 'Pro Plan'} · R299/mo
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Owner name</span>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Mobile number</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-primary"
            />
          </label>
        </div>
      </section>

      {/* 2. Country, Currency & Timezone */}
      <section className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-lg">
        <div>
          <h2 className="font-title text-title-lg text-on-surface">Region &amp; currency</h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Set your country and preferred currency for service prices and invoices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Country</span>
            <select
              value={country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
            >
              <option value="ZA">South Africa</option>
              <option value="NA">Namibia</option>
              <option value="BW">Botswana</option>
              <option value="GB">United Kingdom</option>
              <option value="US">United States</option>
            </select>
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Currency</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
            >
              <option value="ZAR">ZAR (R) — Rand</option>
              <option value="NAD">NAD (N$) — Dollar</option>
              <option value="BWP">BWP (P) — Pula</option>
              <option value="GBP">GBP (£) — Pound</option>
              <option value="USD">USD ($) — Dollar</option>
            </select>
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Timezone</span>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
            >
              <option value="Africa/Johannesburg (SAST)">Africa/Johannesburg (SAST)</option>
              <option value="Africa/Windhoek (CAT)">Africa/Windhoek (CAT)</option>
              <option value="Europe/London (GMT)">Europe/London (GMT)</option>
              <option value="America/New_York (EST)">America/New_York (EST)</option>
            </select>
          </label>
        </div>
      </section>

      {/* 3. Notifications & Reminders */}
      <section className="rounded-xl bg-surface border border-outline overflow-hidden">
        <header className="px-xl py-lg border-b border-outline">
          <h2 className="font-title text-title-lg text-on-surface">Notifications</h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Control automated SMS and email reminders for you and your customers.
          </p>
        </header>

        <div className="divide-y divide-outline">
          <div className="px-xl py-lg flex items-center justify-between gap-lg">
            <div>
              <p className="font-title text-title-md text-on-surface">SMS booking confirmations</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Send an instant SMS to customers when a slot is booked.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={notifySmsConfirm}
              aria-label="Toggle SMS booking confirmations"
              onClick={() => setNotifySmsConfirm((v) => !v)}
              className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-state-change shrink-0 ${
                notifySmsConfirm ? 'bg-primary justify-end' : 'bg-surface-container-high justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
            </button>
          </div>

          <div className="px-xl py-lg flex items-center justify-between gap-lg">
            <div>
              <p className="font-title text-title-md text-on-surface">24-hour appointment reminders</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Remind customers the day before to reduce missed slots.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={notifyReminder24h}
              aria-label="Toggle 24-hour appointment reminders"
              onClick={() => setNotifyReminder24h((v) => !v)}
              className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-state-change shrink-0 ${
                notifyReminder24h ? 'bg-primary justify-end' : 'bg-surface-container-high justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
            </button>
          </div>

          <div className="px-xl py-lg flex items-center justify-between gap-lg">
            <div>
              <p className="font-title text-title-md text-on-surface">New booking email alerts</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Email {user.email} whenever a client books.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={notifyEmailAlert}
              aria-label="Toggle new booking email alerts"
              onClick={() => setNotifyEmailAlert((v) => !v)}
              className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-state-change shrink-0 ${
                notifyEmailAlert ? 'bg-primary justify-end' : 'bg-surface-container-high justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Plan & Billing */}
      <section className="rounded-xl bg-surface border border-outline p-xl flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <div className="flex items-center gap-sm">
            <h2 className="font-title text-title-lg text-on-surface">{business.planTier || 'Pro Plan'}</h2>
            <span className="px-sm py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
              Active
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            R299/month · Next billing date: 01 Jan 2027
          </p>
        </div>
        <button
          type="button"
          className="px-xl py-sm rounded-full border border-outline-strong font-label text-label-lg text-on-surface hover:bg-surface-container-low"
        >
          Manage Plan
        </button>
      </section>

      {/* 5. Danger Zone (Isolated at Bottom) */}
      <section className="rounded-xl bg-surface border border-error/30 p-xl flex flex-col gap-md">
        <div className="flex flex-wrap items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs">
            <h2 className="font-title text-title-md text-error">Delete account</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Permanently remove your booking page, services, and appointment history.
            </p>
          </div>
          {!confirmDeleteOpen && (
            <button
              type="button"
              onClick={() => setConfirmDeleteOpen(true)}
              className="px-xl py-sm rounded-full bg-error-container text-on-error-container font-label text-label-lg hover:opacity-90"
            >
              Delete Account
            </button>
          )}
        </div>

        {confirmDeleteOpen && (
          <div className="rounded-lg bg-error-container/60 border border-error/20 p-md flex flex-wrap items-center justify-between gap-md">
            <p className="font-body text-body-sm text-on-error-container">
              This will delete your workspace and all customer bookings. Are you sure?
            </p>
            <div className="flex items-center gap-sm">
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                className="px-lg py-xs rounded-full bg-surface border border-outline-strong font-label text-label-md text-on-surface"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-lg py-xs rounded-full bg-error text-on-error font-label text-label-md hover:opacity-90 disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
