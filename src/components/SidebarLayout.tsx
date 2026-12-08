import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Compass,
  Flame,
  FolderHeart,
  Heart,
  Home,
  Menu,
  Moon,
  Palette,
  Search,
  Settings,
  Sparkles,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react';
import { useVelora } from '../context/VeloraContext';
import { PageId } from '../types/velora';
import { FloatingPetals } from './FloatingPetals';
import { VeloraLogo } from './VeloraLogo';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeKey?: 'liked' | 'saved' | 'collections';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'mood', label: 'Mood Space', icon: Sparkles },
  { id: 'liked', label: 'Liked', icon: Heart, badgeKey: 'liked' },
  { id: 'saved', label: 'Saved', icon: Bookmark, badgeKey: 'saved' },
  { id: 'collections', label: 'Collections', icon: FolderHeart, badgeKey: 'collections' },
  { id: 'journey', label: 'Journey', icon: TrendingUp },
  { id: 'studio', label: 'Quote Studio', icon: Palette },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const MOBILE_PRIMARY: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'mood', label: 'Moods', icon: Sparkles },
];

export const SidebarLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { state, activePage, setActivePage, toggleTheme } = useVelora();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getBadgeCount = (key?: NavItem['badgeKey']) => {
    if (!key) return 0;
    if (key === 'liked') return state.likedIds.length;
    if (key === 'saved') return state.savedIds.length;
    if (key === 'collections') return state.collections.length;
    return 0;
  };

  const handleSelectPage = (id: PageId) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="velora-ambient-bg relative min-h-screen w-full overflow-x-hidden">
      {/* Subtle global falling petals & leaves behind content */}
      <FloatingPetals variant="global" />

      {/* Desktop Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] backdrop-blur-xl lg:flex xl:w-72">
        <div className="px-6 pt-7 pb-5">
          <button
            onClick={() => handleSelectPage('home')}
            className="w-full text-left focus:outline-none"
          >
            <VeloraLogo />
          </button>
        </div>

        <nav
          className="flex-1 space-y-1 overflow-y-auto px-3.5 py-2"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            const count = getBadgeCount(item.badgeKey);

            return (
              <button
                key={item.id}
                onClick={() => handleSelectPage(item.id)}
                className={`group relative flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="velora-sidebar-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-2xl border border-[#C7A66A]/40 bg-gradient-to-r from-[#F1D7C5]/60 via-[#FFF9F0]/85 to-[#C9BBD8]/30 shadow-sm dark:border-[#D5B477]/45 dark:from-[#D5B477]/22 dark:via-[#3A3240]/95 dark:to-[#C9BBD8]/18"
                  />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <Icon
                    className={`h-[18px] w-[18px] transition-colors ${
                      isActive
                        ? 'text-[var(--accent-gold)]'
                        : 'text-[var(--text-muted)] group-hover:text-[var(--accent-gold)]'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>

                {count > 0 && (
                  <span className="relative z-10 rounded-full bg-[var(--bg-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[var(--border-subtle)] p-4">
          <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3.5 py-2.5">
            <button
              onClick={() => handleSelectPage('journey')}
              className="flex items-center gap-2 text-left transition hover:opacity-80"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C7A66A]/20 text-[#C7A66A]">
                <Flame className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {state.journey.streak} Day Streak
                </p>
                <p className="text-[10px] text-[var(--text-muted)]">
                  {state.journey.totalVisits} visits
                </p>
              </div>
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={
                state.theme === 'light'
                  ? 'Switch to Dark Theme'
                  : 'Switch to Light Theme'
              }
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[#C7A66A]"
            >
              {state.theme === 'light' ? (
                <Moon className="h-4 w-4 text-[#C7A66A]" />
              ) : (
                <Sun className="h-4 w-4 text-[#C7A66A]" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile & Tablet Compact Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-sidebar)] px-4 py-3 backdrop-blur-xl lg:hidden">
        <button
          onClick={() => handleSelectPage('home')}
          className="focus:outline-none"
        >
          <VeloraLogo showTagline={false} />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSelectPage('journey')}
            className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
          >
            <Flame className="h-3.5 w-3.5 text-[#C7A66A]" />
            <span>{state.journey.streak}d</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[#C7A66A]"
          >
            {state.theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile Full Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-72 max-w-[85vw] flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
                <VeloraLogo />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-muted)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  const count = getBadgeCount(item.badgeKey);

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectPage(item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#C7A66A]/18 text-[var(--text-primary)] border border-[#C7A66A]/35'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`h-[18px] w-[18px] ${
                            isActive ? 'text-[#C7A66A]' : 'text-[var(--text-muted)]'
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      {count > 0 && (
                        <span className="rounded-full bg-[var(--bg-muted)] px-2 py-0.5 text-xs text-[var(--text-muted)]">
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="relative z-10 min-h-screen pb-24 lg:pl-64 lg:pb-12 xl:pl-72">
        <div className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-sidebar)] px-2 py-1.5 backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 items-center">
          {MOBILE_PRIMARY.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelectPage(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition ${
                  isActive ? 'text-[#C7A66A]' : 'text-[var(--text-muted)]'
                }`}
              >
                <Icon className="h-[19px] w-[19px]" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition ${
              !MOBILE_PRIMARY.some((m) => m.id === activePage)
                ? 'text-[#C7A66A]'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Menu className="h-[19px] w-[19px]" />
            <span>More</span>
          </button>
        </div>
      </nav>
    </div>
  );
};
