import { Quote } from '../types/velora';

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

export function pickRandomQuote(
  pool: Quote[],
  excludeIds: string[] = []
): Quote {
  if (pool.length === 0) {
    throw new Error('Quote pool cannot be empty');
  }
  if (pool.length === 1) {
    return pool[0];
  }

  // Strictly avoid immediate repetition (first item in excludeIds)
  const immediateId = excludeIds[0];
  const strictFiltered = pool.filter((q) => !excludeIds.includes(q.id));
  const candidates =
    strictFiltered.length > 0
      ? strictFiltered
      : pool.filter((q) => q.id !== immediateId);

  const finalPool = candidates.length > 0 ? candidates : pool;
  const idx = Math.floor(Math.random() * finalPool.length);
  return finalPool[idx];
}

export function formatQuoteText(quote: Quote): string {
  return `“${quote.text}” — ${quote.author}`;
}

export async function copyQuoteToClipboard(quote: Quote): Promise<boolean> {
  const text = `${formatQuoteText(quote)}\n\nShared via VELORA`;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export async function shareQuoteNative(quote: Quote): Promise<'shared' | 'copied' | 'cancelled'> {
  const text = `${formatQuoteText(quote)} — Find your own light on VELORA`;
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'VELORA — Daily Inspiration',
        text,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }
  const copied = await copyQuoteToClipboard(quote);
  return copied ? 'copied' : 'cancelled';
}
