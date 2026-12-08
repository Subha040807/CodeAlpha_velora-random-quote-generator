import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Edit3,
  FolderHeart,
  FolderPlus,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { QuoteCard } from '../components/QuoteCard';
import { useVelora } from '../context/VeloraContext';
import { QUOTES } from '../data/quotes';

export const CollectionsPage: React.FC = () => {
  const {
    state,
    createCollection,
    renameCollection,
    deleteCollection,
    addQuoteToCollection,
    removeQuoteFromCollection,
  } = useVelora();

  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(
    null
  );
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showQuotePicker, setShowQuotePicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  const selectedCollection = useMemo(
    () => state.collections.find((c) => c.id === selectedCollectionId) ?? null,
    [state.collections, selectedCollectionId]
  );

  const selectedQuotes = useMemo(() => {
    if (!selectedCollection) return [];
    const map = new Map(QUOTES.map((q) => [q.id, q]));
    return selectedCollection.quoteIds
      .map((id) => map.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
  }, [selectedCollection]);

  const pickerResults = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    if (!q) return QUOTES.slice(0, 24);
    return QUOTES.filter(
      (item) =>
        item.text.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [pickerSearch]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = createCollection(newName, newDesc);
    setNewName('');
    setNewDesc('');
    setShowCreateForm(false);
    setSelectedCollectionId(created.id);
  };

  const startEditing = (id: string, name: string, description: string) => {
    setEditingId(id);
    setEditName(name);
    setEditDesc(description);
  };

  const handleSaveEdit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!editName.trim()) return;
    renameCollection(id, editName, editDesc);
    setEditingId(null);
  };

  if (selectedCollection) {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setSelectedCollectionId(null)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[#C7A66A] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Collections</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowQuotePicker(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#29262D] px-4 py-2 text-xs font-semibold text-[#FFF9F0] transition hover:opacity-90 dark:bg-[#C7A66A] dark:text-[#17151B]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Quotes</span>
            </button>

            <button
              onClick={() =>
                startEditing(
                  selectedCollection.id,
                  selectedCollection.name,
                  selectedCollection.description
                )
              }
              className="rounded-full border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:border-[#C7A66A]"
              title="Rename collection"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Collection Header */}
        <div className="surface-editorial rounded-[2rem] p-7 sm:p-9">
          {editingId === selectedCollection.id ? (
            <form
              onSubmit={(e) => handleSaveEdit(e, selectedCollection.id)}
              className="space-y-3 max-w-lg"
            >
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 font-display text-xl font-semibold text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
              />
              <input
                type="text"
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                placeholder="Optional description..."
                className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-sm text-[var(--text-secondary)] outline-none focus:border-[#C7A66A]"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-full bg-[#C7A66A] px-4 py-2 text-xs font-semibold text-[#FFF9F0]"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs text-[var(--text-muted)]"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                Curated Collection · {selectedQuotes.length}{' '}
                {selectedQuotes.length === 1 ? 'quote' : 'quotes'}
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {selectedCollection.name}
              </h1>
              {selectedCollection.description && (
                <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
                  {selectedCollection.description}
                </p>
              )}
            </div>
          )}
        </div>

        {selectedQuotes.length === 0 ? (
          <div className="surface-card rounded-3xl p-12 text-center">
            <FolderHeart className="mx-auto h-8 w-8 text-[#C7A66A]" />
            <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
              This collection is empty
            </h3>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Add meaningful quotes from the library to shape this space.
            </p>
            <button
              onClick={() => setShowQuotePicker(true)}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C7A66A] px-5 py-2.5 text-xs font-semibold text-[#FFF9F0]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Quotes Now</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {selectedQuotes.map((quote, idx) => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                index={idx}
                onRemoveFromCollection={() =>
                  removeQuoteFromCollection(selectedCollection.id, quote.id)
                }
              />
            ))}
          </div>
        )}

        {/* Quote Picker Modal */}
        <AnimatePresence>
          {showQuotePicker && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
              onClick={() => setShowQuotePicker(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                onClick={(e) => e.stopPropagation()}
                className="surface-editorial flex max-h-[82vh] w-full max-w-2xl flex-col rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                      Add to {selectedCollection.name}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-[var(--text-primary)]">
                      Browse Quotes
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowQuotePicker(false)}
                    className="rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-muted)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative mt-4">
                  <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#C7A66A]" />
                  <input
                    type="text"
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    placeholder="Search quotes, authors or themes..."
                    className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
                  />
                </div>

                <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-1">
                  {pickerResults.map((item) => {
                    const added = selectedCollection.quoteIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)]/60 p-4"
                      >
                        <div className="min-w-0">
                          <p className="font-quote text-lg leading-snug text-[var(--text-primary)]">
                            “{item.text}”
                          </p>
                          <p className="mt-1 text-xs text-[var(--text-muted)]">
                            — {item.author} · {item.category}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            added
                              ? removeQuoteFromCollection(
                                  selectedCollection.id,
                                  item.id
                                )
                              : addQuoteToCollection(
                                  selectedCollection.id,
                                  item.id
                                )
                          }
                          className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                            added
                              ? 'bg-[#C7A66A] text-[#FFF9F0]'
                              : 'border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#C7A66A]'
                          }`}
                        >
                          {added ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
            Curated Sanctuaries
          </p>
          <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            Your Collections
          </h1>
          <p className="max-w-xl text-sm text-[var(--text-secondary)]">
            Organize quotes into personal moodboards, quiet rituals, and themed chapters.
          </p>
        </div>

        <button
          onClick={() => setShowCreateForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full bg-[#29262D] px-5 py-2.5 text-xs font-semibold text-[#FFF9F0] shadow-sm transition hover:opacity-90 dark:bg-[#C7A66A] dark:text-[#17151B]"
        >
          <FolderPlus className="h-4 w-4" />
          <span>New Collection</span>
        </button>
      </header>

      {/* Create Collection Panel */}
      <AnimatePresence>
        {showCreateForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleCreate}
            className="surface-editorial overflow-hidden rounded-3xl p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              Create a new collection
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Collection title (e.g. Evening Calm)"
                required
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
              />
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Short description (optional)"
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-full bg-[#C7A66A] px-5 py-2 text-xs font-semibold text-[#FFF9F0]"
              >
                Create Collection
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="rounded-full border border-[var(--border-subtle)] px-5 py-2 text-xs text-[var(--text-muted)]"
              >
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Collections Grid */}
      {state.collections.length === 0 ? (
        <div className="surface-editorial rounded-[2rem] p-12 text-center">
          <FolderHeart className="mx-auto h-10 w-10 text-[#C7A66A]" />
          <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--text-primary)]">
            No collections yet
          </h3>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Create your first themed collection to begin curating quotes.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {state.collections.map((col, idx) => {
            const previewQuote = QUOTES.find((q) => q.id === col.quoteIds[0]);
            const isEditing = editingId === col.id;
            const isConfirmingDelete = confirmDeleteId === col.id;

            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="surface-card flex flex-col justify-between rounded-3xl p-6 transition hover:shadow-xl"
              >
                {isEditing ? (
                  <form
                    onSubmit={(e) => handleSaveEdit(e, col.id)}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm font-semibold text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
                    />
                    <input
                      type="text"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      placeholder="Description..."
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-secondary)] outline-none focus:border-[#C7A66A]"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="rounded-full bg-[#C7A66A] px-3.5 py-1.5 text-xs font-medium text-[#FFF9F0]"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs text-[var(--text-muted)]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div
                    onClick={() => setSelectedCollectionId(col.id)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#C7A66A]/15 px-3 py-1 text-[11px] font-medium text-[#9D7A3B] dark:text-[#DFC28C]">
                        {col.quoteIds.length}{' '}
                        {col.quoteIds.length === 1 ? 'quote' : 'quotes'}
                      </span>
                      <FolderHeart className="h-4 w-4 text-[#C7A66A]" />
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
                      {col.name}
                    </h3>

                    {col.description && (
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {col.description}
                      </p>
                    )}

                    <div className="mt-4 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-muted)] p-3.5">
                      {previewQuote ? (
                        <p className="font-quote text-base italic text-[var(--text-primary)] line-clamp-2">
                          “{previewQuote.text}”
                        </p>
                      ) : (
                        <p className="text-xs italic text-[var(--text-muted)]">
                          Open to add quotes to this collection
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-card)] pt-3.5">
                  <button
                    onClick={() => setSelectedCollectionId(col.id)}
                    className="text-xs font-semibold text-[#C7A66A] hover:underline"
                  >
                    Open Collection
                  </button>

                  {isConfirmingDelete ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          deleteCollection(col.id);
                          setConfirmDeleteId(null);
                        }}
                        className="rounded-full bg-[#C86D6D] px-3 py-1 text-[11px] font-medium text-white"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-[11px] text-[var(--text-muted)]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          startEditing(col.id, col.name, col.description)
                        }
                        aria-label="Rename collection"
                        className="rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setConfirmDeleteId(col.id)}
                        aria-label="Delete collection"
                        className="rounded-full p-2 text-[var(--text-muted)] hover:bg-[#D9A5A5]/20 hover:text-[#C86D6D]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
