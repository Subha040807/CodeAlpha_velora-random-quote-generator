import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Heart,
  PenLine,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useVelora } from '../context/VeloraContext';
import { MOODS, QUOTES } from '../data/quotes';
import { Mood } from '../types/velora';
import { getLocalDateKey } from '../utils/quoteActions';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const JourneyPage: React.FC = () => {
  const {
    state,
    addReflection,
    deleteReflection,
    addIntention,
    toggleIntention,
    deleteIntention,
    navigateToStudio,
  } = useVelora();

  const [intentionText, setIntentionText] = useState('');
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionMood, setReflectionMood] = useState<Mood | ''>('');

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const activeDaysSet = useMemo(
    () => new Set(state.journey.activeDays),
    [state.journey.activeDays]
  );

  const todayKey = getLocalDateKey();

  const calendarCells = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: { day: number | null; dateKey?: string }[] = [];
    for (let i = 0; i < firstDayIndex; i += 1) {
      cells.push({ day: null });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(
        d
      ).padStart(2, '0')}`;
      cells.push({ day: d, dateKey });
    }
    return cells;
  }, [calendarMonth]);

  const monthLabel = calendarMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const historyItems = useMemo(() => {
    const map = new Map(QUOTES.map((q) => [q.id, q]));
    return state.history
      .map((entry) => ({
        ...entry,
        quote: map.get(entry.quoteId),
      }))
      .filter((item): item is typeof item & { quote: NonNullable<typeof item.quote> } =>
        Boolean(item.quote)
      );
  }, [state.history]);

  const handleAddIntention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!intentionText.trim()) return;
    addIntention(intentionText);
    setIntentionText('');
  };

  const handleAddReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionText.trim()) return;
    addReflection(
      reflectionText,
      reflectionMood === '' ? undefined : reflectionMood
    );
    setReflectionText('');
    setReflectionMood('');
  };

  return (
    <div className="space-y-9">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
          Personal Journey
        </p>
        <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Your quiet growth over time
        </h1>
        <p className="max-w-xl text-sm text-[var(--text-secondary)]">
          Track your daily rhythm, set mindful intentions, and keep gentle reflections
          stored privately on your device.
        </p>
      </header>

      {/* Metrics Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-editorial rounded-3xl p-5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C7A66A]/18 text-[#C7A66A]">
            <Flame className="h-5 w-5" />
          </div>
          <p className="mt-4 font-display text-3xl font-semibold text-[var(--text-primary)]">
            {state.journey.streak}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Day Inspiration Streak
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="surface-card rounded-3xl p-5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C9BBD8]/28 text-[#7C6896] dark:text-[#D1C3E2]">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="mt-4 font-display text-3xl font-semibold text-[var(--text-primary)]">
            {state.journey.totalVisits}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">Total Visits</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="surface-card rounded-3xl p-5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#AAB89A]/25 text-[#5D704B] dark:text-[#B9C9A8]">
            <CalendarIcon className="h-5 w-5" />
          </div>
          <p className="mt-4 font-display text-3xl font-semibold text-[var(--text-primary)]">
            {state.journey.activeDays.length}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">Active Days</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="surface-card rounded-3xl p-5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#D9A5A5]/25 text-[#B45E5E] dark:text-[#E5B0B0]">
            <Heart className="h-5 w-5" />
          </div>
          <p className="mt-4 font-display text-3xl font-semibold text-[var(--text-primary)]">
            {state.likedIds.length}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">Liked Quotes</p>
        </motion.div>
      </section>

      {/* Activity Calendar + Daily Intentions */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Activity Calendar */}
        <section className="surface-editorial rounded-[2rem] p-6 sm:p-7 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                Activity Calendar
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                {monthLabel}
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() =>
                  setCalendarMonth(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                  )
                }
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C7A66A]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() =>
                  setCalendarMonth(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                  )
                }
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#C7A66A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-2 text-center text-[11px] font-medium text-[var(--text-muted)]">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-2">
            {calendarCells.map((cell, idx) => {
              if (!cell.day || !cell.dateKey) {
                return <div key={`empty-${idx}`} className="h-9" />;
              }
              const isActive = activeDaysSet.has(cell.dateKey);
              const isToday = cell.dateKey === todayKey;

              return (
                <div
                  key={cell.dateKey}
                  title={
                    isActive
                      ? `${cell.dateKey} — Visited VELORA`
                      : cell.dateKey
                  }
                  className={`flex h-9 items-center justify-center rounded-xl text-xs font-medium transition ${
                    isActive
                      ? 'bg-gradient-to-br from-[#C7A66A] to-[#D9A5A5] text-[#FFF9F0] shadow-sm'
                      : 'bg-[var(--bg-muted)]/60 text-[var(--text-secondary)]'
                  } ${isToday ? 'ring-2 ring-[#C7A66A] ring-offset-2 ring-offset-[var(--bg-surface)]' : ''}`}
                >
                  {cell.day}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-gradient-to-br from-[#C7A66A] to-[#D9A5A5]" />
              Inspired Day
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border-2 border-[#C7A66A]" />
              Today
            </span>
          </div>
        </section>

        {/* Daily Intentions */}
        <section className="surface-editorial flex flex-col justify-between rounded-[2rem] p-6 sm:p-7 lg:col-span-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
              Daily Intentions
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
              Gentle commitments for today
            </h2>

            <form onSubmit={handleAddIntention} className="mt-4 flex gap-2">
              <input
                type="text"
                value={intentionText}
                onChange={(e) => setIntentionText(e.target.value)}
                placeholder="Write a gentle intention..."
                className="flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[#C7A66A]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-full bg-[#29262D] px-4 py-2.5 text-xs font-semibold text-[#FFF9F0] transition hover:opacity-90 dark:bg-[#C7A66A] dark:text-[#17151B]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </form>

            <div className="mt-5 max-h-64 space-y-2.5 overflow-y-auto pr-1">
              {state.journey.intentions.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--text-muted)]">
                  No intentions set yet. Add one small promise to yourself above.
                </p>
              ) : (
                state.journey.intentions.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)]/70 px-4 py-3"
                  >
                    <button
                      onClick={() => toggleIntention(item.id)}
                      className="flex flex-1 items-center gap-3 text-left"
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                          item.completed
                            ? 'border-[#AAB89A] bg-[#AAB89A] text-white'
                            : 'border-[var(--border-subtle)]'
                        }`}
                      >
                        {item.completed && <Check className="h-3 w-3" />}
                      </span>
                      <span
                        className={`text-sm transition ${
                          item.completed
                            ? 'line-through text-[var(--text-muted)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {item.text}
                      </span>
                    </button>

                    <button
                      onClick={() => deleteIntention(item.id)}
                      aria-label="Delete intention"
                      className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[#D9A5A5]/20 hover:text-[#C86D6D]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Personal Reflections & Quote History */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Personal Reflections */}
        <section className="surface-editorial rounded-[2rem] p-6 sm:p-7 lg:col-span-7">
          <div className="flex items-center gap-2">
            <PenLine className="h-4 w-4 text-[#C7A66A]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
              Personal Reflections
            </p>
          </div>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
            Journal your thoughts
          </h2>

          <form onSubmit={handleAddReflection} className="mt-4 space-y-3">
            <textarea
              rows={3}
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              placeholder="What resonated with your heart today?"
              className="w-full resize-none rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[#C7A66A]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <select
                value={reflectionMood}
                onChange={(e) => setReflectionMood(e.target.value as Mood | '')}
                aria-label="Select mood for reflection"
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-xs text-[var(--text-secondary)] outline-none focus:border-[#C7A66A]"
              >
                <option value="">Optional mood tag...</option>
                {MOODS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#C7A66A] to-[#B69052] px-5 py-2 text-xs font-semibold text-[#FFF9F0] shadow-sm"
              >
                Save Reflection
              </button>
            </div>
          </form>

          <div className="mt-6 space-y-3 max-h-80 overflow-y-auto pr-1">
            {state.journey.reflections.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] p-6 text-center text-sm text-[var(--text-muted)]">
                Your private reflections will appear here.
              </div>
            ) : (
              state.journey.reflections.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)]/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      <span>
                        {new Date(entry.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      {entry.mood && (
                        <span className="rounded-full bg-[#C9BBD8]/25 px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-primary)]">
                          {entry.mood}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => deleteReflection(entry.id)}
                      aria-label="Delete reflection"
                      className="rounded-full p-1 text-[var(--text-muted)] hover:text-[#C86D6D]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-primary)]">
                    {entry.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Quote History */}
        <section className="surface-editorial rounded-[2rem] p-6 sm:p-7 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#C7A66A]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
              Quote History
            </p>
          </div>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
            Recently visited
          </h2>

          <div className="mt-5 max-h-[26rem] space-y-3 overflow-y-auto pr-1">
            {historyItems.length === 0 ? (
              <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                <BookOpen className="mx-auto mb-2 h-6 w-6 text-[#C7A66A]" />
                Your quote reading trail is currently clear.
              </div>
            ) : (
              historyItems.map((entry, idx) => (
                <div
                  key={`${entry.quoteId}-${entry.viewedAt}-${idx}`}
                  className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)]/70 p-4"
                >
                  <p className="font-quote text-lg leading-snug text-[var(--text-primary)]">
                    “{entry.quote.text}”
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span>— {entry.quote.author}</span>
                    <button
                      onClick={() => navigateToStudio(entry.quote.id)}
                      className="font-medium text-[#C7A66A] hover:underline"
                    >
                      Studio
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
