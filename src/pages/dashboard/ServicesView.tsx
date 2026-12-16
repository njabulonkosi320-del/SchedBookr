import React, { useMemo, useState } from 'react';
import { formatPrice, type ServiceItem, type WorkspaceData } from '../../types.ts';

interface ServicesViewProps {
  workspace: WorkspaceData;
  onSaveService: (input: {
    id?: number;
    name: string;
    category: string;
    description: string;
    durationMin: number;
    priceZar: number;
  }) => Promise<void>;
  onToggleServiceStatus: (id: number, status: 'active' | 'paused') => Promise<void>;
}

const CATEGORY_BADGE: Record<string, string> = {
  Grooming: 'bg-primary-container text-on-primary-container',
  Hair: 'bg-pale-lavender text-on-tertiary-container',
  Nails: 'bg-primary-container text-on-primary-container',
  Wellness: 'bg-pale-lavender text-on-tertiary-container',
};

export const ServicesView: React.FC<ServicesViewProps> = ({
  workspace,
  onSaveService,
  onToggleServiceStatus,
}) => {
  const { business, services } = workspace;
  const [stateFilter, setStateFilter] = useState<'all' | 'active' | 'paused'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCurrency, setDisplayCurrency] = useState<string>(business.currency || 'ZAR');
  const [copied, setCopied] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | undefined>(undefined);
  const [formName, setFormName] = useState('');
  const [formDuration, setFormDuration] = useState(45);
  const [formPrice, setFormPrice] = useState(350);
  const [formCategory, setFormCategory] = useState('Grooming');
  const [formDescription, setFormDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const counts = useMemo(() => {
    return {
      all: services.length,
      active: services.filter((s) => s.status === 'active').length,
      paused: services.filter((s) => s.status === 'paused').length,
    };
  }, [services]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((s) => {
      const matchState = stateFilter === 'all' || s.status === stateFilter;
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return matchState && matchSearch;
    });
  }, [services, stateFilter, searchQuery]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/book/${business.slug}`);
    } catch {
      // Ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const openAddModal = () => {
    setEditingId(undefined);
    setFormName('');
    setFormDuration(45);
    setFormPrice(350);
    setFormCategory('Grooming');
    setFormDescription('');
    setModalOpen(true);
  };

  const openEditModal = (svc: ServiceItem) => {
    setEditingId(svc.id);
    setFormName(svc.name);
    setFormDuration(svc.durationMin);
    setFormPrice(svc.priceZar);
    setFormCategory(svc.category);
    setFormDescription(svc.description);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSaving(true);
    try {
      await onSaveService({
        id: editingId,
        name: formName.trim(),
        category: formCategory,
        description:
          formDescription.trim() || `${formCategory} appointment tailored to your style and preferences.`,
        durationMin: Number(formDuration) || 45,
        priceZar: Number(formPrice) || 0,
      });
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
          <p className="font-label text-label-sm text-on-surface-variant">{business.name} · Cape Town, ZA</p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface">Services</h1>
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
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.4)] transition-colors duration-state-change hover:opacity-90 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Add Service</span>
          </button>
        </div>
      </section>

      {/* Filter Tabs, Search & Currency Selector */}
      <section
        aria-label="Filter services"
        className="rounded-xl bg-surface border border-outline p-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-md"
      >
        <div role="tablist" aria-label="Service status" className="flex flex-wrap items-center gap-xs">
          {(
            [
              ['all', 'All', counts.all],
              ['active', 'Active', counts.active],
              ['paused', 'Paused', counts.paused],
            ] as const
          ).map(([key, label, count]) => {
            const active = stateFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStateFilter(key)}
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
          <div className="relative flex-1 sm:w-56">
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
              aria-label="Search services"
              placeholder="Search services..."
              className="w-full pl-9 pr-md py-xs rounded-full bg-surface-container-low border border-outline font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-primary"
            />
          </div>
          <select
            value={displayCurrency}
            onChange={(e) => setDisplayCurrency(e.target.value)}
            aria-label="Display currency"
            className="px-md py-xs rounded-full bg-surface-container-low border border-outline font-label text-label-md text-on-surface focus:border-primary focus:ring-primary"
          >
            <option value="ZAR">ZAR (R) · South Africa</option>
            <option value="USD">USD ($) · United States</option>
            <option value="GBP">GBP (£) · United Kingdom</option>
          </select>
        </div>
      </section>

      {/* Services Grid */}
      <section aria-label="Service catalog" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl items-stretch">
        {filtered.map((svc) => {
          const isActive = svc.status === 'active';
          const catBadge = CATEGORY_BADGE[svc.category] || 'bg-primary-container text-on-primary-container';
          return (
            <article
              key={svc.id}
              className="h-full rounded-xl bg-surface border border-outline p-xl flex flex-col justify-between gap-lg"
            >
              <div className="flex flex-col gap-md">
                <div className="flex items-start justify-between gap-sm">
                  <span className={`px-md py-xs rounded-full font-label text-label-sm ${catBadge}`}>
                    {svc.category}
                  </span>
                  {isActive ? (
                    <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                      <span>Active</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container text-on-surface font-label text-label-sm">
                      <span>Paused</span>
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-xs">
                  <h2 className="font-title text-title-lg text-on-surface">{svc.name}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">{svc.description}</p>
                </div>
              </div>

              <div className="flex flex-col gap-md pt-md border-t border-outline">
                <div className="flex items-baseline justify-between gap-sm">
                  <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                    {formatPrice(svc.priceZar, displayCurrency)}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                    {svc.durationMin} min
                  </span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <button
                    type="button"
                    onClick={() => openEditModal(svc)}
                    className="px-md py-xs rounded-full border border-outline-strong font-label text-label-sm text-on-surface hover:bg-surface-container-low"
                  >
                    Edit service
                  </button>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onToggleServiceStatus(svc.id, isActive ? 'paused' : 'active')}
                    className={
                      isActive
                        ? 'px-md py-xs rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant hover:bg-surface-container'
                        : 'px-md py-xs rounded-full bg-primary-container font-label text-label-sm text-on-primary-container hover:opacity-90'
                    }
                  >
                    {isActive ? 'Pause' : 'Activate'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Add / Edit Service Modal */}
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
            aria-labelledby="service-modal-title"
            className="relative z-10 w-full max-w-[460px] rounded-xl bg-surface border border-outline shadow-[0_24px_56px_-16px_rgba(20,33,61,0.18)] p-2xl flex flex-col gap-lg"
          >
            <div className="flex items-center justify-between gap-md">
              <h2 id="service-modal-title" className="font-headline text-headline-sm text-on-surface">
                {editingId ? 'Edit service' : 'Add service'}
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
            <form onSubmit={handleSubmit} className="flex flex-col gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">Service name</span>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Executive Shave"
                  className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                />
              </label>
              <div className="grid grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">Duration (min)</span>
                  <input
                    type="number"
                    min={10}
                    step={5}
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value))}
                    className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-on-surface">Price (ZAR)</span>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-primary"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">Category</span>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                >
                  <option value="Grooming">Grooming</option>
                  <option value="Hair">Hair</option>
                  <option value="Nails">Nails</option>
                  <option value="Wellness">Wellness</option>
                </select>
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-on-surface">Description</span>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Short description shown on your booking page"
                  className="rounded-md border border-outline bg-surface-container-low px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
                />
              </label>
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
                  {saving ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
