import React from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark,
  Copy,
  FolderPlus,
  Heart,
  Palette,
  Share2,
  Trash2,
} from 'lucide-react';
import { Category, Quote } from '../types/velora';
import { useVelora } from '../context/VeloraContext';

const CATEGORY_BADGE_STYLES: Record<Category, string> = {
  Peace: 'bg-[#AAB89A]/25 text-[#425234] dark:bg-[#AAB89A]/22 dark:text-[#D1DFC2]',
  Hope: 'bg-[#F1D7C5]/50 text-[#7A543E] dark:bg-[#F1D7C5]/20 dark:text-[#F6E1D3]',
  Growth: 'bg-[#AAB89A]/28 text-[#3E5034] dark:bg-[#AAB89A]/22 dark:text-[#D1DFC2]',
  Dreams: 'bg-[#C9BBD8]/35 text-[#4E4060] dark:bg-[#C9BBD8]/22 dark:text-[#E6DCF2]',
  Courage: 'bg-[#C7A66A]/24 text-[#735927] dark:bg-[#D5B477]/22 dark:text-[#ECD19C]',
  Motivation: 'bg-[#F1D7C5]/52 text-[#784F37] dark:bg-[#F1D7C5]/20 dark:text-[#F6E1D3]',
  Loneliness: 'bg-[#C9BBD8]/36 text-[#4A3E59] dark:bg-[#C9BBD8]/22 dark:text-[#E6DCF2]',
  Love: 'bg-[#D9A5A5]/30 text-[#764242] dark:bg-[#D9A5A5]/22 dark:text-[#F2CACA]',
  Healing: 'bg-[#D9A5A5]/26 text-[#6B454B] dark:bg-[#D9A5A5]/22 dark:text-[#F2CACA]',
};

interface QuoteCardProps {
  quote: Quote;
  index?: number;
  onRemoveFromCollection?: () => void;
  compact?: boolean;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  index = 0,
  onRemoveFromCollection,
  compact = false,
}) => {
  const {
    isLiked,
    isSaved,
    toggleLike,
    toggleSave,
    handleCopyQuote,
    handleShareQuote,
    openCollectionModal,
    navigateToStudio,
    navigateToDiscover,
  } = useVelora();

  const liked = isLiked(quote.id);
  const saved = isSaved(quote.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.28) }}
      whileHover={{ y: -3 }}
      className={`surface-card group relative flex flex-col justify-between rounded-3xl transition-shadow duration-300 hover:shadow-xl ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => navigateToDiscover(quote.category)}
            className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-wide transition hover:opacity-80 ${
              CATEGORY_BADGE_STYLES[quote.category]
            }`}
          >
            {quote.category}
          </button>

          <button
            onClick={() => navigateToStudio(quote.id)}
            title="Design in Quote Studio"
            className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[#C7A66A]"
          >
            <Palette className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Studio</span>
          </button>
        </div>

        <blockquote
          className={`mt-4 font-quote font-medium leading-relaxed text-[var(--text-primary)] ${
            compact ? 'text-xl' : 'text-2xl'
          }`}
        >
          “{quote.text}”
        </blockquote>

        <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
          — {quote.author}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--border-card)] pt-3.5">
        <div className="flex items-center gap-1">
          <motion.button
            whileTap={{ scale: 0.82 }}
            onClick={() => toggleLike(quote.id)}
            aria-label={liked ? 'Unlike quote' : 'Like quote'}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
              liked
                ? 'bg-[#D9A5A5]/20 text-[#C86D6D] dark:text-[#E59D9D]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[#D9A5A5]'
            }`}
          >
            <motion.div
              animate={liked ? { scale: [1, 1.32, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
            </motion.div>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleSave(quote.id)}
            aria-label={saved ? 'Remove from saved' : 'Save quote'}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
              saved
                ? 'bg-[#C7A66A]/20 text-[#B08A47] dark:text-[#E2C68D]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[#C7A66A]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </motion.button>

          <button
            onClick={() => openCollectionModal(quote.id)}
            aria-label="Add to collection"
            title="Add to Collection"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
          >
            <FolderPlus className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => handleCopyQuote(quote)}
            aria-label="Copy quote"
            title="Copy quote"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
          >
            <Copy className="h-4 w-4" />
          </button>

          <button
            onClick={() => handleShareQuote(quote)}
            aria-label="Share quote"
            title="Share quote"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
          >
            <Share2 className="h-4 w-4" />
          </button>

          {onRemoveFromCollection && (
            <button
              onClick={onRemoveFromCollection}
              aria-label="Remove from collection"
              title="Remove from collection"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[#D9A5A5]/20 hover:text-[#C86D6D]"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
