import { motion } from 'framer-motion';
import { getInteractiveHeadphonePalette } from '../../data/headphonePalettes';
import { HEADPHONE_PERSPECTIVE_PX, HEADPHONE_SVG_VIEWBOX } from './constants';
import { useExplodeTransforms } from './useHeadphoneMotion';

export { useHeadphoneScrollTransforms } from './useHeadphoneMotion';

export default function InteractiveHeadphones({
  variantId,
  explode = 0,
  rotation = 0,
  explodeMotion,
  rotationMotion,
  className = '',
}) {
  const palette = getInteractiveHeadphonePalette(variantId);
  const gradientId = `hx-${variantId}`;

  const {
    bandY,
    leftCupX,
    leftCupY,
    rightCupX,
    rightCupY,
    leftArmX,
    leftArmY,
    rightArmX,
    rightArmY,
    leftDriverX,
    leftDriverY,
    rightDriverX,
    rightDriverY,
    ancY,
    sceneScale,
    driverOpacity,
    ancOpacity,
    lineOpacity,
    innerCupOpacity,
    rotY,
    rotX,
  } = useExplodeTransforms(explodeMotion, rotationMotion, explode, rotation);

  return (
    <div className={`relative flex h-full items-center justify-center ${className}`}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 50% 45% at 50% 48%, ${palette.glow} 0%, transparent 70%)`,
        }}
      />

      <div
        className="relative h-full w-full"
        style={{ perspective: `${HEADPHONE_PERSPECTIVE_PX}px`, transformStyle: 'preserve-3d' }}
      >
        <motion.div
          className="h-full w-full origin-center"
          style={{ rotateY: rotY, rotateX: rotX, scale: sceneScale }}
        >
          <svg
            viewBox={HEADPHONE_SVG_VIEWBOX}
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id={`${gradientId}-band`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={palette.bodyDark} />
                <stop offset="45%" stopColor={palette.bodyLight} />
                <stop offset="100%" stopColor={palette.bodyDark} />
              </linearGradient>
              <linearGradient id={`${gradientId}-cup`} x1="30%" y1="0%" x2="70%" y2="100%">
                <stop offset="0%" stopColor={palette.bodyLight} />
                <stop offset="100%" stopColor={palette.bodyDark} />
              </linearGradient>
              <radialGradient id={`${gradientId}-driver`} cx="40%" cy="35%">
                <stop offset="0%" stopColor={palette.driver} />
                <stop offset="55%" stopColor={palette.body} />
                <stop offset="100%" stopColor={palette.bodyDark} />
              </radialGradient>
              <filter id={`${gradientId}-glow`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <ExplodeGuideLines palette={palette} lineOpacity={lineOpacity} />

            <motion.g style={{ y: bandY }}>
              <Headband palette={palette} gradientId={gradientId} />
            </motion.g>

            <motion.g style={{ x: leftArmX, y: leftArmY }}>
              <Arm side="left" palette={palette} />
            </motion.g>
            <motion.g style={{ x: rightArmX, y: rightArmY }}>
              <Arm side="right" palette={palette} />
            </motion.g>

            <motion.g style={{ x: leftCupX, y: leftCupY }}>
              <EarCup side="left" palette={palette} gradientId={gradientId} innerCupOpacity={innerCupOpacity} />
            </motion.g>
            <motion.g style={{ x: rightCupX, y: rightCupY }}>
              <EarCup side="right" palette={palette} gradientId={gradientId} innerCupOpacity={innerCupOpacity} />
            </motion.g>

            <motion.g
              style={{ x: leftDriverX, y: leftDriverY, opacity: driverOpacity }}
              filter={`url(#${gradientId}-glow)`}
            >
              <Driver cx={58} palette={palette} gradientId={gradientId} />
            </motion.g>
            <motion.g
              style={{ x: rightDriverX, y: rightDriverY, opacity: driverOpacity }}
              filter={`url(#${gradientId}-glow)`}
            >
              <Driver cx={342} palette={palette} gradientId={gradientId} />
            </motion.g>

            <motion.g style={{ y: ancY, opacity: ancOpacity }}>
              <AncChip palette={palette} />
            </motion.g>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

function ExplodeGuideLines({ palette, lineOpacity }) {
  return (
    <motion.g style={{ opacity: lineOpacity }}>
      <line x1="200" y1="175" x2="58" y2="268" stroke={palette.line} strokeWidth="0.75" strokeDasharray="3 5" />
      <line x1="200" y1="175" x2="342" y2="268" stroke={palette.line} strokeWidth="0.75" strokeDasharray="3 5" />
      <line x1="200" y1="120" x2="200" y2="175" stroke={palette.line} strokeWidth="0.75" strokeDasharray="3 5" />
      <circle cx="200" cy="175" r="2.5" fill={palette.accent} opacity="0.5" />
    </motion.g>
  );
}

function Headband({ palette, gradientId }) {
  return (
    <>
      <path
        d="M72 188 C72 82, 128 42, 200 42 C272 42, 328 82, 328 188"
        stroke={`url(#${gradientId}-band)`}
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M84 188 C84 96, 136 58, 200 58 C264 58, 316 96, 316 188"
        stroke={palette.body}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M108 98 C138 68, 168 56, 200 56 C232 56, 262 68, 292 98"
        stroke={palette.shine}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function Arm({ side, palette }) {
  const isLeft = side === 'left';

  return (
    <>
      <path
        d={isLeft ? 'M72 188 L56 220' : 'M328 188 L344 220'}
        stroke={palette.bodyLight}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d={isLeft ? 'M56 220 L56 246' : 'M344 220 L344 246'}
        stroke={palette.body}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle
        cx={isLeft ? 56 : 344}
        cy="246"
        r="4.5"
        fill={palette.bodyDark}
        stroke={palette.accent}
        strokeWidth="0.5"
        opacity="0.6"
      />
    </>
  );
}

function EarCup({ side, palette, gradientId, innerCupOpacity }) {
  const cx = side === 'left' ? 58 : 342;
  const highlightCx = side === 'left' ? 48 : 332;

  return (
    <>
      <ellipse cx={cx} cy="272" rx="56" ry="62" fill={`url(#${gradientId}-cup)`} />
      <ellipse cx={cx} cy="272" rx="48" ry="54" fill={palette.body} opacity="0.9" />
      <motion.ellipse cx={cx} cy="272" rx="40" ry="46" fill={palette.cushion} style={{ opacity: innerCupOpacity }} />
      <ellipse cx={highlightCx} cy="256" rx="15" ry="22" fill="white" opacity="0.06" />
      <ellipse cx={cx} cy="272" rx="56" ry="62" stroke={palette.accent} strokeWidth="0.75" fill="none" opacity="0.35" />
    </>
  );
}

function Driver({ cx, palette, gradientId }) {
  return (
    <>
      <circle cx={cx} cy="272" r="26" fill={`url(#${gradientId}-driver)`} />
      <circle cx={cx} cy="272" r="18" fill="none" stroke={palette.accent} strokeWidth="0.5" opacity="0.4" />
      <circle cx={cx} cy="272" r="10" fill={palette.bodyDark} opacity="0.6" />
      <circle cx={cx} cy="272" r="4" fill={palette.accent} opacity="0.9" />
    </>
  );
}

function AncChip({ palette }) {
  return (
    <>
      <rect x="168" y="252" width="64" height="32" rx="1" fill={palette.bodyDark} stroke={palette.accent} strokeWidth="0.75" opacity="0.9" />
      <rect x="174" y="258" width="52" height="20" rx="0.5" fill={palette.body} opacity="0.5" />
      <circle cx="182" cy="268" r="2" fill={palette.accent} opacity="0.8" />
      <circle cx="190" cy="268" r="2" fill={palette.accent} opacity="0.5" />
      <circle cx="198" cy="268" r="2" fill={palette.accent} opacity="0.8" />
    </>
  );
}
