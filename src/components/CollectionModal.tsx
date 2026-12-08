import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, FolderPlus, Plus, X } from 'lucide-react';
import { QUOTES } from '../data/quotes';
import { useVelora } from '../context/VeloraContext';

export const CollectionModal: React.FC = () => {
  const {
    state,
    collectionModalQuoteId,
    closeCollectionModal,
    addQuoteToCollection,
    removeQuoteFromCollection,
    createCollection,
  } = useVelora();

  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);

  const quote = collectionModalQuoteId
    ? QUOTES.find((q) => q.id === collectionModalQuoteId)
    : null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !collectionModalQuoteId) return;
    const col = createCollection(newName);
    addQuoteToCollection(col.id, collectionModalQuoteId);
    setNewName('');
    setCreating(false);
  };

  return (
    <AnimatePresence>
      {quote && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onClick={closeCollectionModal}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-editorial w-full max-w-md rounded-3xl p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C7A66A]">
                  Save to Collection
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                  Curate your sanctuary
                </h3>
              </div>
              <button
                onClick={closeCollectionModal}
                className="rounded-full p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5">
              <p className="font-quote text-base italic leading-snug text-[var(--text-primary)] line-clamp-2">
                “{quote.text}”
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">— {quote.author}</p>
            </div>

            <div className="mt-4 max-h-60 space-y-2 overflow-y-auto pr-1">
              {state.collections.length === 0 ? (
                <p className="py-4 text-center text-sm text-[var(--text-muted)]">
                  No collections yet. Create your first one below.
                </p>
              ) : (
                state.collections.map((col) => {
                  const hasQuote = col.quoteIds.includes(quote.id);
                  return (
                    <button
                      key={col.id}
                      onClick={() =>
                        hasQuote
                          ? removeQuoteFromCollection(col.id, quote.id)
                          : addQuoteToCollection(col.id, quote.id)
                      }
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                        hasQuote
                          ? 'border-[#C7A66A]/60 bg-[#C7A66A]/10'
                          : 'border-[var(--border-card)] hover:border-[#C7A66A]/40 hover:bg-[var(--bg-muted)]'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                          {col.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {col.quoteIds.length}{' '}
                          {col.quoteIds.length === 1 ? 'quote' : 'quotes'}
                        </p>
                      </div>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${
                          hasQuote
                            ? 'bg-[#C7A66A] text-white'
                            : 'border border-[var(--border-subtle)] text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {creating ? (
              <form onSubmit={handleCreate} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Collection name..."
                  autoFocus
                  className="flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#29262D] px-4 py-2 text-xs font-medium text-[#FFF9F0] transition hover:opacity-90 dark:bg-[#C7A66A] dark:text-[#17151B]"
                >
                  Create
                </button>
              </form>
            ) : (
              <button
                onClick={() => setCreating(true)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-[#C7A66A]/55 py-2.5 text-sm font-medium text-[#C7A66A] transition hover:bg-[#C7A66A]/10"
              >
                <FolderPlus className="h-4 w-4" />
                <span>New Collection</span>
                <Plus className="h-3.5 w-3.5" />
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
