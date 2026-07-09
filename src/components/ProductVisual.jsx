import { motion } from 'framer-motion';
import { getProductVisualPalette } from '../data/headphonePalettes';

export default function ProductVisual({ variantId, className = '', size = 'large' }) {
  const palette = getProductVisualPalette(variantId);
  const sizeClass =
    size === 'small'
      ? 'max-w-[140px]'
      : size === 'medium'
        ? 'max-w-[220px]'
        : size === 'fill'
          ? 'max-w-[85%]'
          : 'max-w-md';

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 55% 45% at 50% 42%, ${palette.glow} 0%, transparent 72%)`,
        }}
      />

      <div
        className="pointer-events-none absolute bottom-[6%] left-1/2 h-6 w-[50%] -translate-x-1/2 rounded-[100%] blur-2xl"
        style={{ background: palette.accent, opacity: 0.2 }}
      />

      <motion.svg
        key={variantId}
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative z-10 w-full ${sizeClass}`}
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <linearGradient id={`band-${variantId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.bodyDark} />
            <stop offset="50%" stopColor={palette.bodyLight} />
            <stop offset="100%" stopColor={palette.bodyDark} />
          </linearGradient>
          <linearGradient id={`cup-${variantId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.bodyLight} />
            <stop offset="100%" stopColor={palette.bodyDark} />
          </linearGradient>
        </defs>

        {/* Headband outer */}
        <path
          d="M72 188 C72 82, 128 42, 200 42 C272 42, 328 82, 328 188"
          stroke={`url(#band-${variantId})`}
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
        {/* Headband inner */}
        <path
          d="M82 188 C82 92, 134 54, 200 54 C266 54, 318 92, 318 188"
          stroke={palette.body}
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Headband shine */}
        <path
          d="M100 100 C130 70, 170 58, 200 58 C230 58, 270 70, 300 100"
          stroke={palette.shine}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* Arms */}
        <path d="M72 188 L58 218" stroke={palette.bodyLight} strokeWidth="9" strokeLinecap="round" />
        <path d="M58 218 L58 242" stroke={palette.body} strokeWidth="7" strokeLinecap="round" />
        <path d="M328 188 L342 218" stroke={palette.bodyLight} strokeWidth="9" strokeLinecap="round" />
        <path d="M342 218 L342 242" stroke={palette.body} strokeWidth="7" strokeLinecap="round" />

        {/* Left cup housing */}
        <ellipse cx="58" cy="268" rx="54" ry="60" fill={`url(#cup-${variantId})`} />
        <ellipse cx="58" cy="268" rx="46" ry="52" fill={palette.body} />
        <ellipse cx="58" cy="268" rx="38" ry="44" fill={palette.cushion} />
        <ellipse cx="58" cy="268" rx="30" ry="36" fill={palette.bodyDark} opacity="0.6" />
        <ellipse cx="48" cy="254" rx="14" ry="20" fill="white" opacity="0.05" />
        <ellipse cx="58" cy="268" rx="54" ry="60" stroke={palette.accent} strokeWidth="1" fill="none" opacity="0.55" />

        {/* Right cup housing */}
        <ellipse cx="342" cy="268" rx="54" ry="60" fill={`url(#cup-${variantId})`} />
        <ellipse cx="342" cy="268" rx="46" ry="52" fill={palette.body} />
        <ellipse cx="342" cy="268" rx="38" ry="44" fill={palette.cushion} />
        <ellipse cx="342" cy="268" rx="30" ry="36" fill={palette.bodyDark} opacity="0.6" />
        <ellipse cx="332" cy="254" rx="14" ry="20" fill="white" opacity="0.05" />
        <ellipse cx="342" cy="268" rx="54" ry="60" stroke={palette.accent} strokeWidth="1" fill="none" opacity="0.55" />

        {/* Hinge details */}
        <circle cx="58" cy="242" r="4" fill={palette.bodyDark} />
        <circle cx="342" cy="242" r="4" fill={palette.bodyDark} />

        {/* Brand */}
        <text
          x="200"
          y="165"
          textAnchor="middle"
          fill={palette.accent}
          opacity="0.2"
          fontSize="10"
          fontFamily="system-ui, sans-serif"
          fontWeight="700"
          letterSpacing="0.4em"
        >
          VONA
        </text>

        {/* Status LEDs */}
        <circle cx="188" cy="300" r="2" fill={palette.accent} opacity="0.7" />
        <circle cx="200" cy="300" r="2" fill={palette.accent} opacity="0.45" />
        <circle cx="212" cy="300" r="2" fill={palette.accent} opacity="0.7" />
      </motion.svg>
    </div>
  );
}

export function ProductThumbnail({ variantId, className = '' }) {
  return (
    <div className={`flex items-center justify-center overflow-hidden bg-zinc-950 ${className}`}>
      <ProductVisual variantId={variantId} size="small" />
    </div>
  );
}
