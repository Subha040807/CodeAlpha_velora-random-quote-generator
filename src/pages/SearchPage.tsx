import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { QuoteCard } from '../components/QuoteCard';
import { useVelora } from '../context/VeloraContext';
import { CATEGORIES, QUOTES } from '../data/quotes';
import { Category } from '../types/velora';

type SortOption = 'relevance' | 'author' | 'shortest';

const QUICK_AUTHORS = [
  'Rumi',
  'Marcus Aurelius',
  'Maya Angelou',
  'Albert Einstein',
  'Lao Tzu',
  'Oscar Wilde',
  'Anaïs Nin',
];

export const SearchPage: React.FC = () => {
  const { searchQuery, setSearchQuery } = useVelora();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = QUOTES.filter((quote) => {
      if (selectedCategory !== 'All' && quote.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        quote.text.toLowerCase().includes(q) ||
        quote.author.toLowerCase().includes(q) ||
        quote.category.toLowerCase().includes(q) ||
        quote.moods.some((m) => m.toLowerCase().includes(q)) ||
        quote.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'author') {
      return [...filtered].sort((a, b) => a.author.localeCompare(b.author));
    }
    if (sortBy === 'shortest') {
      return [...filtered].sort((a, b) => a.text.length - b.text.length);
    }
    return filtered;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
          Archive of Light
        </p>
        <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Search quotes &amp; authors
        </h1>
        <p className="max-w-xl text-sm text-[var(--text-secondary)]">
          Explore {QUOTES.length} timeless reflections by keyword, theme, mood, or author.
        </p>
      </header>

      {/* Search & Controls */}
      <div className="surface-editorial rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#C7A66A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search quotes, authors, moods or themes..."
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-3 pr-10 pl-11 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[#C7A66A]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort results"
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
            >
              <option value="relevance">Curated Order</option>
              <option value="author">Author A–Z</option>
              <option value="shortest">Shortest First</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              selectedCategory === 'All'
                ? 'bg-[#29262D] text-[#FFF9F0] dark:bg-[#C7A66A] dark:text-[#17151B]'
                : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C7A66A]'
            }`}
          >
            All Themes
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-[#29262D] text-[#FFF9F0] dark:bg-[#C7A66A] dark:text-[#17151B]'
                  : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C7A66A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notable Authors */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-card)] pt-4">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Authors:
          </span>
          {QUICK_AUTHORS.map((author) => (
            <button
              key={author}
              onClick={() => setSearchQuery(author)}
              className="rounded-full bg-[var(--bg-muted)] px-3 py-1 text-xs text-[var(--text-secondary)] transition hover:text-[#C7A66A]"
            >
              {author}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>
          Showing <strong className="text-[var(--text-primary)]">{results.length}</strong>{' '}
          {results.length === 1 ? 'quote' : 'quotes'}
        </span>
        {(searchQuery || selectedCategory !== 'All') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="font-medium text-[#C7A66A] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="surface-card rounded-3xl p-12 text-center"
        >
          <Sparkles className="mx-auto h-8 w-8 text-[#C7A66A]" />
          <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
            No matching quotes found
          </h3>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Try another keyword, feeling, or reset your category filter.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((quote, idx) => (
            <QuoteCard key={quote.id} quote={quote} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
};
