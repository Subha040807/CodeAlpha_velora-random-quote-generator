import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  FolderPlus,
  Heart,
  Moon,
  Palette,
  RefreshCw,
  Search,
  Share2,
  Sparkles,
  Sun,
} from 'lucide-react';
import { FloatingPetals } from '../components/FloatingPetals';
import { useVelora } from '../context/VeloraContext';
import { Category } from '../types/velora';

const HERO_CHIPS: { label: string; category: Category | 'All' }[] = [
  { label: 'Peace', category: 'Peace' },
  { label: 'Hope', category: 'Hope' },
  { label: 'Growth', category: 'Growth' },
  { label: 'Dreams', category: 'Dreams' },
  { label: 'Courage', category: 'Courage' },
  { label: 'More', category: 'All' },
];

interface FeelingCardConfig {
  category: Category;
  subtitle: string;
  gradient: string;
  darkGradient: string;
  accentColor: string;
  illustration: React.ReactNode;
}

const FEELING_CARDS: FeelingCardConfig[] = [
  {
    category: 'Peace',
    subtitle: 'Stillness & quiet breath',
    gradient: 'from-[#E9EFE2] via-[#F8F1E6] to-[#DDE6D2]',
    darkGradient: 'dark:from-[#2C332B] dark:via-[#302A34] dark:to-[#272D26]',
    accentColor: '#AAB89A',
    illustration: (
      <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16 opacity-90">
        <circle cx="40" cy="40" r="28" fill="#AAB89A" fillOpacity="0.22" />
        <path
          d="M24 52C31 44 37 44 40 30C43 44 49 44 56 52"
          stroke="#8CA278"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M20 58H60M28 63H52"
          stroke="#AAB89A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="40" cy="22" r="4" fill="#D5B477" fillOpacity="0.75" />
      </svg>
    ),
  },
  {
    category: 'Hope',
    subtitle: 'First light beyond the mist',
    gradient: 'from-[#F9E7D9] via-[#FFF9F0] to-[#F1D7C5]',
    darkGradient: 'dark:from-[#3B2F2C] dark:via-[#302A34] dark:to-[#352A28]',
    accentColor: '#D5B477',
    illustration: (
      <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16 opacity-90">
        <circle cx="40" cy="42" r="24" fill="#D5B477" fillOpacity="0.2" />
        <path
          d="M40 16V23M22 26L27 31M58 26L53 31M16 44H22M58 44H64"
          stroke="#D5B477"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M27 48C27 40.82 32.82 35 40 35C47.18 35 53 40.82 53 48"
          stroke="#D5B477"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M18 53C25 49 32 52 40 52C48 52 55 49 62 53"
          stroke="#D9A5A5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    category: 'Motivation',
    subtitle: 'Gentle sparks to begin',
    gradient: 'from-[#F5E0CE] via-[#FFF9F0] to-[#EAD1BD]',
    darkGradient: 'dark:from-[#3A2E2B] dark:via-[#302A34] dark:to-[#332928]',
    accentColor: '#D9A5A5',
    illustration: (
      <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16 opacity-90">
        <circle cx="40" cy="40" r="25" fill="#F1D7C5" fillOpacity="0.28" />
        <path
          d="M40 16L44.5 34.5L63 39L44.5 43.5L40 62L35.5 43.5L17 39L35.5 34.5L40 16Z"
          fill="#D5B477"
          fillOpacity="0.26"
          stroke="#D5B477"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    category: 'Loneliness',
    subtitle: 'Solitude & gentle company',
    gradient: 'from-[#E5DDF0] via-[#F8F1E6] to-[#D6CBE5]',
    darkGradient: 'dark:from-[#332C3E] dark:via-[#302A34] dark:to-[#2C2636]',
    accentColor: '#C9BBD8',
    illustration: (
      <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16 opacity-90">
        <circle cx="40" cy="40" r="25" fill="#C9BBD8" fillOpacity="0.24" />
        <path
          d="M46 22C36.5 23.5 30 31.8 31.5 41.2C32.8 49.4 39.8 55.4 48 55.8C41.5 58.6 33.8 56.8 29 51C23.5 44.3 24.5 34.2 31.2 28.5C35.5 24.8 40.9 22.8 46 22Z"
          fill="#C9BBD8"
          fillOpacity="0.45"
          stroke="#A896C2"
          strokeWidth="1.5"
        />
        <circle cx="53" cy="30" r="2" fill="#D5B477" />
        <circle cx="57" cy="41" r="1.5" fill="#D5B477" />
      </svg>
    ),
  },
  {
    category: 'Love',
    subtitle: 'Warmth, grace & devotion',
    gradient: 'from-[#F4DFDF] via-[#FFF9F0] to-[#EAD0D0]',
    darkGradient: 'dark:from-[#3E2B31] dark:via-[#302A34] dark:to-[#35262B]',
    accentColor: '#D9A5A5',
    illustration: (
      <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16 opacity-90">
        <circle cx="40" cy="40" r="25" fill="#D9A5A5" fillOpacity="0.24" />
        <path
          d="M40 57C40 57 21 45.2 21 32.5C21 26.8 25.4 22.5 30.8 22.5C34.5 22.5 37.8 24.5 40 27.6C42.2 24.5 45.5 22.5 49.2 22.5C54.6 22.5 59 26.8 59 32.5C59 45.2 40 57 40 57Z"
          fill="#D9A5A5"
          fillOpacity="0.34"
          stroke="#D18F8F"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    category: 'Healing',
    subtitle: 'Soft unfolding & renewal',
    gradient: 'from-[#EAEBE1] via-[#FFF9F0] to-[#EFE0D8]',
    darkGradient: 'dark:from-[#2E342D] dark:via-[#302A34] dark:to-[#352B2D]',
    accentColor: '#AAB89A',
    illustration: (
      <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16 opacity-90">
        <circle cx="40" cy="40" r="25" fill="#AAB89A" fillOpacity="0.22" />
        <path
          d="M40 58V28M40 44C32 44 27 38 27 30C34 30 40 36 40 44ZM40 38C48 38 53 32 53 24C46 24 40 30 40 38Z"
          stroke="#8FA57B"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="22" r="3" fill="#D9A5A5" fillOpacity="0.75" />
      </svg>
    ),
  },
];

export const HomePage: React.FC = () => {
  const {
    state,
    activeQuote,
    canGoPrev,
    goPrevQuote,
    goNextQuote,
    discoverAnotherQuote,
    isLiked,
    isSaved,
    toggleLike,
    toggleSave,
    toggleTheme,
    handleCopyQuote,
    handleShareQuote,
    openCollectionModal,
    navigateToSearch,
    navigateToDiscover,
    navigateToStudio,
  } = useVelora();

  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToSearch(heroSearch.trim());
  };

  const liked = isLiked(activeQuote.id);
  const saved = isSaved(activeQuote.id);

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* MAIN HERO — Light watercolor illustration uses dark charcoal ink in both Light & Dark themes */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] shadow-[var(--shadow-editorial)]">
        {/* Fantasy Watercolor Castle Background */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-castle.jpg"
            alt="Dreamy pastel watercolor castle in misty hills"
            className="h-full w-full object-cover object-right md:object-center scale-[1.02]"
          />
          {/* Soft warm-ivory readability wash preserving the bright watercolor scenery */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9F0]/94 via-[#F8F1E6]/82 to-[#F8F1E6]/12" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8F1E6]/55 via-transparent to-transparent" />
        </div>

        <FloatingPetals subtle />

        <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-11 lg:px-14 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#9E7C3B]/35 bg-[#FFF9F0]/90 px-3.5 py-1 text-xs font-semibold tracking-[0.18em] uppercase text-[#7A5E2B] shadow-xs backdrop-blur-md">
              <Compass className="h-3.5 w-3.5" />
              <span>Daily Sanctuary</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#29262D] sm:text-5xl lg:text-[3.4rem]">
              A little light
              <br />
              for your journey.
            </h1>

            <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-[#463F4D] sm:text-lg">
              Discover meaningful quotes,
              <br className="hidden sm:inline" /> and find your own light.
            </p>

            {/* Elegant Hero Search Bar */}
            <form
              onSubmit={handleHeroSearchSubmit}
              className="mt-7 flex items-center gap-2 rounded-full border border-[#9E7C3B]/40 bg-[#FFF9F0]/95 p-1.5 pl-4 shadow-lg backdrop-blur-md transition focus-within:border-[#9E7C3B]"
            >
              <Search className="h-4 w-4 shrink-0 text-[#9E7C3B]" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search quotes, moods or ideas"
                className="w-full min-w-0 bg-transparent py-2 text-sm text-[#29262D] placeholder:text-[#685E70] focus:outline-none"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#29262D] px-4 py-2 text-xs font-semibold text-[#FFF8EF] transition hover:bg-[#3A3540]"
              >
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Category Chips */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {HERO_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => navigateToDiscover(chip.category)}
                  className="rounded-full border border-[#29262D]/20 bg-[#FFF9F0]/90 px-3.5 py-1.5 text-xs font-semibold text-[#29262D] shadow-xs backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#9E7C3B] hover:bg-[#FFF9F0]"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CENTRAL QUOTE CARD */}
      <section aria-labelledby="todays-quote-heading">
        <div className="surface-editorial relative overflow-hidden rounded-[2rem]">
          {/* Subtle golden sunlight radial glow */}
          <div
            className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[#F1D7C5]/45 blur-3xl dark:bg-[#D5B477]/12"
            aria-hidden="true"
          />

          <div className="relative z-10 grid items-stretch lg:grid-cols-12">
            {/* Left Quote Column */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C7A66A]/20 text-[var(--accent-gold)]">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                    <span
                      id="todays-quote-heading"
                      className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]"
                    >
                      Today&apos;s Quote
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={toggleTheme}
                      title={
                        state.theme === 'light'
                          ? 'Switch to Dark Theme'
                          : 'Switch to Light Theme'
                      }
                      aria-label="Toggle theme"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)] hover:bg-[var(--bg-muted)]"
                    >
                      {state.theme === 'light' ? (
                        <Moon className="h-3.5 w-3.5" />
                      ) : (
                        <Sun className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      onClick={goPrevQuote}
                      disabled={!canGoPrev}
                      title="Previous quote"
                      aria-label="Previous quote"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={goNextQuote}
                      title="Next quote"
                      aria-label="Next quote"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="my-6 h-px w-16 bg-gradient-to-r from-[#C7A66A]/75 to-transparent" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeQuote.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <blockquote className="font-quote text-[1.75rem] font-medium leading-[1.35] text-[var(--text-primary)] sm:text-4xl lg:text-[2.6rem]">
                      “{activeQuote.text}”
                    </blockquote>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                        — {activeQuote.author}
                      </p>
                      <button
                        onClick={() => navigateToDiscover(activeQuote.category)}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-0.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                      >
                        {activeQuote.category}
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Action Toolbar + Prominent New Quote Button */}
              <div className="mt-8 flex flex-col gap-4 border-t border-[var(--border-card)] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => toggleLike(activeQuote.id)}
                    aria-label={liked ? 'Remove favourite' : 'Favourite quote'}
                    className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${liked
                        ? 'border-[#D9A5A5] bg-[#D9A5A5]/22 text-[#A84E4E] dark:text-[#F2C2C2]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#D9A5A5] hover:text-[#C87D7D]'
                      }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} />
                    <span>{liked ? 'Liked' : 'Favourite'}</span>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.88 }}
                    onClick={() => toggleSave(activeQuote.id)}
                    aria-label={saved ? 'Unsave quote' : 'Save quote'}
                    className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${saved
                        ? 'border-[#C7A66A] bg-[#C7A66A]/20 text-[#8B6A2E] dark:text-[#ECD19C]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                      }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                    <span>{saved ? 'Saved' : 'Save'}</span>
                  </motion.button>

                  <button
                    onClick={() => handleCopyQuote(activeQuote)}
                    className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </button>

                  <button
                    onClick={() => handleShareQuote(activeQuote)}
                    className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share</span>
                  </button>

                  <button
                    onClick={() => openCollectionModal(activeQuote.id)}
                    title="Add to collection"
                    aria-label="Add to collection"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                  >
                    <FolderPlus className="h-3.5 w-3.5" />
                  </button>

                  <button
                    onClick={() => navigateToStudio(activeQuote.id)}
                    title="Open in Quote Studio"
                    aria-label="Open in Quote Studio"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    <Palette className="h-3.5 w-3.5" />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => discoverAnotherQuote()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C7A66A] to-[#B08948] px-6 py-3 text-sm font-semibold tracking-wide text-[#FFF9F0] shadow-md transition hover:shadow-lg sm:w-auto dark:from-[#D5B477] dark:to-[#BA9350] dark:text-[#211D25]"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>New Quote</span>
                </motion.button>
              </div>
            </div>

            {/* Right Fantasy Nature Illustration (Mountains, Meadows & Wildflowers) */}
            <div className="relative min-h-[260px] overflow-hidden bg-[#F1D7C5]/25 p-5 sm:p-7 lg:col-span-5 lg:min-h-[420px] dark:bg-[#26212A]">
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] rounded-t-[8rem] border border-[#C7A66A]/35 shadow-inner">
                <img
                  src="/images/quote-landscape.jpg"
                  alt="Dreamy watercolor mountains, meadow wildflowers, and tranquil lake in gentle sunlight"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211D25]/65 via-[#211D25]/15 to-transparent" />
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-medium tracking-[0.18em] uppercase text-[#FFF8EF] drop-shadow">
                  <span>Velora Sanctuary</span>
                  <span>{activeQuote.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEELINGS SECTION */}
      <section aria-labelledby="feelings-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
              Emotional Compass
            </p>
            <h2
              id="feelings-heading"
              className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
            >
              Explore your feelings
            </h2>
          </div>

          <button
            onClick={() => navigateToDiscover('All')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[#C7A66A]"
          >
            <span>View all themes</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEELING_CARDS.map((card, idx) => (
            <motion.button
              key={card.category}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => navigateToDiscover(card.category)}
              className={`group relative flex items-center justify-between overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-gradient-to-br ${card.gradient} ${card.darkGradient} p-6 text-left shadow-sm transition-shadow hover:shadow-lg`}
            >
              <div className="relative z-10 pr-3">
                <span
                  className="inline-block h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: card.accentColor }}
                />
                <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {card.category}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {card.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--text-primary)] opacity-90 transition group-hover:translate-x-1 group-hover:opacity-100">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-105">
                {card.illustration}
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
};
