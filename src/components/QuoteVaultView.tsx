import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Search } from 'lucide-react';
import { QuoteCard } from './QuoteCard';
import { useVelora } from '../context/VeloraContext';
import { CATEGORIES, QUOTES } from '../data/quotes';
import { Category } from '../types/velora';

interface QuoteVaultViewProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  quoteIds: string[];
  emptyTitle: string;
  emptyDescription: string;
  icon: React.ReactNode;
}

export const QuoteVaultView: React.FC<QuoteVaultViewProps> = ({
  eyebrow,
  title,
  subtitle,
  quoteIds,
  emptyTitle,
  emptyDescription,
  icon,
}) => {
  const { navigateToDiscover } = useVelora();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');

  const quotes = useMemo(() => {
    const map = new Map(QUOTES.map((q) => [q.id, q]));
    return quoteIds
      .map((id) => map.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q))
      .filter((q) => {
        if (category !== 'All' && q.category !== category) return false;
        const term = query.trim().toLowerCase();
        if (!term) return true;
        return (
          q.text.toLowerCase().includes(term) ||
          q.author.toLowerCase().includes(term) ||
          q.category.toLowerCase().includes(term)
        );
      });
  }, [quoteIds, query, category]);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            {title}
          </h1>
          <p className="max-w-xl text-sm text-[var(--text-secondary)]">{subtitle}</p>
        </div>

        <div className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)]">
          {quoteIds.length} {quoteIds.length === 1 ? 'quote' : 'quotes'}
        </div>
      </header>

      {quoteIds.length > 0 && (
        <div className="surface-card flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C7A66A]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by quote or author..."
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[#C7A66A]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCategory('All')}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                category === 'All'
                  ? 'bg-[#29262D] text-[#FFF9F0] dark:bg-[#C7A66A] dark:text-[#17151B]'
                  : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-[#29262D] text-[#FFF9F0] dark:bg-[#C7A66A] dark:text-[#17151B]'
                    : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {quoteIds.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-editorial rounded-[2rem] p-12 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C7A66A]/15 text-[#C7A66A]">
            {icon}
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
            {emptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
            {emptyDescription}
          </p>
          <button
            onClick={() => navigateToDiscover('All')}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#29262D] px-6 py-2.5 text-xs font-semibold text-[#FFF9F0] transition hover:opacity-90 dark:bg-[#C7A66A] dark:text-[#17151B]"
          >
            <Compass className="h-4 w-4" />
            <span>Explore Quotes</span>
          </button>
        </motion.div>
      ) : quotes.length === 0 ? (
        <div className="surface-card rounded-3xl p-10 text-center text-sm text-[var(--text-muted)]">
          No quotes match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {quotes.map((quote, idx) => (
            <QuoteCard key={quote.id} quote={quote} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
};
