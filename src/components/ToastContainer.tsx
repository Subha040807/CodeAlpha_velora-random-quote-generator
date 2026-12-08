import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useVelora } from '../context/VeloraContext';

export const ToastContainer: React.FC = () => {
  const { toasts } = useVelora();

  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-50 flex flex-col gap-2 md:bottom-6 md:right-6">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="surface-glass flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] shadow-lg"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-[#C7A66A]" />
            <span>{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
