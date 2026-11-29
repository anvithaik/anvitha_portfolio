import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../data/motionConfig';

export default function PlaceholderModal({ modalInfo, onClose }) {
  return (
    <AnimatePresence>
      {modalInfo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="max-w-md w-full rounded-2xl border border-white/10 bg-[#0d0d12] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center text-[#e2c07d]">
                  <Info className="w-4 h-4" />
                </span>
                <h3 className="font-display font-bold text-lg text-white">
                  {modalInfo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed">
              {modalInfo.message}
            </p>

            <div className="flex justify-end pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#08080a] text-xs font-mono font-semibold uppercase tracking-wider cursor-pointer transition-colors"
              >
                Got it
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
