import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductVisual from './ProductVisual';

export default function ProductFrame({ variant, badge, compact = false }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const showAmbientPhoto = variant.image && !photoFailed;

  return (
    <div className="relative h-full w-full">
      {/* Offset frame — desktop only to avoid mobile clip */}
      <div
        className="absolute -inset-2 hidden border border-zinc-800/30 sm:-inset-3 sm:block lg:-inset-5"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 opacity-60 transition-opacity duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${variant.glowColor} 0%, transparent 65%)`,
        }}
      />

      <div className="relative flex h-full w-full items-center justify-center overflow-hidden border border-zinc-800/80 bg-gradient-to-br from-zinc-900/80 to-zinc-950 p-4 sm:p-8 lg:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={variant.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="relative flex h-full w-full items-center justify-center"
          >
            {showAmbientPhoto && (
              <img
                src={variant.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-[0.12] blur-3xl"
                style={{ filter: variant.imageFilter ?? 'none' }}
                onError={() => setPhotoFailed(true)}
              />
            )}
            <ProductVisual
              variantId={variant.id}
              className="h-full w-full"
              size={compact ? 'fill' : 'large'}
            />
          </motion.div>
        </AnimatePresence>

        {badge && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-3 left-3 border border-zinc-700/60 bg-zinc-950/80 px-2.5 py-1.5 text-[8px] font-medium uppercase tracking-[0.2em] text-zinc-400 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:px-3.5 sm:py-2 sm:text-[9px]"
          >
            {badge}
          </motion.span>
        )}
      </div>
    </div>
  );
}
