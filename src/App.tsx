import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CollectionModal } from './components/CollectionModal';
import { SidebarLayout } from './components/SidebarLayout';
import { ToastContainer } from './components/ToastContainer';
import { useVelora, VeloraProvider } from './context/VeloraContext';
import { CollectionsPage } from './pages/CollectionsPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { HomePage } from './pages/HomePage';
import { JourneyPage } from './pages/JourneyPage';
import { LikedPage } from './pages/LikedPage';
import { MoodSpacePage } from './pages/MoodSpacePage';
import { QuoteStudioPage } from './pages/QuoteStudioPage';
import { SavedPage } from './pages/SavedPage';
import { SearchPage } from './pages/SearchPage';
import { SettingsPage } from './pages/SettingsPage';

const PageRouter: React.FC = () => {
  const { activePage } = useVelora();

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'search':
        return <SearchPage />;
      case 'discover':
        return <DiscoverPage />;
      case 'mood':
        return <MoodSpacePage />;
      case 'liked':
        return <LikedPage />;
      case 'saved':
        return <SavedPage />;
      case 'collections':
        return <CollectionsPage />;
      case 'journey':
        return <JourneyPage />;
      case 'studio':
        return <QuoteStudioPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <SidebarLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={activePage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      <CollectionModal />
      <ToastContainer />
    </SidebarLayout>
  );
};

export function App() {
  return (
    <VeloraProvider>
      <PageRouter />
    </VeloraProvider>
  );
}

export default App;
