import { motion } from 'framer-motion';

export default function VariantSelector({ variants, activeVariant, onSelect }) {
  return (
    <div className="flex flex-col gap-2.5 sm:gap-4">
      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 sm:text-[11px] sm:tracking-[0.22em]">
        Kolor — <span className="text-zinc-300">{activeVariant.name}</span>
      </span>
      <div className="flex items-center gap-3 sm:gap-5">
        {variants.map((variant) => {
          const isActive = variant.id === activeVariant.id;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelect(variant)}
              aria-label={`Wybierz wariant ${variant.name}`}
              aria-pressed={isActive}
              className="group relative flex flex-col items-center gap-1.5 sm:gap-2.5"
            >
              <span
                className={`relative block h-8 w-8 rounded-full transition-all duration-300 sm:h-11 sm:w-11 ${variant.swatchClass} ${
                  isActive
                    ? `ring-2 ring-offset-2 ring-offset-zinc-950 sm:ring-offset-4 ${variant.ringClass}`
                    : 'opacity-50 hover:opacity-90'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="variant-active"
                    className={`absolute inset-0 rounded-full ring-2 ${variant.ringClass}`}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </span>
              <span
                className={`text-[8px] uppercase tracking-wider sm:text-[9px] ${
                  isActive ? 'text-zinc-300' : 'text-zinc-600 group-hover:text-zinc-500'
                }`}
              >
                {variant.name.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
