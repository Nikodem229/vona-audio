/** Palettes for static product renders (hero, cart thumbnail). */
export const PRODUCT_VISUAL_PALETTES = {
  'carbon-black': {
    body: '#3f3f46',
    bodyLight: '#52525b',
    bodyDark: '#27272a',
    cushion: '#18181b',
    accent: '#fafafa',
    shine: 'rgba(255,255,255,0.22)',
    glow: 'rgba(250, 250, 250, 0.22)',
  },
  'polar-white': {
    body: '#d4d4d8',
    bodyLight: '#f0f0f2',
    bodyDark: '#a1a1aa',
    cushion: '#e4e4e7',
    accent: '#71717a',
    shine: 'rgba(255,255,255,0.5)',
    glow: 'rgba(228, 228, 231, 0.18)',
  },
  'sage-green': {
    body: '#1a2e23',
    bodyLight: '#2d4a38',
    bodyDark: '#0f1f17',
    cushion: '#0c1812',
    accent: '#34d399',
    shine: 'rgba(52,211,153,0.15)',
    glow: 'rgba(16, 185, 129, 0.2)',
  },
};

/** Extended palettes for the interactive exploded-headphone viewer. */
export const INTERACTIVE_HEADPHONE_PALETTES = {
  'carbon-black': {
    body: '#52525b',
    bodyLight: '#71717a',
    bodyDark: '#27272a',
    cushion: '#18181b',
    driver: '#a1a1aa',
    accent: '#fafafa',
    shine: 'rgba(255,255,255,0.28)',
    glow: 'rgba(250, 250, 250, 0.14)',
    line: 'rgba(250, 250, 250, 0.15)',
  },
  'polar-white': {
    body: '#e4e4e7',
    bodyLight: '#fafafa',
    bodyDark: '#a1a1aa',
    cushion: '#d4d4d8',
    driver: '#d4d4d8',
    accent: '#52525b',
    shine: 'rgba(255,255,255,0.65)',
    glow: 'rgba(228, 228, 231, 0.2)',
    line: 'rgba(228, 228, 231, 0.2)',
  },
  'sage-green': {
    body: '#234a38',
    bodyLight: '#2d5a44',
    bodyDark: '#0f1f17',
    cushion: '#0c1812',
    driver: '#34d399',
    accent: '#34d399',
    shine: 'rgba(52,211,153,0.25)',
    glow: 'rgba(16, 185, 129, 0.18)',
    line: 'rgba(52, 211, 153, 0.2)',
  },
};

const DEFAULT_VARIANT = 'carbon-black';

export function getProductVisualPalette(variantId) {
  return PRODUCT_VISUAL_PALETTES[variantId] ?? PRODUCT_VISUAL_PALETTES[DEFAULT_VARIANT];
}

export function getInteractiveHeadphonePalette(variantId) {
  return INTERACTIVE_HEADPHONE_PALETTES[variantId] ?? INTERACTIVE_HEADPHONE_PALETTES[DEFAULT_VARIANT];
}
