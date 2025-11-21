import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Props = {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
};

const DocModal = ({ open, title, onClose, children }: Props) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100000] flex items-start sm:items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-4xl max-h-[85vh] overflow-auto rounded-2xl bg-[#0B1120] border border-white/6 p-6"
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Document'}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#FFF5E0]">{title}</h3>
              <button
                onClick={onClose}
                aria-label="Close document"
                className="px-3 py-1 rounded-md bg-white/5 text-[#FFF5E0] hover:bg-white/8"
              >
                Close
              </button>
            </div>

            <div className="prose prose-invert max-w-none text-sm">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DocModal;
