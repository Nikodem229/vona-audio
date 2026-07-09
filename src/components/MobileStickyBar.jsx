import { motion } from 'framer-motion';
import { PRODUCT } from '../data/product';

export default function MobileStickyBar({ activeVariant, onAddToCart }) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 32, delay: 0.3 }}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-800 bg-zinc-950/90 px-5 py-3.5 backdrop-blur-xl pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] lg:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
        <div className="min-w-0">
          <p className={`truncate text-[10px] font-medium uppercase tracking-wider ${activeVariant.accentClass}`}>
            {activeVariant.name}
          </p>
          <p className="font-display text-2xl font-bold tracking-tight text-zinc-100">
            {PRODUCT.price.toLocaleString('pl-PL')}
            <span className="ml-1 text-sm font-normal text-zinc-500">{PRODUCT.currency}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onAddToCart}
          className="group relative shrink-0 overflow-hidden border border-zinc-100 bg-zinc-100 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-950 transition-all duration-300"
        >
          <span className="relative z-10 whitespace-nowrap transition-colors duration-300 group-hover:text-zinc-100">
            Dodaj do koszyka
          </span>
          <span className="absolute inset-0 translate-y-full bg-zinc-950 transition-transform duration-300 group-hover:translate-y-0" />
        </button>
      </div>
    </motion.div>
  );
}
