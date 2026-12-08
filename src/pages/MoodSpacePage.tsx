import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Compass,
  Copy,
  Heart,
  Palette,
  Share2,
  Sparkles,
} from 'lucide-react';
import { QuoteCard } from '../components/QuoteCard';
import { useVelora } from '../context/VeloraContext';
import { MOODS, QUOTES } from '../data/quotes';
import { Mood } from '../types/velora';
import { pickRandomQuote } from '../utils/quoteActions';

export const MoodSpacePage: React.FC = () => {
  const {
    isLiked,
    isSaved,
    toggleLike,
    toggleSave,
    handleCopyQuote,
    handleShareQuote,
    navigateToStudio,
    recordQuoteView,
  } = useVelora();

  const [selectedMood, setSelectedMood] = useState<Mood>('Peaceful');
  const [recentIds, setRecentIds] = useState<string[]>([]);

  const moodMeta = useMemo(
    () => MOODS.find((m) => m.id === selectedMood) ?? MOODS[0],
    [selectedMood]
  );

  const moodQuotes = useMemo(
    () => QUOTES.filter((q) => q.moods.includes(selectedMood)),
    [selectedMood]
  );

  const [featuredId, setFeaturedId] = useState<string>(
    () => QUOTES.find((q) => q.moods.includes('Peaceful'))?.id ?? QUOTES[0].id
  );

  const featuredQuote = useMemo(
    () => moodQuotes.find((q) => q.id === featuredId) ?? moodQuotes[0] ?? QUOTES[0],
    [moodQuotes, featuredId]
  );

  const handleSelectMood = (mood: Mood) => {
    setSelectedMood(mood);
    const pool = QUOTES.filter((q) => q.moods.includes(mood));
    const picked = pickRandomQuote(pool, []);
    setFeaturedId(picked.id);
    setRecentIds([picked.id]);
    recordQuoteView(picked.id);
  };

  const handleDiscoverAnotherForMood = () => {
    const picked = pickRandomQuote(moodQuotes, [featuredQuote.id, ...recentIds]);
    setFeaturedId(picked.id);
    setRecentIds((prev) => [picked.id, ...prev.slice(0, 4)]);
    recordQuoteView(picked.id);
  };

  const liked = isLiked(featuredQuote.id);
  const saved = isSaved(featuredQuote.id);

  return (
    <div className="space-y-9">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
          Mood Space
        </p>
        <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          How does your spirit feel right now?
        </h1>
        <p className="max-w-xl text-sm text-[var(--text-secondary)]">
          Choose your current state of mind to receive words crafted to meet you gently
          where you are.
        </p>
      </header>

      {/* Animated Mood Selector Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MOODS.map((mood) => {
          const active = mood.id === selectedMood;
          return (
            <motion.button
              key={mood.id}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectMood(mood.id)}
              className={`relative overflow-hidden rounded-3xl border p-4 text-left transition ${
                active
                  ? 'border-[#C7A66A] shadow-md'
                  : 'surface-card hover:border-[#C7A66A]/45'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="velora-mood-highlight"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  className={`absolute inset-0 bg-gradient-to-br ${mood.glow} dark:opacity-25`}
                />
              )}
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: mood.accent }}
                  />
                  {active && <Sparkles className="h-3.5 w-3.5 text-[#C7A66A]" />}
                </div>
                <p className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {mood.label}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                  {mood.subtitle}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mood Spotlight */}
      <section className="surface-editorial relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${moodMeta.glow} opacity-55 dark:opacity-15`}
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3.5 py-1 text-xs font-medium text-[var(--accent-gold)]">
              <Compass className="h-3.5 w-3.5" />
              <span>For when you feel {selectedMood}</span>
            </div>

            <span className="text-xs text-[var(--text-muted)]">
              {moodQuotes.length} curated quotes
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedMood}-${featuredQuote.id}`}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.3 }}
              className="my-7 max-w-3xl"
            >
              <blockquote className="font-quote text-3xl font-medium leading-snug text-[var(--text-primary)] sm:text-4xl">
                “{featuredQuote.text}”
              </blockquote>
              <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                — {featuredQuote.author}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-card)] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleLike(featuredQuote.id)}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  liked
                    ? 'border-[#D9A5A5] bg-[#D9A5A5]/25 text-[#B45E5E] dark:text-[#EEB3B3]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 text-[var(--text-secondary)]'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} />
                <span>{liked ? 'Liked' : 'Like'}</span>
              </motion.button>

              <button
                onClick={() => toggleSave(featuredQuote.id)}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  saved
                    ? 'border-[#C7A66A] bg-[#C7A66A]/22 text-[#9E7C3B] dark:text-[#E5C98E]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 text-[var(--text-secondary)]'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                onClick={() => handleCopyQuote(featuredQuote)}
                className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[#C7A66A]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </button>

              <button
                onClick={() => handleShareQuote(featuredQuote)}
                className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[#C7A66A]"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </button>

              <button
                onClick={() => navigateToStudio(featuredQuote.id)}
                className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[#C7A66A] hover:text-[#C7A66A]"
              >
                <Palette className="h-3.5 w-3.5" />
                <span>Studio</span>
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleDiscoverAnotherForMood}
              className="inline-flex items-center gap-2 rounded-full bg-[#29262D] px-5 py-2.5 text-xs font-semibold text-[#FFF9F0] shadow-md dark:bg-[#C7A66A] dark:text-[#17151B]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Discover Another</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* More Quotes for This Mood */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
          More {selectedMood} Inspiration
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {moodQuotes.map((quote, idx) => (
            <QuoteCard key={quote.id} quote={quote} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
};
