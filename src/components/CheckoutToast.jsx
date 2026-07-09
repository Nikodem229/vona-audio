import { AnimatePresence, motion } from 'framer-motion';

export default function CheckoutToast({ show, onClose }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-8 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-4 border border-zinc-800 bg-zinc-900/95 px-6 py-4 shadow-2xl backdrop-blur-xl"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
            ✓
          </span>
          <div>
            <p className="text-sm font-medium text-zinc-100">Zamówienie przyjęte</p>
            <p className="text-xs text-zinc-500">Demo checkout — dziękujemy za test!</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-2 text-zinc-500 transition-colors hover:text-zinc-300"
            aria-label="Zamknij"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
