import React, { useState } from 'react';
import {
  AlertTriangle,
  Compass,
  HeartOff,
  History,
  Moon,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { VeloraLogo } from '../components/VeloraLogo';
import { useVelora } from '../context/VeloraContext';

type ConfirmAction = 'history' | 'favourites' | 'streak' | null;

export const SettingsPage: React.FC = () => {
  const {
    state,
    setTheme,
    clearHistory,
    clearFavourites,
    resetStreak,
  } = useVelora();

  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  const handleConfirm = () => {
    if (confirmAction === 'history') clearHistory();
    if (confirmAction === 'favourites') clearFavourites();
    if (confirmAction === 'streak') resetStreak();
    setConfirmAction(null);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
          Preferences
        </p>
        <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Settings &amp; Sanctuary
        </h1>
        <p className="max-w-xl text-sm text-[var(--text-secondary)]">
          Customize your visual atmosphere and manage your locally stored inspiration data.
        </p>
      </header>

      {/* Appearance / Theme */}
      <section className="surface-editorial rounded-[2rem] p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Atmosphere &amp; Theme
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Your theme preference is saved automatically across visits.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => setTheme('light')}
            className={`flex items-center justify-between rounded-3xl border p-5 text-left transition ${
              state.theme === 'light'
                ? 'border-[#C7A66A] bg-[#FFF9F0] ring-2 ring-[#C7A66A]/30 dark:text-[#29262D]'
                : 'border-[var(--border-subtle)] bg-[#F8F1E6]/70 text-[#29262D] hover:border-[#C7A66A]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1D7C5]/60 text-[#9E7C3B]">
                <Sun className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-[#29262D]">
                  Warm Ivory
                </p>
                <p className="text-xs text-[#5C5563]">
                  Daylight watercolor &amp; soft cream
                </p>
              </div>
            </div>
            {state.theme === 'light' && (
              <span className="rounded-full bg-[#C7A66A] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                Active
              </span>
            )}
          </button>

          <button
            onClick={() => setTheme('dark')}
            className={`flex items-center justify-between rounded-3xl border p-5 text-left transition ${
              state.theme === 'dark'
                ? 'border-[#D5B477] bg-[#302A34] ring-2 ring-[#D5B477]/35'
                : 'border-[var(--border-subtle)] bg-[#211D25] text-[#FFF8EF] hover:border-[#D5B477]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D5B477]/15 text-[#D5B477]">
                <Moon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-[#FFF8EF]">
                  Velvet Twilight
                </p>
                <p className="text-xs text-[#D5C9D5]">
                  Deep plum charcoal &amp; champagne glow
                </p>
              </div>
            </div>
            {state.theme === 'dark' && (
              <span className="rounded-full bg-[#D5B477] px-2.5 py-0.5 text-[10px] font-semibold text-[#211D25]">
                Active
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Data Controls */}
      <section className="surface-editorial rounded-[2rem] p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            Sanctuary Data
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            All favourites, collections, and reflections live exclusively in your
            browser&apos;s localStorage.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)]/60 p-4">
            <div className="flex items-center gap-3">
              <History className="h-5 w-5 text-[#C7A66A]" />
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Clear Quote History
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {state.history.length} entries recorded
                </p>
              </div>
            </div>
            <button
              onClick={() => setConfirmAction('history')}
              disabled={state.history.length === 0}
              className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#D9A5A5] hover:text-[#C86D6D] disabled:opacity-40"
            >
              Clear History
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)]/60 p-4">
            <div className="flex items-center gap-3">
              <HeartOff className="h-5 w-5 text-[#D9A5A5]" />
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Clear Favourite Quotes
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {state.likedIds.length} liked quotes
                </p>
              </div>
            </div>
            <button
              onClick={() => setConfirmAction('favourites')}
              disabled={state.likedIds.length === 0}
              className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#D9A5A5] hover:text-[#C86D6D] disabled:opacity-40"
            >
              Clear Favourites
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)]/60 p-4">
            <div className="flex items-center gap-3">
              <RotateCcw className="h-5 w-5 text-[#AAB89A]" />
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Reset Inspiration Streak
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Current streak: {state.journey.streak}{' '}
                  {state.journey.streak === 1 ? 'day' : 'days'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setConfirmAction('streak')}
              className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#D9A5A5] hover:text-[#C86D6D]"
            >
              Reset Streak
            </button>
          </div>
        </div>

        {/* Inline Confirmation Banner */}
        {confirmAction && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D9A5A5] bg-[#D9A5A5]/15 p-4">
            <div className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#C86D6D]" />
              <span>
                {confirmAction === 'history' &&
                  'Are you sure you want to clear your quote reading history?'}
                {confirmAction === 'favourites' &&
                  'Are you sure you want to remove all liked quotes?'}
                {confirmAction === 'streak' &&
                  'Are you sure you want to reset your daily streak back to 1 day?'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleConfirm}
                className="rounded-full bg-[#C86D6D] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Yes, Proceed
              </button>
              <button
                onClick={() => setConfirmAction(null)}
                className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs text-[var(--text-secondary)]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      {/* About VELORA */}
      <section className="surface-editorial rounded-[2rem] p-6 sm:p-8 space-y-4">
        <VeloraLogo />
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          VELORA is a calm, editorial sanctuary for daily reflection, emotional clarity,
          and timeless literary wisdom. Designed around dreamy watercolor landscapes,
          gentle motion, and distraction-free reading, VELORA helps you pause, reflect,
          and carry meaningful words into your day—with complete local privacy and zero
          accounts required.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-muted)] px-3 py-1">
            <Compass className="h-3.5 w-3.5 text-[#C7A66A]" />
            <span>VELORA v1.0</span>
          </span>
          <span>108 curated quotes · Local-first persistence</span>
        </div>
      </section>
    </div>
  );
};
