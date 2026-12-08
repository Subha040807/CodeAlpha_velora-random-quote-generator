import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Copy,
  FolderPlus,
  Heart,
  Palette,
  Share2,
  Sparkles,
} from 'lucide-react';
import { QuoteCard } from '../components/QuoteCard';
import { useVelora } from '../context/VeloraContext';
import { CATEGORIES, QUOTES } from '../data/quotes';
import { pickRandomQuote } from '../utils/quoteActions';

export const DiscoverPage: React.FC = () => {
  const {
    discoverCategory,
    setDiscoverCategory,
    isLiked,
    isSaved,
    toggleLike,
    toggleSave,
    handleCopyQuote,
    handleShareQuote,
    openCollectionModal,
    navigateToStudio,
    recordQuoteView,
  } = useVelora();

  const pool = useMemo(() => {
    if (discoverCategory === 'All') return QUOTES;
    return QUOTES.filter((q) => q.category === discoverCategory);
  }, [discoverCategory]);

  const [trail, setTrail] = useState<string[]>(() => [pool[0]?.id ?? QUOTES[0].id]);
  const [trailPos, setTrailPos] = useState(0);

  // Sync trail when category filter changes
  useEffect(() => {
    const first = pickRandomQuote(pool, []);
    setTrail([first.id]);
    setTrailPos(0);
    recordQuoteView(first.id);
  }, [discoverCategory, pool, recordQuoteView]);

  const currentQuote = useMemo(() => {
    const id = trail[trailPos];
    return pool.find((q) => q.id === id) ?? pool[0] ?? QUOTES[0];
  }, [trail, trailPos, pool]);

  const handleDiscoverRandom = () => {
    const recent = trail.slice(Math.max(0, trailPos - 4), trailPos + 1).reverse();
    const next = pickRandomQuote(pool, recent);
    setTrail((prev) => [...prev.slice(0, trailPos + 1), next.id]);
    setTrailPos((prev) => prev + 1);
    recordQuoteView(next.id);
  };

  const handlePrev = () => {
    setTrailPos((p) => (p > 0 ? p - 1 : p));
  };

  const handleNext = () => {
    if (trailPos < trail.length - 1) {
      setTrailPos((p) => p + 1);
    } else {
      handleDiscoverRandom();
    }
  };

  const liked = isLiked(currentQuote.id);
  const saved = isSaved(currentQuote.id);

  return (
    <div className="space-y-9">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
          Serendipity &amp; Light
        </p>
        <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Discover wisdom by theme
        </h1>
        <p className="max-w-xl text-sm text-[var(--text-secondary)]">
          Filter by what your heart needs today, wander through spotlight quotes without
          repetition, and save what stays with you.
        </p>
      </header>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setDiscoverCategory('All')}
          className={`rounded-full px-4 py-2 text-xs font-medium transition ${
            discoverCategory === 'All'
              ? 'bg-[#29262D] text-[#FFF9F0] shadow-sm dark:bg-[#C7A66A] dark:text-[#17151B]'
              : 'surface-card text-[var(--text-secondary)] hover:border-[#C7A66A]'
          }`}
        >
          All ({QUOTES.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = QUOTES.filter((q) => q.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setDiscoverCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                discoverCategory === cat
                  ? 'bg-[#29262D] text-[#FFF9F0] shadow-sm dark:bg-[#C7A66A] dark:text-[#17151B]'
                  : 'surface-card text-[var(--text-secondary)] hover:border-[#C7A66A]'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Spotlight Card */}
      <section className="surface-editorial relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#C9BBD8]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#F1D7C5]/25 blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full border border-[#C7A66A]/35 bg-[#C7A66A]/10 px-3.5 py-1 text-xs font-medium tracking-[0.16em] uppercase text-[#C7A66A]">
              {currentQuote.category} Spotlight
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={trailPos === 0}
                aria-label="Previous quote"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[#C7A66A] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next quote"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[#C7A66A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="my-7 max-w-3xl"
            >
              <blockquote className="font-quote text-3xl font-medium leading-snug text-[var(--text-primary)] sm:text-4xl">
                “{currentQuote.text}”
              </blockquote>
              <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                — {currentQuote.author}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-card)] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleLike(currentQuote.id)}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  liked
                    ? 'border-[#D9A5A5] bg-[#D9A5A5]/20 text-[#B45E5E] dark:text-[#EEB3B3]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#D9A5A5]'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} />
                <span>{liked ? 'Liked' : 'Like'}</span>
              </motion.button>

              <button
                onClick={() => toggleSave(currentQuote.id)}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  saved
                    ? 'border-[#C7A66A] bg-[#C7A66A]/18 text-[#9E7C3B] dark:text-[#E5C98E]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C7A66A]'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                onClick={() => handleCopyQuote(currentQuote)}
                className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[#C7A66A]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </button>

              <button
                onClick={() => handleShareQuote(currentQuote)}
                className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[#C7A66A]"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </button>

              <button
                onClick={() => openCollectionModal(currentQuote.id)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C7A66A]"
                title="Add to collection"
              >
                <FolderPlus className="h-3.5 w-3.5" />
              </button>

              <button
                onClick={() => navigateToStudio(currentQuote.id)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C7A66A] hover:text-[#C7A66A]"
                title="Open in Quote Studio"
              >
                <Palette className="h-3.5 w-3.5" />
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleDiscoverRandom}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C7A66A] to-[#B69052] px-5 py-2.5 text-xs font-semibold text-[#FFF9F0] shadow-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Discover Another</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Editorial Grid of Matching Quotes */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            {discoverCategory === 'All'
              ? 'Curated Collection'
              : `${discoverCategory} Reflections`}
          </h2>
          <span className="text-xs text-[var(--text-muted)]">
            {pool.length} quotes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {pool.map((quote, idx) => (
            <QuoteCard key={quote.id} quote={quote} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
};
