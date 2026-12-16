import React, { useMemo, useState } from 'react';
import { formatPrice, getInitials, type WorkspaceData } from '../../types.ts';

interface BookingPageViewProps {
  workspace: WorkspaceData;
  onOpenPublicPage: (slug: string) => void;
  onSaveBookingPage: (input: {
    slug: string;
    name: string;
    location: string;
    bio: string;
    instructions: string;
    isLive: boolean;
  }) => Promise<void>;
}

export const BookingPageView: React.FC<BookingPageViewProps> = ({
  workspace,
  onOpenPublicPage,
  onSaveBookingPage,
}) => {
  const { business, services } = workspace;

  const [isLive, setIsLive] = useState<boolean>(business.isLive);
  const [slug, setSlug] = useState<string>(business.slug);
  const [name, setName] = useState<string>(business.name);
  const [location, setLocation] = useState<string>(business.location);
  const [bio, setBio] = useState<string>(business.bio);
  const [instructions, setInstructions] = useState<string>(business.instructions);

  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const previewServices = useMemo(
    () => services.filter((s) => s.status === 'active').slice(0, 3),
    [services],
  );

  const cleanSlug = slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'kloofstreet';

  const handleSave = async () => {
    setErrorMsg(null);
    setSaving(true);
    try {
      await onSaveBookingPage({
        slug: cleanSlug,
        name: name.trim() || business.name,
        location: location.trim(),
        bio: bio.trim(),
        instructions: instructions.trim(),
        isLive,
      });
      setSlug(cleanSlug);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 1800);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save booking page changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/book/${cleanSlug}`);
    } catch {
      // Ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      {/* Page Header & Actions */}
      <section className="flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <p className="font-mono text-mono-sm text-on-surface-variant">
            schedbookr.com/{cleanSlug} · {isLive ? 'Live' : 'Paused'}
          </p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface">Booking Page</h1>
        </div>

        <div className="flex flex-wrap items-center gap-sm">
          <button
            type="button"
            onClick={() => onOpenPublicPage(business.slug)}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              open_in_new
            </span>
            <span>Open Public Page</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
          >
            <span>{saving ? 'Saving...' : savedToast ? 'Changes Saved' : 'Save Changes'}</span>
          </button>
        </div>
      </section>

      {errorMsg && (
        <div className="rounded-lg bg-error-container text-on-error-container px-lg py-md font-body text-body-sm">
          {errorMsg}
        </div>
      )}

      {/* Two-Column Editor + Live Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* Left 7 Cols: Editor Controls */}
        <div className="lg:col-span-7 flex flex-col gap-xl">
          {/* Link & Visibility Card */}
          <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-lg">
            <div className="flex items-center justify-between gap-md">
              <div>
                <h2 className="font-title text-title-lg text-on-surface">Public booking link</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Share this link on Instagram, WhatsApp, or your website.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isLive}
                aria-label="Toggle public booking page"
                onClick={() => setIsLive((v) => !v)}
                className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-state-change shrink-0 ${
                  isLive ? 'bg-primary justify-end' : 'bg-surface-container-high justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-sm">
              <div className="flex-1 flex items-center rounded-md border border-outline bg-surface-container-low overflow-hidden">
                <span className="px-md py-sm font-mono text-mono-sm text-on-surface-variant border-r border-outline bg-surface-container">
                  schedbookr.com/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  aria-label="Booking link slug"
                  className="flex-1 border-0 bg-transparent px-md py-sm font-mono text-mono-sm text-on-surface focus:ring-0 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="px-xl py-sm rounded-full border border-outline-strong font-label text-label-md text-on-surface hover:bg-surface-container-low shrink-0"
              >
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
          </article>

          {/* Business Details Card */}
          <article className="rounded-xl bg-surface border border-outline p-xl flex flex-col gap-lg">
            <h2 className="font-title text-title-lg text-on-surface">Page details</h2>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Business name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Location</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Welcome message</span>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Booking instructions</span>
              <input
                type="text"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
              />
            </label>
          </article>
        </div>

        {/* Right 5 Cols: Live Mobile Preview */}
        <aside className="lg:col-span-5 rounded-xl bg-surface border border-outline p-xl flex flex-col gap-lg">
          <div className="flex items-center justify-between gap-sm">
            <h2 className="font-title text-title-md text-on-surface">Live preview</h2>
            <span
              className={`px-md py-xs rounded-full font-label text-label-sm ${
                isLive ? 'bg-success-container text-on-success-container' : 'bg-surface-container text-on-surface'
              }`}
            >
              {isLive ? 'Live' : 'Paused'}
            </span>
          </div>

          {/* Phone Frame Preview */}
          <div className="rounded-xl bg-surface-container-low border border-outline p-lg flex flex-col gap-md">
            <div className="rounded-lg bg-surface border border-outline p-lg flex flex-col gap-sm">
              <div className="flex items-start justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="w-10 h-10 rounded-full bg-primary-navy text-white font-headline text-label-lg flex items-center justify-center shrink-0">
                    {getInitials(name || 'KS')}
                  </span>
                  <div>
                    <p className="font-headline text-title-md text-on-surface">{name || 'Business Name'}</p>
                    <p className="font-body text-body-sm text-on-surface-variant text-balance">
                      {location || 'Cape Town, ZA'}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-sm py-0.5 rounded-full font-label text-label-sm ${
                    isLive
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {isLive ? 'Open' : 'Paused'}
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">{bio}</p>
            </div>

            <div className="flex flex-col gap-xs">
              {previewServices.map((svc, idx) => (
                <div
                  key={svc.id}
                  className={`rounded-lg bg-surface p-md flex items-center justify-between gap-sm ${
                    idx === 0 ? 'border-2 border-primary' : 'border border-outline'
                  }`}
                >
                  <div>
                    <p className="font-title text-label-lg text-on-surface">{svc.name}</p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {svc.durationMin} min
                    </p>
                  </div>
                  <span className="font-headline text-label-lg text-on-surface tabular-nums">
                    {formatPrice(svc.priceZar, business.currency)}
                  </span>
                </div>
              ))}
            </div>

            <div className="w-full py-sm px-lg rounded-full bg-primary text-on-primary font-label text-label-md text-center">
              Continue to Date &amp; Time
            </div>

            <p className="text-center font-mono text-mono-sm text-on-surface-variant">schedbookr.com/{cleanSlug}</p>
          </div>
        </aside>
      </section>
    </>
  );
};
