import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { toPng } from 'html-to-image';
import {
  AlignCenter,
  AlignLeft,
  Download,
  Palette,
  Search,
  Share2,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { useVelora } from '../context/VeloraContext';
import { QUOTES } from '../data/quotes';
import { formatQuoteText, pickRandomQuote } from '../utils/quoteActions';

interface StudioBackdrop {
  id: string;
  name: string;
  image?: string;
  gradient: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  isDark: boolean;
}

const BACKDROPS: StudioBackdrop[] = [
  {
    id: 'aurora',
    name: 'Aurora Mist',
    image: '/images/studio-aurora.jpg',
    gradient: 'linear-gradient(155deg, #F8F1E6 0%, #C9BBD8 52%, #D9A5A5 100%)',
    textColor: '#29262D',
    mutedColor: '#5C5563',
    accentColor: '#9E7C3B',
    isDark: false,
  },
  {
    id: 'meadow',
    name: 'Sage Meadow',
    image: '/images/studio-meadow.jpg',
    gradient: 'linear-gradient(155deg, #FFF9F0 0%, #F1D7C5 48%, #AAB89A 100%)',
    textColor: '#29262D',
    mutedColor: '#535C4B',
    accentColor: '#8E6F36',
    isDark: false,
  },
  {
    id: 'twilight',
    name: 'Twilight Spire',
    image: '/images/studio-twilight.jpg',
    gradient: 'linear-gradient(155deg, #29262D 0%, #3A3248 55%, #1E1B24 100%)',
    textColor: '#FFF9F0',
    mutedColor: '#D4CBBE',
    accentColor: '#DFC28C',
    isDark: true,
  },
  {
    id: 'blossom',
    name: 'Rose Blossom',
    image: '/images/studio-blossom.jpg',
    gradient: 'linear-gradient(155deg, #FFF9F0 0%, #F8F1E6 60%, #F1D7C5 100%)',
    textColor: '#29262D',
    mutedColor: '#6E5A5E',
    accentColor: '#B57B7B',
    isDark: false,
  },
  {
    id: 'ivory',
    name: 'Ivory Editorial',
    gradient: 'linear-gradient(160deg, #FFF9F0 0%, #F8F1E6 55%, #F1D7C5 100%)',
    textColor: '#29262D',
    mutedColor: '#6E6676',
    accentColor: '#C7A66A',
    isDark: false,
  },
  {
    id: 'obsidian',
    name: 'Velvet Dusk',
    gradient: 'linear-gradient(160deg, #29262D 0%, #1C1921 60%, #342A36 100%)',
    textColor: '#F8F1E6',
    mutedColor: '#C9BBD8',
    accentColor: '#C7A66A',
    isDark: true,
  },
];

type FontStyleId = 'cormorant' | 'playfair' | 'dm';
type AspectFormat = 'story' | 'poster';

const FONT_OPTIONS: {
  id: FontStyleId;
  label: string;
  className: string;
}[] = [
  {
    id: 'cormorant',
    label: 'Cormorant Italic',
    className: 'font-quote italic',
  },
  {
    id: 'playfair',
    label: 'Playfair Editorial',
    className: 'font-display',
  },
  {
    id: 'dm',
    label: 'DM Sans Minimal',
    className: 'font-sans-ui',
  },
];

export const QuoteStudioPage: React.FC = () => {
  const { studioQuoteId, setStudioQuoteId, showToast } = useVelora();

  const [backdropId, setBackdropId] = useState<string>('aurora');
  const [fontId, setFontId] = useState<FontStyleId>('cormorant');
  const [aspect, setAspect] = useState<AspectFormat>('story');
  const [align, setAlign] = useState<'center' | 'left'>('center');
  const [showGoldFrame, setShowGoldFrame] = useState(true);
  const [quoteSearch, setQuoteSearch] = useState('');
  const [exporting, setExporting] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);

  const selectedQuote = useMemo(
    () => QUOTES.find((q) => q.id === studioQuoteId) ?? QUOTES[0],
    [studioQuoteId]
  );

  const backdrop = useMemo(
    () => BACKDROPS.find((b) => b.id === backdropId) ?? BACKDROPS[0],
    [backdropId]
  );

  const fontConfig = useMemo(
    () => FONT_OPTIONS.find((f) => f.id === fontId) ?? FONT_OPTIONS[0],
    [fontId]
  );

  const filteredQuotes = useMemo(() => {
    const q = quoteSearch.trim().toLowerCase();
    if (!q) return QUOTES.slice(0, 20);
    return QUOTES.filter(
      (item) =>
        item.text.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    ).slice(0, 25);
  }, [quoteSearch]);

  const handleRandomQuote = () => {
    const next = pickRandomQuote(QUOTES, [selectedQuote.id]);
    setStudioQuoteId(next.id);
  };

  const handleDownloadPng = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      const dataUrl = await toPng(canvasRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
      });
      const link = document.createElement('a');
      link.download = `velora-${selectedQuote.id}-${aspect}.png`;
      link.href = dataUrl;
      link.click();
      showToast('Poster exported as PNG');
    } catch {
      showToast('Could not generate PNG image');
    } finally {
      setExporting(false);
    }
  };

  const handleSharePoster = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      const dataUrl = await toPng(canvasRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], `velora-quote.png`, { type: 'image/png' });

      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: 'VELORA Quote Poster',
          text: formatQuoteText(selectedQuote),
          files: [file],
        });
        showToast('Poster shared');
        return;
      }

      if (navigator.share) {
        await navigator.share({
          title: 'VELORA Quote',
          text: formatQuoteText(selectedQuote),
        });
        showToast('Quote shared');
        return;
      }

      await navigator.clipboard?.writeText(formatQuoteText(selectedQuote));
      showToast('Quote copied for sharing');
    } catch (err) {
      if (!(err instanceof Error && err.name === 'AbortError')) {
        showToast('Share cancelled or unavailable');
      }
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
          Quote Studio
        </p>
        <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Craft shareable story posters
        </h1>
        <p className="max-w-xl text-sm text-[var(--text-secondary)]">
          Pair meaningful words with dreamy watercolor backdrops and export crisp
          Instagram Story-ready artwork.
        </p>
      </header>

      <div className="grid items-start gap-8 xl:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-6 xl:col-span-6">
          {/* Quote Selector */}
          <section className="surface-editorial rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                1. Choose Quote
              </h2>
              <button
                onClick={handleRandomQuote}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#C7A66A]"
              >
                <Shuffle className="h-3.5 w-3.5 text-[#C7A66A]" />
                <span>Randomize</span>
              </button>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C7A66A]" />
              <input
                type="text"
                value={quoteSearch}
                onChange={(e) => setQuoteSearch(e.target.value)}
                placeholder="Search any quote or author..."
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] outline-none focus:border-[#C7A66A]"
              />
            </div>

            <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
              {filteredQuotes.map((q) => {
                const active = q.id === selectedQuote.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => setStudioQuoteId(q.id)}
                    className={`w-full rounded-2xl border px-3.5 py-2.5 text-left transition ${
                      active
                        ? 'border-[#C7A66A] bg-[#C7A66A]/12'
                        : 'border-transparent hover:bg-[var(--bg-muted)]'
                    }`}
                  >
                    <p className="font-quote text-base leading-snug text-[var(--text-primary)] line-clamp-1">
                      “{q.text}”
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {q.author} · {q.category}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Background Selector */}
          <section className="surface-editorial rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              2. Fantasy Backdrop
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BACKDROPS.map((item) => {
                const active = item.id === backdrop.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setBackdropId(item.id)}
                    className={`group overflow-hidden rounded-2xl border p-1.5 text-left transition ${
                      active
                        ? 'border-[#C7A66A] ring-2 ring-[#C7A66A]/35'
                        : 'border-[var(--border-card)] hover:border-[#C7A66A]/50'
                    }`}
                  >
                    <div
                      className="h-16 w-full rounded-xl bg-cover bg-center"
                      style={{
                        backgroundImage: item.image
                          ? `url(${item.image})`
                          : item.gradient,
                      }}
                    />
                    <p className="mt-1.5 px-1 text-xs font-medium text-[var(--text-primary)]">
                      {item.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Typography & Layout Controls */}
          <section className="surface-editorial rounded-3xl p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              3. Typography &amp; Format
            </h2>

            <div className="grid grid-cols-3 gap-2">
              {FONT_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFontId(f.id)}
                  className={`rounded-2xl border px-3 py-2.5 text-xs font-medium transition ${
                    fontId === f.id
                      ? 'border-[#C7A66A] bg-[#C7A66A]/15 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <span className={`block text-sm ${f.className}`}>Aa</span>
                  <span className="mt-0.5 block text-[11px]">{f.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAspect('story')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    aspect === 'story'
                      ? 'bg-[#29262D] text-[#FFF9F0] dark:bg-[#C7A66A] dark:text-[#17151B]'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  IG Story (9:16)
                </button>
                <button
                  onClick={() => setAspect('poster')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    aspect === 'poster'
                      ? 'bg-[#29262D] text-[#FFF9F0] dark:bg-[#C7A66A] dark:text-[#17151B]'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  Portrait (4:5)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAlign('center')}
                  aria-label="Center align"
                  className={`rounded-full border p-2 ${
                    align === 'center'
                      ? 'border-[#C7A66A] text-[#C7A66A]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  <AlignCenter className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setAlign('left')}
                  aria-label="Left align"
                  className={`rounded-full border p-2 ${
                    align === 'left'
                      ? 'border-[#C7A66A] text-[#C7A66A]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  <AlignLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setShowGoldFrame((v) => !v)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                    showGoldFrame
                      ? 'border-[#C7A66A] bg-[#C7A66A]/15 text-[#C7A66A]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  Gold Frame
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Live Poster Preview + Export Column */}
        <div className="flex flex-col items-center space-y-5 xl:col-span-6">
          <motion.div
            layout
            className="surface-editorial w-full max-w-[380px] rounded-[2rem] p-4 sm:p-5"
          >
            <div
              ref={canvasRef}
              className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[1.5rem] p-7 sm:p-8 ${
                aspect === 'story' ? 'aspect-[9/16]' : 'aspect-[4/5]'
              }`}
              style={{
                background: backdrop.gradient,
              }}
            >
              {backdrop.image && (
                <img
                  src={backdrop.image}
                  alt={backdrop.name}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              )}

              {/* Subtle readability scrim */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: backdrop.isDark
                    ? 'radial-gradient(circle at center, rgba(23,21,27,0.52) 0%, rgba(23,21,27,0.34) 100%)'
                    : 'radial-gradient(circle at center, rgba(255,249,240,0.68) 0%, rgba(248,241,230,0.28) 100%)',
                }}
              />

              {/* Optional Editorial Gold Inner Frame */}
              {showGoldFrame && (
                <div
                  className="pointer-events-none absolute inset-4 rounded-[1.1rem] border"
                  style={{ borderColor: `${backdrop.accentColor}66` }}
                />
              )}

              {/* Top Brand Eyebrow */}
              <div
                className={`relative z-10 flex items-center gap-2 ${
                  align === 'center' ? 'justify-center' : 'justify-start'
                }`}
              >
                <Sparkles
                  className="h-3.5 w-3.5"
                  style={{ color: backdrop.accentColor }}
                />
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.26em]"
                  style={{ color: backdrop.accentColor }}
                >
                  {selectedQuote.category}
                </span>
              </div>

              {/* Quote Centerpiece */}
              <div
                className={`relative z-10 my-auto py-4 ${
                  align === 'center' ? 'text-center' : 'text-left'
                }`}
              >
                <blockquote
                  className={`${fontConfig.className} text-2xl leading-[1.35] sm:text-[1.7rem]`}
                  style={{ color: backdrop.textColor }}
                >
                  “{selectedQuote.text}”
                </blockquote>

                <div
                  className={`mt-5 h-px w-12 ${
                    align === 'center' ? 'mx-auto' : ''
                  }`}
                  style={{ backgroundColor: `${backdrop.accentColor}88` }}
                />

                <p
                  className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em]"
                  style={{ color: backdrop.mutedColor }}
                >
                  — {selectedQuote.author}
                </p>
              </div>

              {/* Bottom VELORA Sign-off */}
              <div
                className={`relative z-10 flex items-center gap-2 ${
                  align === 'center' ? 'justify-center' : 'justify-between'
                }`}
              >
                <span
                  className="font-display text-xs tracking-[0.24em]"
                  style={{ color: backdrop.mutedColor }}
                >
                  VELORA
                </span>
                <span
                  className="text-[10px] italic"
                  style={{ color: backdrop.accentColor }}
                >
                  Find your own light.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Export & Share Actions */}
          <div className="flex w-full max-w-[380px] gap-3">
            <button
              onClick={handleDownloadPng}
              disabled={exporting}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C7A66A] to-[#B69052] px-5 py-3 text-xs font-semibold text-[#FFF9F0] shadow-md transition hover:shadow-lg disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>{exporting ? 'Preparing...' : 'Download PNG'}</span>
            </button>

            <button
              onClick={handleSharePoster}
              disabled={exporting}
              className="flex items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#C7A66A]"
            >
              <Share2 className="h-4 w-4 text-[#C7A66A]" />
              <span>Share</span>
            </button>
          </div>

          <p className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <Palette className="h-3.5 w-3.5 text-[#C7A66A]" />
            <span>High-resolution PNG rendered directly in your browser</span>
          </p>
        </div>
      </div>
    </div>
  );
};
