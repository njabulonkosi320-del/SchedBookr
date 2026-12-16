import React, { useState } from 'react';
import { BrandMark } from '../components/BrandMark.tsx';
import { signInWithGoogle, signInWithPassword, signUpWithPassword } from '../lib/supabase.ts';

interface AuthPageProps {
  onNavigate: (path: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showSignInPass, setShowSignInPass] = useState(false);
  const [showSignUpPass, setShowSignUpPass] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Could not complete Google sign-in. Please allow popups and try again.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    setLoading(true);
    try {
      if (mode === 'signup') {
        const { data } = await signUpWithPassword(email.trim(), password, businessName.trim() || undefined);
        if (!data.session) {
          setInfoMsg('Check your email to confirm your account, then sign in.');
          return;
        }
      } else {
        await signInWithPassword(email.trim(), password);
      }
      onNavigate('/dashboard');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not complete authentication. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      <main className="relative flex-1 flex flex-col items-center justify-center px-lg py-2xl overflow-hidden">
        {/* Soft lavender & soft-blue atmospheric wash + subtle faded grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-pale-lavender/90 via-surface-container-low/70 to-surface"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-35"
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
          className="pointer-events-none absolute -top-24 left-[15%] w-[420px] h-[420px] rounded-full bg-lavender/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-16 right-[15%] w-[380px] h-[380px] rounded-full bg-soft-blue/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center gap-xl">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
          >
            <BrandMark />
          </button>

          {/* Centered Auth Card */}
          <section className="w-full rounded-2xl bg-surface border border-outline shadow-[0_24px_64px_-16px_rgba(20,33,61,0.08)] p-xl lg:p-2xl flex flex-col gap-xl">
            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="grid grid-cols-2 gap-xs rounded-full bg-surface-container-low border border-outline p-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                onClick={() => {
                  setMode('signin');
                  setErrorMsg(null);
                  setInfoMsg(null);
                }}
                className={`py-sm px-md rounded-full font-label text-label-md transition-colors duration-state-change ${
                  mode === 'signin'
                    ? 'bg-surface text-on-surface border border-outline'
                    : 'bg-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                onClick={() => {
                  setMode('signup');
                  setErrorMsg(null);
                  setInfoMsg(null);
                }}
                className={`py-sm px-md rounded-full font-label text-label-md transition-colors duration-state-change ${
                  mode === 'signup'
                    ? 'bg-surface text-on-surface border border-outline'
                    : 'bg-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Create account
              </button>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg bg-error-container border border-error/20 px-md py-sm font-body text-body-sm text-on-error-container"
              >
                {errorMsg}
              </div>
            )}
            {infoMsg && (
              <div
                role="status"
                className="rounded-lg bg-surface-container-low border border-outline px-md py-sm font-body text-body-sm text-on-surface"
              >
                {infoMsg}
              </div>
            )}

            {mode === 'signin' ? (
              <div role="tabpanel" className="flex flex-col gap-lg">
                <header className="flex flex-col gap-xs text-center">
                  <h1 className="font-headline text-headline-md text-on-surface">Welcome back</h1>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Sign in to manage your appointments, services, and booking link.
                  </p>
                </header>

                {/* Google Sign-In */}
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleGoogleSignIn()}
                  className="w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M21.6 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.32 2.98-7.36Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 22c2.7 0 4.96-.9 6.62-2.41l-3.24-2.5c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.58A10 10 0 0 0 12 22Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M6.41 13.93A6 6 0 0 1 6.1 12c0-.67.11-1.32.31-1.93V7.49H3.06A10 10 0 0 0 2 12c0 1.61.39 3.14 1.06 4.51l3.35-2.58Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.95c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.95 2.96 14.7 2 12 2A10 10 0 0 0 3.06 7.49l3.35 2.58C7.2 7.71 9.4 5.95 12 5.95Z"
                    />
                  </svg>
                  <span>{loading ? 'Signing in...' : 'Continue with Google'}</span>
                </button>

                <div className="flex items-center gap-md">
                  <span className="flex-1 h-px bg-outline" aria-hidden="true" />
                  <span className="font-label text-label-sm text-on-surface-variant">or with email</span>
                  <span className="flex-1 h-px bg-outline" aria-hidden="true" />
                </div>

                <form className="flex flex-col gap-md" onSubmit={handleFormSubmit}>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="signin-email" className="font-label text-label-md text-on-surface">
                      Email address
                    </label>
                    <input
                      id="signin-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="thabo@kloofstreetgrooming.co.za"
                      className="w-full rounded-md border border-outline-strong bg-surface px-lg py-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <label htmlFor="signin-password" className="font-label text-label-md text-on-surface">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => handleGoogleSignIn()}
                        className="font-label text-label-sm text-primary hover:underline"
                      >
                        Use Google sign-in
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="signin-password"
                        type={showSignInPass ? 'text' : 'password'}
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-md border border-outline-strong bg-surface pl-lg pr-12 py-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignInPass((v) => !v)}
                        aria-label={showSignInPass ? 'Hide password' : 'Show password'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          {showSignInPass ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-sm w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.45)] transition-colors duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60"
                  >
                    <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                  </button>
                </form>
              </div>
            ) : (
              <div role="tabpanel" className="flex flex-col gap-lg">
                <header className="flex flex-col gap-xs text-center">
                  <h1 className="font-headline text-headline-md text-on-surface">Create your free account</h1>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Launch your booking page in minutes—built for South African &amp; global service businesses.
                  </p>
                </header>

                <form className="flex flex-col gap-md" onSubmit={handleFormSubmit}>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="signup-business" className="font-label text-label-md text-on-surface">
                      Business name
                    </label>
                    <input
                      id="signup-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Kloof Street Grooming"
                      className="w-full rounded-md border border-outline-strong bg-surface px-lg py-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-xs">
                    <label htmlFor="signup-email" className="font-label text-label-md text-on-surface">
                      Work email
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="thabo@kloofstreetgrooming.co.za"
                      className="w-full rounded-md border border-outline-strong bg-surface px-lg py-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-xs">
                    <label htmlFor="signup-password" className="font-label text-label-md text-on-surface">
                      Create password
                    </label>
                    <div className="relative">
                      <input
                        id="signup-password"
                        type={showSignUpPass ? 'text' : 'password'}
                        autoComplete="new-password"
                        minLength={8}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        className="w-full rounded-md border border-outline-strong bg-surface pl-lg pr-12 py-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignUpPass((v) => !v)}
                        aria-label={showSignUpPass ? 'Hide password' : 'Show password'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          {showSignUpPass ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-sm w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_6px_18px_-4px_rgba(91,88,235,0.45)] transition-colors duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60"
                  >
                    <span>{loading ? 'Creating workspace...' : 'Get Started Free'}</span>
                  </button>
                </form>
              </div>
            )}
          </section>

          <p className="font-body text-body-sm text-on-surface-variant text-center">
            Customers booking an appointment never need an account.{' '}
            <button
              type="button"
              onClick={() => onNavigate('/book/kloofstreet')}
              className="text-primary font-label hover:underline"
            >
              Preview public booking page
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};
