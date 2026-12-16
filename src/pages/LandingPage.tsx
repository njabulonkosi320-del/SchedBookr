import React, { useState } from 'react';
import { BrandMark, SchedBookrSymbol } from '../components/BrandMark.tsx';

interface LandingPageProps {
  onNavigate: (path: string) => void;
  isSignedIn: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, isSignedIn }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const goAuthOrDashboard = () => {
    onNavigate(isSignedIn ? '/dashboard' : '/login');
  };

  const priceMultiplier = billingCycle === 'annual' ? 0.8 : 1;

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      {/* Top Navigation (Modern Floating Pill Navbar) */}
      <header className="fixed top-0 inset-x-0 z-40 pt-md px-lg lg:px-2xl pointer-events-none">
        <div className="pointer-events-auto max-w-[1140px] mx-auto rounded-full bg-surface/95 border border-outline shadow-[0_10px_30px_-10px_rgba(20,33,61,0.08)] px-lg lg:px-xl h-[64px] flex items-center justify-between gap-lg">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
          >
            <BrandMark />
          </button>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-xs bg-surface-container-low/80 border border-outline rounded-full p-xs"
          >
            <a
              href="#features"
              className="px-lg py-xs rounded-full font-label text-label-md text-on-surface-variant hover:bg-surface hover:text-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="px-lg py-xs rounded-full font-label text-label-md text-on-surface-variant hover:bg-surface hover:text-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              How it works
            </a>
            <a
              href="#pricing"
              className="px-lg py-xs rounded-full font-label text-label-md text-on-surface-variant hover:bg-surface hover:text-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-sm">
            <button
              type="button"
              onClick={goAuthOrDashboard}
              className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded-full bg-transparent text-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span>{isSignedIn ? 'Dashboard' : 'Login'}</span>
            </button>

            <button
              type="button"
              onClick={goAuthOrDashboard}
              className="inline-flex items-center justify-center gap-sm px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.45)] transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span>Get Started Free</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface border border-outline transition-colors duration-state-change hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden max-w-[1140px] mx-auto mt-sm rounded-xl border border-outline bg-surface shadow-[0_16px_40px_-12px_rgba(20,33,61,0.12)] px-xl py-lg">
            <nav aria-label="Mobile" className="flex flex-col gap-md">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-on-surface py-xs"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-on-surface py-xs"
              >
                How it works
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-on-surface py-xs"
              >
                Pricing
              </a>
              <div className="pt-md border-t border-outline flex flex-col gap-sm">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    goAuthOrDashboard();
                  }}
                  className="w-full inline-flex items-center justify-center px-xl py-md rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg"
                >
                  <span>{isSignedIn ? 'Dashboard' : 'Login'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    goAuthOrDashboard();
                  }}
                  className="w-full inline-flex items-center justify-center px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg"
                >
                  <span>Get Started Free</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden bg-surface pt-[112px] pb-4xl lg:pt-[136px] lg:pb-4xl">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-gradient-to-b from-pale-lavender/90 via-surface-container-low/70 to-surface"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-35"
            style={{
              backgroundImage:
                'linear-gradient(to right, #E2E2EA 1px, transparent 1px), linear-gradient(to bottom, #E2E2EA 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(ellipse 75% 70% at 50% 30%, #000 40%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 30%, #000 40%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-20 left-[12%] w-[480px] h-[480px] rounded-full bg-lavender/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-12 right-[12%] w-[440px] h-[440px] rounded-full bg-soft-blue/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-[340px] left-1/2 -translate-x-1/2 w-[760px] h-[320px] rounded-full bg-gradient-to-r from-lavender/20 via-soft-blue/20 to-lavender/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-[1200px] mx-auto px-xl lg:px-2xl">
            <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-xl">
              <span
                role="status"
                className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface border border-outline text-on-surface font-label text-label-sm shadow-[0_4px_16px_-4px_rgba(20,33,61,0.06)]"
              >
                <span className="w-2 h-2 rounded-full bg-emerald" aria-hidden="true" />
                <span>Bookings without the back-and-forth.</span>
              </span>

              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Your business. Your schedule. <span className="text-primary">Simplified.</span>
              </h1>

              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-2xl text-pretty">
                Give your customers an easier way to book appointments while you spend less time managing schedules and
                more time growing your business.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-md pt-xs">
                <button
                  type="button"
                  onClick={goAuthOrDashboard}
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Get Started Free</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/book/kloofstreet')}
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Try Live Booking Page</span>
                </button>
              </div>
            </div>

            {/* Hero Dashboard Preview with Ambient Glow & Floating Geometric Accents */}
            <div className="relative mt-3xl lg:mt-4xl">
              <div
                className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-2xl bg-gradient-to-r from-lavender/25 via-soft-blue/20 to-lavender/25 blur-2xl"
                aria-hidden="true"
              />

              {/* Left floating pastel geometric accent */}
              <svg
                className="pointer-events-none hidden lg:block absolute -left-10 top-14 z-10 w-20 h-20 drop-shadow-[0_12px_24px_rgba(165,164,250,0.35)]"
                viewBox="0 0 96 96"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="sched-prism-left" x1="10" y1="10" x2="86" y2="86" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#80E5FF" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#A5A4FA" stopOpacity="0.92" />
                  </linearGradient>
                </defs>
                <g transform="rotate(-14 48 48)">
                  <rect x="34" y="10" width="28" height="76" rx="14" fill="url(#sched-prism-left)" />
                  <rect x="10" y="34" width="76" height="28" rx="14" fill="url(#sched-prism-left)" fillOpacity="0.82" />
                </g>
              </svg>

              {/* Right floating pastel geometric accent */}
              <svg
                className="pointer-events-none hidden lg:block absolute -right-10 bottom-12 z-10 w-24 h-24 drop-shadow-[0_14px_28px_rgba(128,229,255,0.35)]"
                viewBox="0 0 112 112"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="sched-prism-right" x1="16" y1="16" x2="96" y2="96" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A5A4FA" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#80E5FF" stopOpacity="0.92" />
                  </linearGradient>
                </defs>
                <ellipse cx="64" cy="38" rx="24" ry="12" transform="rotate(34 64 38)" fill="url(#sched-prism-right)" />
                <ellipse cx="52" cy="72" rx="34" ry="17" fill="url(#sched-prism-right)" fillOpacity="0.85" />
              </svg>

              <div
                id="product-showcase"
                className="relative z-0 rounded-xl bg-surface border border-outline shadow-[0_24px_64px_-16px_rgba(20,33,61,0.08)] overflow-hidden"
              >
                {/* Mock Browser Bar */}
                <div className="px-xl py-md bg-surface-container-low border-b border-outline flex items-center justify-between gap-md">
                  <div className="flex items-center gap-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-strong" aria-hidden="true" />
                  </div>
                  <div className="px-lg py-xs rounded-full bg-surface border border-outline font-mono text-mono-sm text-on-surface-variant">
                    app.schedbookr.com/dashboard
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/book/kloofstreet')}
                    className="hidden sm:flex items-center gap-xs text-secondary font-label text-label-sm hover:underline"
                  >
                    <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
                    <span>Booking page live</span>
                  </button>
                </div>

                {/* Dashboard Mockup Shell */}
                <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] bg-surface">
                  {/* Mock Sidebar */}
                  <aside className="hidden lg:flex flex-col justify-between border-r border-outline bg-surface-container-low p-lg">
                    <div className="flex flex-col gap-xl">
                      <div className="flex items-center gap-sm px-sm">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-primary-navy text-white">
                          <SchedBookrSymbol size={16} />
                        </span>
                        <span className="font-headline text-label-lg text-on-surface">Kloof St. Studio</span>
                      </div>

                      <div className="flex flex-col gap-xs">
                        <div className="flex items-center justify-between px-md py-sm rounded-DEFAULT bg-surface border border-outline text-on-surface font-label text-label-md">
                          <span className="flex items-center gap-sm">
                            <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                              dashboard
                            </span>
                            <span>Overview</span>
                          </span>
                        </div>
                        <div className="flex items-center justify-between px-md py-sm rounded-DEFAULT text-on-surface-variant font-label text-label-md">
                          <span className="flex items-center gap-sm">
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              event_note
                            </span>
                            <span>Appointments</span>
                          </span>
                          <span className="px-sm py-0.5 rounded-full bg-surface-container text-on-surface font-label text-label-sm tabular-nums">
                            6
                          </span>
                        </div>
                        <div className="flex items-center gap-sm px-md py-sm rounded-DEFAULT text-on-surface-variant font-label text-label-md">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            design_services
                          </span>
                          <span>Services</span>
                        </div>
                        <div className="flex items-center gap-sm px-md py-sm rounded-DEFAULT text-on-surface-variant font-label text-label-md">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            schedule
                          </span>
                          <span>Availability</span>
                        </div>
                        <div className="flex items-center gap-sm px-md py-sm rounded-DEFAULT text-on-surface-variant font-label text-label-md">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            language
                          </span>
                          <span>Booking Page</span>
                        </div>
                        <div className="flex items-center gap-sm px-md py-sm rounded-DEFAULT text-on-surface-variant font-label text-label-md">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            settings
                          </span>
                          <span>Settings</span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-md bg-surface border border-outline p-md flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-on-surface-variant">Public link</span>
                      <span className="font-mono text-mono-sm text-on-surface truncate">schedbookr.com/kloofstreet</span>
                    </div>
                  </aside>

                  {/* Mock Main Content */}
                  <div className="p-xl lg:p-2xl flex flex-col gap-xl">
                    <div className="flex flex-wrap items-center justify-between gap-md">
                      <div>
                        <p className="font-body text-body-sm text-on-surface-variant">Tuesday, Dec 15 · Cape Town</p>
                        <h2 className="font-headline text-headline-sm text-on-surface">Welcome back, Thabo</h2>
                      </div>
                      <div className="flex flex-wrap items-center gap-sm">
                        <button
                          type="button"
                          onClick={() => onNavigate('/book/kloofstreet')}
                          className="inline-flex items-center gap-xs px-lg py-sm rounded-full bg-surface border border-outline-strong font-label text-label-md text-on-surface hover:bg-surface-container-low"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            open_in_new
                          </span>
                          <span>View Booking Page</span>
                        </button>
                        <button
                          type="button"
                          onClick={goAuthOrDashboard}
                          className="inline-flex items-center gap-xs px-lg py-sm rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            add
                          </span>
                          <span>Add Service</span>
                        </button>
                      </div>
                    </div>

                    {/* 4 Key Booking Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-md">
                      <div className="rounded-md bg-surface-container-low border border-outline p-lg flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-on-surface-variant">Today&apos;s appointments</span>
                        <span className="font-headline text-headline-md text-on-surface tabular-nums">6</span>
                      </div>
                      <div className="rounded-md bg-surface-container-low border border-outline p-lg flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-on-surface-variant">Upcoming appointments</span>
                        <span className="font-headline text-headline-md text-on-surface tabular-nums">19</span>
                      </div>
                      <div className="rounded-md bg-surface-container-low border border-outline p-lg flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-on-surface-variant">Total bookings</span>
                        <span className="font-headline text-headline-md text-on-surface tabular-nums">312</span>
                      </div>
                      <div className="rounded-md bg-surface-container-low border border-outline p-lg flex flex-col gap-xs">
                        <span className="font-label text-label-sm text-on-surface-variant">Completed appointments</span>
                        <span className="font-headline text-headline-md text-secondary tabular-nums">287</span>
                      </div>
                    </div>

                    {/* Today's Appointment List Preview */}
                    <div className="rounded-lg border border-outline bg-surface overflow-hidden">
                      <div className="px-lg py-md bg-surface-container-low border-b border-outline flex flex-wrap items-center justify-between gap-md">
                        <div className="flex items-center gap-md">
                          <span className="font-title text-title-md text-on-surface">Today&apos;s schedule</span>
                          <span className="px-sm py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm tabular-nums">
                            6 booked
                          </span>
                        </div>
                        <div className="flex items-center gap-xs bg-surface border border-outline rounded-full p-xs">
                          <span className="px-md py-xs rounded-full bg-primary/10 text-primary font-label text-label-sm">
                            Today
                          </span>
                          <span className="px-md py-xs rounded-full text-on-surface-variant font-label text-label-sm">
                            Upcoming
                          </span>
                          <span className="px-md py-xs rounded-full text-on-surface-variant font-label text-label-sm">
                            Past
                          </span>
                        </div>
                      </div>

                      <div className="divide-y divide-outline">
                        <div className="px-lg py-md flex flex-wrap items-center justify-between gap-md">
                          <div className="flex items-center gap-md min-w-[200px]">
                            <span className="w-9 h-9 rounded-full bg-pale-lavender text-on-tertiary-container font-label text-label-md flex items-center justify-center shrink-0">
                              LM
                            </span>
                            <div>
                              <p className="font-title text-title-md text-on-surface">Lindiwe Mokoena</p>
                              <p className="font-body text-body-sm text-on-surface-variant">
                                Signature Fade &amp; Beard · 45 min · R350
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-lg">
                            <span className="font-mono text-mono-sm text-on-surface tabular-nums">09:30 AM</span>
                            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                              <span>Confirmed</span>
                            </span>
                            <span className="hidden sm:inline-flex px-md py-xs rounded-full border border-outline text-on-surface-variant font-label text-label-sm">
                              Mark Completed
                            </span>
                          </div>
                        </div>

                        <div className="px-lg py-md flex flex-wrap items-center justify-between gap-md">
                          <div className="flex items-center gap-md min-w-[200px]">
                            <span className="w-9 h-9 rounded-full bg-success-container text-on-success-container font-label text-label-md flex items-center justify-center shrink-0">
                              PV
                            </span>
                            <div>
                              <p className="font-title text-title-md text-on-surface">Pieter van der Merwe</p>
                              <p className="font-body text-body-sm text-on-surface-variant">
                                Cut &amp; Styling · 60 min · R450
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-lg">
                            <span className="font-mono text-mono-sm text-on-surface tabular-nums">11:00 AM</span>
                            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-warning" aria-hidden="true" />
                              <span>Upcoming</span>
                            </span>
                            <span className="hidden sm:inline-flex px-md py-xs rounded-full border border-outline text-on-surface-variant font-label text-label-sm">
                              Cancel
                            </span>
                          </div>
                        </div>

                        <div className="px-lg py-md flex flex-wrap items-center justify-between gap-md">
                          <div className="flex items-center gap-md min-w-[200px]">
                            <span className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container font-label text-label-md flex items-center justify-center shrink-0">
                              ZK
                            </span>
                            <div>
                              <p className="font-title text-title-md text-on-surface">Zanele Khumalo</p>
                              <p className="font-body text-body-sm text-on-surface-variant">
                                Gel Manicure · 45 min · R320
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-lg">
                            <span className="font-mono text-mono-sm text-on-surface tabular-nums">01:30 PM</span>
                            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                              <span>Confirmed</span>
                            </span>
                            <span className="hidden sm:inline-flex px-md py-xs rounded-full border border-outline text-on-surface-variant font-label text-label-sm">
                              Cancel
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Businesses Strip */}
            <div className="mt-2xl flex flex-wrap items-center justify-center gap-x-xl gap-y-sm text-on-surface-variant">
              <span className="font-label text-label-sm">Trusted across Cape Town, Johannesburg &amp; Durban</span>
              <span aria-hidden="true">·</span>
              <span className="font-label text-label-md text-on-surface">Barbershops</span>
              <span aria-hidden="true">·</span>
              <span className="font-label text-label-md text-on-surface">Hair salons</span>
              <span aria-hidden="true">·</span>
              <span className="font-label text-label-md text-on-surface">Beauty studios</span>
              <span aria-hidden="true">·</span>
              <span className="font-label text-label-md text-on-surface">Nail technicians</span>
              <span aria-hidden="true">·</span>
              <span className="font-label text-label-md text-on-surface">Consultants</span>
              <span aria-hidden="true">·</span>
              <span className="font-label text-label-md text-on-surface">Personal trainers</span>
            </div>
          </div>
        </section>

        {/* 2. Features Section */}
        <section id="features" className="py-3xl lg:py-section bg-surface-container-low">
          <div className="max-w-[1200px] mx-auto px-xl lg:px-2xl">
            <div className="max-w-2xl mx-auto text-center mb-3xl">
              <p className="font-label text-label-sm tracking-widest uppercase text-on-surface-variant mb-sm">Features</p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-md">
                Everything you need for <span className="text-accent-cyan">effortless booking</span>
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                Focused tools built specifically for appointment-based businesses—nothing bloated, nothing unnecessary.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="iso-grad-1" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M18 28L40 16L62 28V52L40 64L18 52V28Z" stroke="url(#iso-grad-1)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M18 28L40 40L62 28M40 40V64" stroke="url(#iso-grad-1)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M29 22L51 34" stroke="url(#iso-grad-1)" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Online booking</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Customers pick open slots 24/7 from phone or desktop with no sign-up required.
                  </p>
                </div>
              </article>

              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="iso-grad-2" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M40 14L62 26L40 38L18 26L40 14Z" stroke="url(#iso-grad-2)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M18 39L40 51L62 39" stroke="url(#iso-grad-2)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M18 52L40 64L62 52" stroke="url(#iso-grad-2)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Appointment management</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Filter today&apos;s, upcoming, and past bookings, mark completed, or cancel in one tap.
                  </p>
                </div>
              </article>

              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="iso-grad-3" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M26 24L40 16L54 24V40L40 48L26 40V24Z" stroke="url(#iso-grad-3)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M16 44L28 37L40 44V58L28 65L16 58V44Z" stroke="url(#iso-grad-3)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M40 44L52 37L64 44V58L52 65L40 58V44Z" stroke="url(#iso-grad-3)" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Service management</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Add services with clear descriptions, flexible currency pricing, and durations.
                  </p>
                </div>
              </article>

              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="iso-grad-4" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M20 26L34 18L48 26V54L34 62L20 54V26Z" stroke="url(#iso-grad-4)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M48 34L60 27V55L48 62" stroke="url(#iso-grad-4)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M34 34V46L42 50" stroke="url(#iso-grad-4)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Availability control</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Set weekly opening hours, closed days, blocked dates, and unavailable break periods.
                  </p>
                </div>
              </article>

              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="iso-grad-5" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M18 24L40 13L62 24V48L40 59L18 48V24Z" stroke="url(#iso-grad-5)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M30 40L40 34L50 40V52L40 58L30 52V40Z" stroke="url(#iso-grad-5)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M18 24L40 35L62 24" stroke="url(#iso-grad-5)" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Custom booking pages</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Showcase your logo, business bio, and service menu on a clean, mobile-ready page.
                  </p>
                </div>
              </article>

              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="iso-grad-6" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M22 26H52V56" stroke="url(#iso-grad-6)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M52 26L20 58" stroke="url(#iso-grad-6)" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 32L28 20H58V50L46 62H16V32Z" stroke="url(#iso-grad-6)" strokeWidth="1.6" strokeLinejoin="round" strokeOpacity="0.45" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Simple booking links</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Copy your public link in one tap and share it on WhatsApp, Instagram, or Google Maps.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. Problem & Solution Section */}
        <section className="py-3xl lg:py-section bg-surface">
          <div className="max-w-[1200px] mx-auto px-xl lg:px-2xl">
            <div className="max-w-2xl mx-auto text-center mb-3xl">
              <p className="font-label text-label-sm tracking-widest uppercase text-on-surface-variant mb-sm">
                Why SchedBookr
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-md">
                Stop trading messages just to <span className="text-primary">confirm one slot</span>
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                Small service businesses lose hours every week to manual scheduling. SchedBookr replaces the
                back-and-forth with one link.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
              <article className="rounded-xl bg-surface-container-low border border-outline p-xl text-center flex flex-col items-center justify-between gap-md h-full">
                <div className="flex flex-col items-center gap-md">
                  <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="why-iso-1" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#5B58EB" />
                      </linearGradient>
                    </defs>
                    <path d="M16 24L40 13L64 24V46L40 57L28 51L18 59V46L16 45V24Z" stroke="url(#why-iso-1)" strokeWidth="1.6" strokeLinejoin="round" />
                    <path d="M28 29H52M28 38H44" stroke="url(#why-iso-1)" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <div className="flex flex-col gap-xs">
                    <h3 className="font-title text-title-md text-on-surface">Endless booking messages</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Clients WhatsApp, DM, and call at all hours asking what times are open.
                    </p>
                  </div>
                </div>
                <div className="w-full pt-md border-t border-outline flex items-center justify-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-secondary shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <p className="font-body text-body-sm text-on-surface">Live self-booking in under a minute.</p>
                </div>
              </article>

              <article className="rounded-xl bg-surface-container-low border border-outline p-xl text-center flex flex-col items-center justify-between gap-md h-full">
                <div className="flex flex-col items-center gap-md">
                  <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="why-iso-2" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#5B58EB" />
                      </linearGradient>
                    </defs>
                    <path d="M18 28L34 19L50 28V46L34 55L18 46V28Z" stroke="url(#why-iso-2)" strokeWidth="1.6" strokeLinejoin="round" />
                    <path d="M30 34L46 25L62 34V52L46 61L30 52V34Z" stroke="url(#why-iso-2)" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                  <div className="flex flex-col gap-xs">
                    <h3 className="font-title text-title-md text-on-surface">Scheduling conflicts</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Paper books and spreadsheets lead to double-booked chairs and awkward reschedules.
                    </p>
                  </div>
                </div>
                <div className="w-full pt-md border-t border-outline flex items-center justify-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-secondary shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <p className="font-body text-body-sm text-on-surface">Booked slots and closed days lock automatically.</p>
                </div>
              </article>

              <article className="rounded-xl bg-surface-container-low border border-outline p-xl text-center flex flex-col items-center justify-between gap-md h-full">
                <div className="flex flex-col items-center gap-md">
                  <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="why-iso-3" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#5B58EB" />
                      </linearGradient>
                    </defs>
                    <path d="M22 20H58L44 40L58 60H22L36 40L22 20Z" stroke="url(#why-iso-3)" strokeWidth="1.6" strokeLinejoin="round" />
                    <path d="M28 52H52" stroke="url(#why-iso-3)" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <div className="flex flex-col gap-xs">
                    <h3 className="font-title text-title-md text-on-surface">Manual admin work</h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-balance">
                      Updating prices and checking your week eats into client time.
                    </p>
                  </div>
                </div>
                <div className="w-full pt-md border-t border-outline flex items-center justify-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-secondary shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <p className="font-body text-body-sm text-on-surface">Manage services and hours from one dashboard.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. How It Works Section */}
        <section id="how-it-works" className="py-3xl lg:py-section bg-surface-container-low">
          <div className="max-w-[1200px] mx-auto px-xl lg:px-2xl">
            <div className="max-w-2xl mx-auto text-center mb-3xl">
              <p className="font-label text-label-sm tracking-widest uppercase text-on-surface-variant mb-sm">
                How it works
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-md">
                Explore our <span className="text-accent-cyan">simple, easy</span> process
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                Go from sign-up to your first online appointment in minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <span className="px-md py-xs rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant">
                  Step 1
                </span>
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="how-iso-1" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M22 26H52V56" stroke="url(#how-iso-1)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M52 26L20 58" stroke="url(#how-iso-1)" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 32L28 20H58V50L46 62H16V32Z" stroke="url(#how-iso-1)" strokeWidth="1.6" strokeLinejoin="round" strokeOpacity="0.45" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Set up your business</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Add your business name, services, pricing, durations, and weekly opening hours.
                  </p>
                </div>
              </article>

              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <span className="px-md py-xs rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant">
                  Step 2
                </span>
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="how-iso-2" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M18 24L40 13L62 24V48L40 59L18 48V24Z" stroke="url(#how-iso-2)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M30 40L40 34L50 40V52L40 58L30 52V40Z" stroke="url(#how-iso-2)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M18 24L40 35L62 24" stroke="url(#how-iso-2)" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Share your booking link</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Copy your custom link and add it to your WhatsApp, Instagram bio, or website.
                  </p>
                </div>
              </article>

              <article className="rounded-xl bg-surface border border-outline p-xl text-center flex flex-col items-center gap-md h-full">
                <span className="px-md py-xs rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-on-surface-variant">
                  Step 3
                </span>
                <svg className="w-16 h-16 shrink-0" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="how-iso-3" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#5B58EB" />
                    </linearGradient>
                  </defs>
                  <path d="M40 14L62 26L40 38L18 26L40 14Z" stroke="url(#how-iso-3)" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M18 39L40 51L62 39" stroke="url(#how-iso-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M18 52L40 64L62 52" stroke="url(#how-iso-3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-md text-on-surface">Start receiving bookings</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Customers pick a service and time slot, and every confirmed booking lands on your schedule.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Customer Booking Experience Showcase */}
        <section className="py-3xl lg:py-section bg-surface">
          <div className="max-w-[1200px] mx-auto px-xl lg:px-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3xl items-center">
              <div className="lg:col-span-5 flex flex-col gap-xl">
                <p className="font-label text-label-sm tracking-widest uppercase text-on-surface-variant">
                  Customer experience
                </p>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  A booking flow your customers will <span className="text-primary">actually enjoy</span>
                </h2>
                <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                  No sign-ups, no passwords, and no pinch-to-zoom. Every public booking page is built mobile-first so
                  clients can book in four clear steps.
                </p>
                <ul className="flex flex-col gap-md">
                  <li className="flex items-start gap-md">
                    <span className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-on-surface">
                      Clear service prices, durations, and descriptions upfront
                    </span>
                  </li>
                  <li className="flex items-start gap-md">
                    <span className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-on-surface">
                      Touch-friendly date and open time slot picker
                    </span>
                  </li>
                  <li className="flex items-start gap-md">
                    <span className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-on-surface">
                      Guest checkout with instant booking confirmation
                    </span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7 flex justify-center">
                <div className="w-full max-w-[400px] rounded-2xl bg-surface border border-outline-strong p-lg shadow-[0_24px_64px_-16px_rgba(20,33,61,0.10)]">
                  <div className="pb-lg border-b border-outline flex items-center gap-md">
                    <span className="w-11 h-11 rounded-full bg-primary-navy text-white font-headline text-title-md flex items-center justify-center shrink-0">
                      KS
                    </span>
                    <div>
                      <p className="font-title text-title-md text-on-surface">Kloof Street Grooming</p>
                      <p className="font-body text-body-sm text-on-surface-variant">Cape Town, ZA · No account needed</p>
                    </div>
                  </div>

                  <div className="py-lg border-b border-outline flex flex-col gap-sm">
                    <span className="font-label text-label-sm text-on-surface-variant">1. Service</span>
                    <div className="rounded-md bg-surface-container-low border border-primary p-md flex items-center justify-between gap-sm">
                      <div>
                        <p className="font-title text-title-md text-on-surface">Signature Haircut &amp; Beard</p>
                        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">45 min</p>
                      </div>
                      <span className="font-title text-title-md text-primary tabular-nums">R350</span>
                    </div>
                  </div>

                  <div className="py-lg border-b border-outline flex flex-col gap-md">
                    <span className="font-label text-label-sm text-on-surface-variant">2. Date &amp; time</span>
                    <div className="grid grid-cols-4 gap-sm text-center">
                      <div className="rounded-md border border-outline py-sm">
                        <p className="font-label text-label-sm text-on-surface-variant">Mon</p>
                        <p className="font-title text-title-md text-on-surface tabular-nums">14</p>
                      </div>
                      <div className="rounded-md bg-primary text-on-primary py-sm">
                        <p className="font-label text-label-sm">Tue</p>
                        <p className="font-title text-title-md tabular-nums">15</p>
                      </div>
                      <div className="rounded-md border border-outline py-sm">
                        <p className="font-label text-label-sm text-on-surface-variant">Wed</p>
                        <p className="font-title text-title-md text-on-surface tabular-nums">16</p>
                      </div>
                      <div className="rounded-md border border-outline py-sm">
                        <p className="font-label text-label-sm text-on-surface-variant">Thu</p>
                        <p className="font-title text-title-md text-on-surface tabular-nums">17</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-sm">
                      <span className="py-sm px-sm rounded-md border border-outline text-center font-label text-label-sm text-on-surface tabular-nums">
                        09:30
                      </span>
                      <span className="py-sm px-sm rounded-md bg-secondary text-on-secondary text-center font-label text-label-sm tabular-nums">
                        10:30
                      </span>
                      <span className="py-sm px-sm rounded-md border border-outline text-center font-label text-label-sm text-on-surface tabular-nums">
                        13:00
                      </span>
                    </div>
                  </div>

                  <div className="py-lg border-b border-outline flex flex-col gap-sm">
                    <span className="font-label text-label-sm text-on-surface-variant">3. Your details</span>
                    <div className="grid grid-cols-2 gap-sm">
                      <div className="rounded-md bg-surface-container-low border border-outline px-md py-sm font-body text-body-sm text-on-surface">
                        Sipho Ndlovu
                      </div>
                      <div className="rounded-md bg-surface-container-low border border-outline px-md py-sm font-body text-body-sm text-on-surface tabular-nums">
                        +27 82 555 0148
                      </div>
                    </div>
                  </div>

                  <div className="pt-lg flex flex-col gap-md">
                    <div className="rounded-md bg-success-container p-md flex items-center gap-sm">
                      <span className="material-symbols-outlined text-[18px] text-secondary shrink-0" aria-hidden="true">
                        verified
                      </span>
                      <span className="font-label text-label-sm text-on-success-container tabular-nums">
                        Confirmed for Tue, 15 Dec at 10:30
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/book/kloofstreet')}
                      className="w-full py-md rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
                    >
                      Open Live Booking Flow
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Pricing Section */}
        <section id="pricing" className="py-3xl lg:py-section bg-surface-container-low">
          <div className="max-w-4xl mx-auto px-xl lg:px-2xl">
            <div className="max-w-2xl mx-auto text-center mb-2xl">
              <p className="font-label text-label-sm tracking-widest uppercase text-on-surface-variant mb-sm">Pricing</p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-md">
                Explore our <span className="text-accent-cyan">simple plans</span>
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
                Start free in South African Rand (ZAR). Currency adapts flexibly as you expand to other countries.
              </p>
              <div className="mt-lg inline-flex items-center gap-xs rounded-full bg-surface border border-outline p-xs">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-lg py-xs rounded-full font-label text-label-sm transition-colors ${
                    billingCycle === 'monthly'
                      ? 'bg-primary/10 text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('annual')}
                  className={`px-lg py-xs rounded-full font-label text-label-sm transition-colors ${
                    billingCycle === 'annual'
                      ? 'bg-primary/10 text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Annual
                </button>
                <span className="px-md py-xs rounded-full bg-surface-container text-on-surface font-label text-label-sm">
                  ZAR (R)
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-lg">
              {/* Free Plan Row */}
              <article className="rounded-xl bg-surface border border-outline p-xl lg:p-2xl grid grid-cols-1 md:grid-cols-12 gap-xl items-center">
                <div className="md:col-span-4 flex flex-col gap-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">Free</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">For solo providers getting started</p>
                </div>
                <ul className="md:col-span-5 grid grid-cols-1 gap-xs">
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Up to 3 active services</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Custom public booking link</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Weekly operating hours</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Guest booking (no client login)</span>
                  </li>
                </ul>
                <div className="md:col-span-3 flex flex-col md:items-end gap-md">
                  <div className="flex items-baseline gap-xs">
                    <span className="font-headline text-headline-lg text-on-surface tabular-nums">R0</span>
                    <span className="font-body text-body-sm text-on-surface-variant">/ month</span>
                  </div>
                  <button
                    type="button"
                    onClick={goAuthOrDashboard}
                    className="w-full md:w-auto inline-flex items-center justify-center px-xl py-sm rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container-low whitespace-nowrap"
                  >
                    <span>Get Started Free</span>
                  </button>
                </div>
              </article>

              {/* Starter Plan Row */}
              <article className="rounded-xl bg-surface border-2 border-primary p-xl lg:p-2xl grid grid-cols-1 md:grid-cols-12 gap-xl items-center shadow-[0_16px_40px_-12px_rgba(91,88,235,0.12)]">
                <div className="md:col-span-4 flex flex-col gap-xs">
                  <div className="flex items-center gap-sm">
                    <h3 className="font-headline text-headline-sm text-on-surface">Starter</h3>
                    <span className="px-md py-0.5 rounded-full bg-primary/10 text-primary font-label text-label-sm">
                      Popular
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">For busy independent professionals</p>
                </div>
                <ul className="md:col-span-5 grid grid-cols-1 gap-xs">
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Unlimited services &amp; categories</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Blocked dates &amp; break periods</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Custom business logo &amp; profile</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Flexible country currency support</span>
                  </li>
                </ul>
                <div className="md:col-span-3 flex flex-col md:items-end gap-md">
                  <div className="flex items-baseline gap-xs">
                    <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                      R{Math.round(299 * priceMultiplier)}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">/ month</span>
                  </div>
                  <button
                    type="button"
                    onClick={goAuthOrDashboard}
                    className="w-full md:w-auto inline-flex items-center justify-center px-xl py-sm rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:opacity-90 whitespace-nowrap"
                  >
                    <span>Get Started Free</span>
                  </button>
                </div>
              </article>

              {/* Pro Plan Row */}
              <article className="rounded-xl bg-surface border border-outline p-xl lg:p-2xl grid grid-cols-1 md:grid-cols-12 gap-xl items-center">
                <div className="md:col-span-4 flex flex-col gap-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">Pro</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">For established shops and studios</p>
                </div>
                <ul className="md:col-span-5 grid grid-cols-1 gap-xs">
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Everything in Starter</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Multiple staff schedules</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Custom booking page domain</span>
                  </li>
                  <li className="flex items-center gap-sm font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">check</span>
                    <span>Priority support</span>
                  </li>
                </ul>
                <div className="md:col-span-3 flex flex-col md:items-end gap-md">
                  <div className="flex items-baseline gap-xs">
                    <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                      R{Math.round(599 * priceMultiplier)}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">/ month</span>
                  </div>
                  <button
                    type="button"
                    onClick={goAuthOrDashboard}
                    className="w-full md:w-auto inline-flex items-center justify-center px-xl py-sm rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container-low whitespace-nowrap"
                  >
                    <span>Get Started Free</span>
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 7. FAQ Section */}
        <section className="py-3xl lg:py-section bg-surface">
          <div className="max-w-3xl mx-auto px-xl lg:px-2xl">
            <div className="text-center mb-3xl">
              <p className="font-label text-label-sm tracking-widest uppercase text-on-surface-variant mb-sm">FAQ</p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-md">
                Common questions about <span className="text-accent-cyan">SchedBookr</span>
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant">
                Quick answers about setting up your schedule, sharing links, and supported currencies.
              </p>
            </div>

            <div className="flex flex-col gap-md">
              <details
                name="faq-group"
                open
                className="group rounded-lg bg-surface border border-outline px-xl py-lg transition-colors duration-state-change ease-state-change hover:border-outline-strong"
              >
                <summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-on-surface">
                  <span>How does SchedBookr work?</span>
                  <span
                    className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-md">
                  <p className="font-body text-body-md text-on-surface-variant">
                    Add your business profile, services, and weekly hours in the dashboard. SchedBookr generates a clean
                    public booking page where customers pick a service and open time slot, and every confirmed booking
                    appears in your schedule automatically.
                  </p>
                </div>
              </details>

              <details
                name="faq-group"
                className="group rounded-lg bg-surface border border-outline px-xl py-lg transition-colors duration-state-change ease-state-change hover:border-outline-strong"
              >
                <summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-on-surface">
                  <span>Do customers need accounts to book an appointment?</span>
                  <span
                    className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-md">
                  <p className="font-body text-body-md text-on-surface-variant">
                    No. Customers never need to register or log in. They select a service, pick a date and time, enter
                    their contact details, and receive immediate confirmation.
                  </p>
                </div>
              </details>

              <details
                name="faq-group"
                className="group rounded-lg bg-surface border border-outline px-xl py-lg transition-colors duration-state-change ease-state-change hover:border-outline-strong"
              >
                <summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-on-surface">
                  <span>How do businesses share their booking links?</span>
                  <span
                    className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-md">
                  <p className="font-body text-body-md text-on-surface-variant">
                    Copy your unique booking link from the Booking Page tab in one click and paste it into your WhatsApp
                    profile, Instagram bio, Google Business listing, or website.
                  </p>
                </div>
              </details>

              <details
                name="faq-group"
                className="group rounded-lg bg-surface border border-outline px-xl py-lg transition-colors duration-state-change ease-state-change hover:border-outline-strong"
              >
                <summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-on-surface">
                  <span>Can businesses manage their services and currencies?</span>
                  <span
                    className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-md">
                  <p className="font-body text-body-md text-on-surface-variant">
                    Yes. You can add, edit, pause, or remove services anytime—including prices in South African Rand (ZAR)
                    or other country currencies as your business expands.
                  </p>
                </div>
              </details>

              <details
                name="faq-group"
                className="group rounded-lg bg-surface border border-outline px-xl py-lg transition-colors duration-state-change ease-state-change hover:border-outline-strong"
              >
                <summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-on-surface">
                  <span>How does appointment availability work?</span>
                  <span
                    className="material-symbols-outlined text-[20px] text-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-md">
                  <p className="font-body text-body-md text-on-surface-variant">
                    Set your regular weekly opening and closing times, mark closed days, and block off specific dates or
                    break periods. Only truly open slots are shown to customers.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* 8. Final CTA Section */}
        <section className="bg-gradient-to-b from-tertiary via-primary to-primary text-on-primary py-3xl lg:py-4xl">
          <div className="max-w-[1200px] mx-auto px-xl lg:px-2xl text-center flex flex-col items-center gap-lg">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-primary text-balance max-w-2xl">
              Ready to make booking easier?
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-primary max-w-xl text-pretty">
              Give your customers a simpler way to book and give yourself more time to focus on your business.
            </p>
            <div className="pt-sm">
              <button
                type="button"
                onClick={goAuthOrDashboard}
                className="inline-flex items-center justify-center gap-sm px-2xl py-md rounded-full bg-surface text-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              >
                <span>Get Started Free</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 9. Footer */}
      <footer className="bg-primary text-on-primary border-t border-white/15">
        <div className="max-w-[1200px] mx-auto px-xl lg:px-2xl py-3xl lg:py-4xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2xl pb-2xl border-b border-white/15">
            <div className="md:col-span-5 flex flex-col gap-md">
              <button type="button" onClick={() => onNavigate('/')} className="w-fit text-left">
                <BrandMark variant="footer" />
              </button>
              <p className="font-body text-body-sm text-white max-w-xs">
                Bookings without the back-and-forth. Appointment scheduling built for small service businesses in South
                Africa and beyond.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-xl">
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-md text-white">Product</span>
                <a href="#product-showcase" className="font-body text-body-sm text-white hover:underline">
                  Product overview
                </a>
                <a href="#features" className="font-body text-body-sm text-white hover:underline">
                  Features
                </a>
                <a href="#pricing" className="font-body text-body-sm text-white hover:underline">
                  Pricing
                </a>
              </div>
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-md text-white">Support</span>
                <a href="#how-it-works" className="font-body text-body-sm text-white hover:underline">
                  How it works
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/book/kloofstreet')}
                  className="font-body text-body-sm text-white hover:underline text-left"
                >
                  Live Booking Demo
                </button>
              </div>
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-md text-white">Account</span>
                <button
                  type="button"
                  onClick={goAuthOrDashboard}
                  className="font-body text-body-sm text-white hover:underline text-left"
                >
                  Business Sign In
                </button>
                <a href="mailto:hello@schedbookr.com" className="font-body text-body-sm text-white hover:underline">
                  Contact
                </a>
              </div>
            </div>
          </div>

          <div className="pt-xl flex flex-wrap items-center justify-between gap-md">
            <p className="font-body text-body-sm text-white">© 2026 SchedBookr. All rights reserved.</p>
            <p className="font-body text-body-sm text-white">Bookings without the back-and-forth.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
