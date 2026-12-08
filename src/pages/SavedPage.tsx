import React from 'react';
import { Bookmark } from 'lucide-react';
import { QuoteVaultView } from '../components/QuoteVaultView';
import { useVelora } from '../context/VeloraContext';

export const SavedPage: React.FC = () => {
  const { state } = useVelora();

  return (
    <QuoteVaultView
      eyebrow="Personal Archive"
      title="Saved Quotes"
      subtitle="Bookmarks kept for quiet mornings, reflection, and creative studio designs."
      quoteIds={state.savedIds}
      emptyTitle="Your saved shelf is waiting"
      emptyDescription="Bookmark quotes you want to revisit later or transform into studio posters."
      icon={<Bookmark className="h-6 w-6" />}
    />
  );
};
