import React from 'react';
import { Heart } from 'lucide-react';
import { QuoteVaultView } from '../components/QuoteVaultView';
import { useVelora } from '../context/VeloraContext';

export const LikedPage: React.FC = () => {
  const { state } = useVelora();

  return (
    <QuoteVaultView
      eyebrow="Heartfelt Treasury"
      title="Liked Quotes"
      subtitle="Words that moved you, gathered in one luminous place."
      quoteIds={state.likedIds}
      emptyTitle="No liked quotes yet"
      emptyDescription="Tap the heart on any quote across VELORA to keep your favourite reflections close."
      icon={<Heart className="h-6 w-6" />}
    />
  );
};
