import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { QUOTES } from '../data/quotes';
import {
  Category,
  Collection,
  Mood,
  PageId,
  Quote,
  ThemeMode,
  VeloraState,
} from '../types/velora';
import {
  copyQuoteToClipboard,
  getLocalDateKey,
  getYesterdayDateKey,
  pickRandomQuote,
  shareQuoteNative,
} from '../utils/quoteActions';

const STORAGE_KEY = 'velora_state_v1';
const SESSION_VISIT_KEY = 'velora_session_visit_v1';

function createInitialState(): VeloraState {
  const today = getLocalDateKey();
  const initialDaily = QUOTES[0];
  const nowIso = new Date().toISOString();

  return {
    theme: 'light',
    likedIds: [],
    savedIds: [],
    collections: [
      {
        id: 'col-morning-light',
        name: 'Morning Light',
        description: 'Gentle words to greet the quiet dawn.',
        quoteIds: ['q-005', 'q-018', 'q-044'],
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        id: 'col-quiet-courage',
        name: 'Quiet Courage',
        description: 'Anchors for uncertain horizons.',
        quoteIds: ['q-049', 'q-079', 'q-097'],
        createdAt: nowIso,
        updatedAt: nowIso,
      },
    ],
    history: [{ quoteId: initialDaily.id, viewedAt: nowIso }],
    dailyQuoteId: initialDaily.id,
    dailyQuoteDate: today,
    journey: {
      streak: 1,
      lastVisitDate: today,
      totalVisits: 1,
      activeDays: [today],
      reflections: [],
      intentions: [
        {
          id: 'int-welcome',
          date: today,
          text: 'Pause for three calm breaths before beginning today.',
          completed: false,
        },
      ],
    },
  };
}

function loadState(): VeloraState {
  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      sessionStorage.setItem(SESSION_VISIT_KEY, '1');
      return createInitialState();
    }

    const parsed = JSON.parse(raw) as Partial<VeloraState>;
    const fallback = createInitialState();

    const journey = parsed.journey ?? fallback.journey;
    const lastVisit = journey.lastVisitDate || today;

    let streak = journey.streak ?? 1;
    let totalVisits = journey.totalVisits ?? 1;
    const activeDaysSet = new Set(journey.activeDays ?? [today]);

    const alreadyCountedThisSession = sessionStorage.getItem(SESSION_VISIT_KEY) === '1';

    if (!alreadyCountedThisSession) {
      totalVisits += 1;
      sessionStorage.setItem(SESSION_VISIT_KEY, '1');
    }

    if (lastVisit !== today) {
      if (lastVisit === yesterday) {
        streak = Math.max(1, streak) + 1;
      } else {
        streak = 1;
      }
    } else {
      streak = Math.max(1, streak);
    }

    activeDaysSet.add(today);

    // Rotate daily quote if date changed
    let dailyQuoteId = parsed.dailyQuoteId || fallback.dailyQuoteId;
    let dailyQuoteDate = parsed.dailyQuoteDate || today;
    if (dailyQuoteDate !== today || !QUOTES.some((q) => q.id === dailyQuoteId)) {
      const picked = pickRandomQuote(QUOTES, [dailyQuoteId]);
      dailyQuoteId = picked.id;
      dailyQuoteDate = today;
    }

    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      likedIds: Array.isArray(parsed.likedIds) ? parsed.likedIds : [],
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      collections: Array.isArray(parsed.collections)
        ? parsed.collections
        : fallback.collections,
      history: Array.isArray(parsed.history) ? parsed.history : fallback.history,
      dailyQuoteId,
      dailyQuoteDate,
      journey: {
        streak,
        lastVisitDate: today,
        totalVisits,
        activeDays: Array.from(activeDaysSet).sort(),
        reflections: Array.isArray(journey.reflections) ? journey.reflections : [],
        intentions: Array.isArray(journey.intentions) ? journey.intentions : [],
      },
    };
  } catch {
    return createInitialState();
  }
}

export interface ToastItem {
  id: string;
  message: string;
}

interface VeloraContextValue {
  state: VeloraState;
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  navigateToSearch: (query?: string) => void;
  navigateToDiscover: (category?: Category | 'All') => void;
  navigateToStudio: (quoteId: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  discoverCategory: Category | 'All';
  setDiscoverCategory: (cat: Category | 'All') => void;
  studioQuoteId: string;
  setStudioQuoteId: (id: string) => void;
  // Daily / Featured Trail
  activeQuote: Quote;
  canGoPrev: boolean;
  canGoNext: boolean;
  goPrevQuote: () => void;
  goNextQuote: () => void;
  discoverAnotherQuote: (pool?: Quote[]) => Quote;
  recordQuoteView: (quoteId: string) => void;
  // Quote actions
  isLiked: (id: string) => boolean;
  isSaved: (id: string) => boolean;
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
  handleCopyQuote: (quote: Quote) => Promise<void>;
  handleShareQuote: (quote: Quote) => Promise<void>;
  // Collections
  collectionModalQuoteId: string | null;
  openCollectionModal: (quoteId: string) => void;
  closeCollectionModal: () => void;
  createCollection: (name: string, description?: string) => Collection;
  renameCollection: (id: string, name: string, description?: string) => void;
  deleteCollection: (id: string) => void;
  addQuoteToCollection: (collectionId: string, quoteId: string) => void;
  removeQuoteFromCollection: (collectionId: string, quoteId: string) => void;
  // Journey
  addReflection: (content: string, mood?: Mood, quoteId?: string) => void;
  deleteReflection: (id: string) => void;
  addIntention: (text: string) => void;
  toggleIntention: (id: string) => void;
  deleteIntention: (id: string) => void;
  // Settings
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  clearHistory: () => void;
  clearFavourites: () => void;
  resetStreak: () => void;
  // Toast
  toasts: ToastItem[];
  showToast: (message: string) => void;
}

const VeloraContext = createContext<VeloraContextValue | undefined>(undefined);

export const VeloraProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<VeloraState>(() => loadState());
  const [activePage, setActivePage] = useState<PageId>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [discoverCategory, setDiscoverCategory] = useState<Category | 'All'>('All');
  const [studioQuoteId, setStudioQuoteId] = useState<string>(state.dailyQuoteId);
  const [collectionModalQuoteId, setCollectionModalQuoteId] = useState<string | null>(
    null
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Quote trail for Previous / Next navigation
  const [quoteTrail, setQuoteTrail] = useState<string[]>([state.dailyQuoteId]);
  const [trailIndex, setTrailIndex] = useState<number>(0);

  // Sync theme attribute on documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const showToast = useCallback((message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const recordQuoteView = useCallback((quoteId: string) => {
    const today = getLocalDateKey();
    setState((prev) => {
      const last = prev.history[0];
      if (last && last.quoteId === quoteId) return prev;
      const nextDays = prev.journey.activeDays.includes(today)
        ? prev.journey.activeDays
        : [...prev.journey.activeDays, today];
      return {
        ...prev,
        history: [
          { quoteId, viewedAt: new Date().toISOString() },
          ...prev.history.slice(0, 99),
        ],
        journey: {
          ...prev.journey,
          activeDays: nextDays,
        },
      };
    });
  }, []);

  const activeQuote = useMemo(() => {
    const id = quoteTrail[trailIndex] || state.dailyQuoteId;
    return QUOTES.find((q) => q.id === id) ?? QUOTES[0];
  }, [quoteTrail, trailIndex, state.dailyQuoteId]);

  const discoverAnotherQuote = useCallback(
    (pool: Quote[] = QUOTES): Quote => {
      const recent = quoteTrail.slice(Math.max(0, trailIndex - 4), trailIndex + 1).reverse();
      const next = pickRandomQuote(pool, recent);
      setQuoteTrail((prev) => [...prev.slice(0, trailIndex + 1), next.id]);
      setTrailIndex((prev) => prev + 1);
      recordQuoteView(next.id);
      return next;
    },
    [quoteTrail, trailIndex, recordQuoteView]
  );

  const canGoPrev = trailIndex > 0;
  const canGoNext = trailIndex < quoteTrail.length - 1;

  const goPrevQuote = useCallback(() => {
    setTrailIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const goNextQuote = useCallback(() => {
    if (trailIndex < quoteTrail.length - 1) {
      setTrailIndex((prev) => prev + 1);
    } else {
      discoverAnotherQuote(QUOTES);
    }
  }, [trailIndex, quoteTrail.length, discoverAnotherQuote]);

  const navigateToSearch = useCallback((query = '') => {
    setSearchQuery(query);
    setActivePage('search');
  }, []);

  const navigateToDiscover = useCallback((category: Category | 'All' = 'All') => {
    setDiscoverCategory(category);
    setActivePage('discover');
  }, []);

  const navigateToStudio = useCallback((quoteId: string) => {
    setStudioQuoteId(quoteId);
    setActivePage('studio');
  }, []);

  const isLiked = useCallback(
    (id: string) => state.likedIds.includes(id),
    [state.likedIds]
  );

  const isSaved = useCallback(
    (id: string) => state.savedIds.includes(id),
    [state.savedIds]
  );

  const toggleLike = useCallback(
    (id: string) => {
      setState((prev) => {
        const exists = prev.likedIds.includes(id);
        const likedIds = exists
          ? prev.likedIds.filter((x) => x !== id)
          : [id, ...prev.likedIds];
        return { ...prev, likedIds };
      });
    },
    []
  );

  const toggleSave = useCallback(
    (id: string) => {
      setState((prev) => {
        const exists = prev.savedIds.includes(id);
        const savedIds = exists
          ? prev.savedIds.filter((x) => x !== id)
          : [id, ...prev.savedIds];
        showToast(exists ? 'Removed from Saved' : 'Saved to your sanctuary');
        return { ...prev, savedIds };
      });
    },
    [showToast]
  );

  const handleCopyQuote = useCallback(
    async (quote: Quote) => {
      const ok = await copyQuoteToClipboard(quote);
      showToast(ok ? 'Quote copied to clipboard' : 'Could not copy quote');
    },
    [showToast]
  );

  const handleShareQuote = useCallback(
    async (quote: Quote) => {
      const result = await shareQuoteNative(quote);
      if (result === 'shared') {
        showToast('Quote shared');
      } else if (result === 'copied') {
        showToast('Quote copied for sharing');
      }
    },
    [showToast]
  );

  const openCollectionModal = useCallback((quoteId: string) => {
    setCollectionModalQuoteId(quoteId);
  }, []);

  const closeCollectionModal = useCallback(() => {
    setCollectionModalQuoteId(null);
  }, []);

  const createCollection = useCallback(
    (name: string, description = ''): Collection => {
      const now = new Date().toISOString();
      const newCol: Collection = {
        id: `col-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: name.trim(),
        description: description.trim(),
        quoteIds: [],
        createdAt: now,
        updatedAt: now,
      };
      setState((prev) => ({
        ...prev,
        collections: [newCol, ...prev.collections],
      }));
      showToast(`Collection “${newCol.name}” created`);
      return newCol;
    },
    [showToast]
  );

  const renameCollection = useCallback(
    (id: string, name: string, description?: string) => {
      setState((prev) => ({
        ...prev,
        collections: prev.collections.map((c) =>
          c.id === id
            ? {
                ...c,
                name: name.trim() || c.name,
                description:
                  description !== undefined ? description.trim() : c.description,
                updatedAt: new Date().toISOString(),
              }
            : c
        ),
      }));
      showToast('Collection updated');
    },
    [showToast]
  );

  const deleteCollection = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        collections: prev.collections.filter((c) => c.id !== id),
      }));
      showToast('Collection deleted');
    },
    [showToast]
  );

  const addQuoteToCollection = useCallback(
    (collectionId: string, quoteId: string) => {
      setState((prev) => ({
        ...prev,
        collections: prev.collections.map((c) => {
          if (c.id !== collectionId) return c;
          if (c.quoteIds.includes(quoteId)) return c;
          return {
            ...c,
            quoteIds: [quoteId, ...c.quoteIds],
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
      showToast('Added to collection');
    },
    [showToast]
  );

  const removeQuoteFromCollection = useCallback(
    (collectionId: string, quoteId: string) => {
      setState((prev) => ({
        ...prev,
        collections: prev.collections.map((c) => {
          if (c.id !== collectionId) return c;
          return {
            ...c,
            quoteIds: c.quoteIds.filter((id) => id !== quoteId),
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
      showToast('Removed from collection');
    },
    [showToast]
  );

  const addReflection = useCallback(
    (content: string, mood?: Mood, quoteId?: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      const today = getLocalDateKey();
      setState((prev) => ({
        ...prev,
        journey: {
          ...prev.journey,
          activeDays: prev.journey.activeDays.includes(today)
            ? prev.journey.activeDays
            : [...prev.journey.activeDays, today],
          reflections: [
            {
              id: `ref-${Date.now()}`,
              date: new Date().toISOString(),
              content: trimmed,
              mood,
              quoteId,
            },
            ...prev.journey.reflections,
          ],
        },
      }));
      showToast('Reflection saved to your journey');
    },
    [showToast]
  );

  const deleteReflection = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        journey: {
          ...prev.journey,
          reflections: prev.journey.reflections.filter((r) => r.id !== id),
        },
      }));
      showToast('Reflection removed');
    },
    [showToast]
  );

  const addIntention = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const today = getLocalDateKey();
      setState((prev) => ({
        ...prev,
        journey: {
          ...prev.journey,
          intentions: [
            {
              id: `int-${Date.now()}`,
              date: today,
              text: trimmed,
              completed: false,
            },
            ...prev.journey.intentions,
          ],
        },
      }));
      showToast('Daily intention added');
    },
    [showToast]
  );

  const toggleIntention = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        intentions: prev.journey.intentions.map((item) =>
          item.id === id ? { ...item, completed: !item.completed } : item
        ),
      },
    }));
  }, []);

  const deleteIntention = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        intentions: prev.journey.intentions.filter((item) => item.id !== id),
      },
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const clearHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      history: [],
    }));
    showToast('Quote history cleared');
  }, [showToast]);

  const clearFavourites = useCallback(() => {
    setState((prev) => ({
      ...prev,
      likedIds: [],
    }));
    showToast('Liked quotes cleared');
  }, [showToast]);

  const resetStreak = useCallback(() => {
    const today = getLocalDateKey();
    setState((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        streak: 1,
        lastVisitDate: today,
        activeDays: [today],
      },
    }));
    showToast('Inspiration streak reset');
  }, [showToast]);

  const value: VeloraContextValue = {
    state,
    activePage,
    setActivePage,
    navigateToSearch,
    navigateToDiscover,
    navigateToStudio,
    searchQuery,
    setSearchQuery,
    discoverCategory,
    setDiscoverCategory,
    studioQuoteId,
    setStudioQuoteId,
    activeQuote,
    canGoPrev,
    canGoNext,
    goPrevQuote,
    goNextQuote,
    discoverAnotherQuote,
    recordQuoteView,
    isLiked,
    isSaved,
    toggleLike,
    toggleSave,
    handleCopyQuote,
    handleShareQuote,
    collectionModalQuoteId,
    openCollectionModal,
    closeCollectionModal,
    createCollection,
    renameCollection,
    deleteCollection,
    addQuoteToCollection,
    removeQuoteFromCollection,
    addReflection,
    deleteReflection,
    addIntention,
    toggleIntention,
    deleteIntention,
    setTheme,
    toggleTheme,
    clearHistory,
    clearFavourites,
    resetStreak,
    toasts,
    showToast,
  };

  return (
    <VeloraContext.Provider value={value}>{children}</VeloraContext.Provider>
  );
};

export function useVelora(): VeloraContextValue {
  const ctx = useContext(VeloraContext);
  if (!ctx) {
    throw new Error('useVelora must be used inside VeloraProvider');
  }
  return ctx;
}
