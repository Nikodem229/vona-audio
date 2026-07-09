import { motion } from 'framer-motion';
import { HERO_STATS, PRODUCT } from '../data/product';
import { useCart } from '../context/CartContext';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { createCartItem } from '../utils/cart';
import VariantSelector from './VariantSelector';
import ProductFrame from './ProductFrame';

export default function Hero({ variants, activeVariant, onVariantChange }) {
  const { addItem } = useCart();
  const isDesktop = useIsDesktop();

  const handleAddToCart = () => {
    addItem(createCartItem(activeVariant));
  };

  return (
    <section
      id="product"
      className="relative min-h-dvh pt-[calc(5rem+env(safe-area-inset-top,0px))] lg:h-dvh lg:overflow-hidden lg:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-4 sm:px-8 sm:py-8 lg:flex lg:h-[calc(100dvh-5rem)] lg:items-center lg:px-14 lg:py-10 lg:pb-10">
        <div className="flex w-full flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 xl:gap-24">
          {/* Product — full width, centered on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm lg:max-w-none lg:justify-self-end"
          >
            <motion.div
              className="aspect-square w-full lg:max-w-[min(100%,calc(100dvh-12rem))]"
              animate={isDesktop ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ duration: 7, repeat: isDesktop ? Infinity : 0, ease: 'easeInOut' }}
            >
              <ProductFrame variant={activeVariant} badge={PRODUCT.badge} compact />
            </motion.div>
          </motion.div>

          {/* Content */}
          <div className="flex flex-col gap-6 sm:gap-7 lg:gap-8 lg:pl-2 xl:pl-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {HERO_STATS.map((stat) => (
                <span
                  key={stat.label}
                  className="border border-zinc-800 bg-zinc-900/50 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:px-4 sm:py-2"
                >
                  {stat.label}{' '}
                  <span className="text-zinc-200">{stat.value}</span>
                </span>
              ))}
            </motion.div>

            <div className="space-y-3 text-center lg:text-left">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                className="text-[11px] font-medium uppercase tracking-[0.3em] text-zinc-500"
              >
                Bezprzewodowe flagowe
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.02em] text-zinc-100 sm:text-6xl lg:text-[4.25rem] xl:text-7xl"
              >
                {PRODUCT.name}
              </motion.h1>

              <motion.p
                key={`variant-name-${activeVariant.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`text-lg font-medium ${activeVariant.accentClass}`}
              >
                {activeVariant.name}
              </motion.p>

              <motion.p
                key={`desc-${activeVariant.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.04 }}
                className="mx-auto max-w-md text-base leading-relaxed text-zinc-400 lg:mx-0"
              >
                {activeVariant.tagline}
              </motion.p>
            </div>

            <div className="flex justify-center lg:justify-start">
              <VariantSelector
                variants={variants}
                activeVariant={activeVariant}
                onSelect={onVariantChange}
              />
            </div>

            <div className="hidden flex-col gap-5 border-t border-zinc-800 pt-6 lg:flex lg:flex-row lg:items-end lg:justify-between lg:pt-8">
              <div className="text-left">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                  Cena
                </span>
                <p className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-100 lg:text-4xl">
                  {PRODUCT.price.toLocaleString('pl-PL')}
                  <span className="ml-2 text-lg font-normal text-zinc-500">{PRODUCT.currency}</span>
                </p>
                <p className="mt-1.5 text-xs text-zinc-600">lub 4 × 299,75 zł — 0% RRSO</p>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="group relative overflow-hidden border border-zinc-100 bg-zinc-100 px-10 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-950 transition-all duration-300"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-zinc-100">
                  Dodaj do koszyka →
                </span>
                <span className="absolute inset-0 translate-y-full bg-zinc-950 transition-transform duration-300 group-hover:translate-y-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
