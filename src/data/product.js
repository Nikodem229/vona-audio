export const PRODUCT = {
  id: 'vona-pro',
  name: 'VONA Pro',
  brand: 'VONA Audio',
  price: 1199,
  currency: 'zł',
  badge: 'Flagship 2026',
};

export const VARIANTS = [
  {
    id: 'carbon-black',
    name: 'Carbon Black',
    accentClass: 'text-zinc-100',
    accentBg: 'bg-zinc-100',
    ringClass: 'ring-zinc-100',
    swatchClass: 'bg-zinc-900 ring-zinc-100',
    glowColor: 'rgba(244, 244, 245, 0.1)',
    glowSecondary: 'rgba(113, 113, 122, 0.06)',
    // SVG fallback used when photo fails; photo is optional enhancement
    image:
      'https://images.unsplash.com/photo-1573395167776-6cdbedde029c?auto=format&fit=crop&w=1400&q=85&fm=jpg',
    imageFilter: 'brightness(0.75) contrast(1.1) saturate(0.8)',
    tintOverlay: 'linear-gradient(180deg, rgba(9,9,11,0.3) 0%, rgba(9,9,11,0.6) 100%)',
    tagline: 'Absolutna ciemność. Absolutna precyzja.',
  },
  {
    id: 'polar-white',
    name: 'Polar White',
    accentClass: 'text-zinc-300',
    accentBg: 'bg-zinc-300',
    ringClass: 'ring-zinc-300',
    swatchClass: 'bg-zinc-200 ring-zinc-300',
    glowColor: 'rgba(212, 212, 216, 0.12)',
    glowSecondary: 'rgba(244, 244, 245, 0.05)',
    image:
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1400&q=85&fm=jpg',
    imageFilter: 'brightness(1.05) contrast(0.95)',
    tintOverlay: 'linear-gradient(180deg, rgba(244,244,245,0.05) 0%, rgba(9,9,11,0.2) 100%)',
    tagline: 'Czysta forma. Bezkompromisowa klarowność.',
  },
  {
    id: 'sage-green',
    name: 'Sage Green',
    accentClass: 'text-emerald-500',
    accentBg: 'bg-emerald-500',
    ringClass: 'ring-emerald-500',
    swatchClass: 'bg-emerald-700 ring-emerald-500',
    glowColor: 'rgba(16, 185, 129, 0.14)',
    glowSecondary: 'rgba(52, 211, 153, 0.06)',
    image:
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?auto=format&fit=crop&w=1400&q=85&fm=jpg',
    imageFilter: 'brightness(0.85) contrast(1.05) hue-rotate(15deg) saturate(0.9)',
    tintOverlay: 'linear-gradient(180deg, rgba(6,78,59,0.15) 0%, rgba(9,9,11,0.4) 100%)',
    tagline: 'Spokój w każdym detalu. Harmonia dźwięku.',
  },
];

export const HERO_STATS = [
  { label: 'Bateria', value: '40h' },
  { label: 'ANC', value: 'Pro' },
  { label: 'Kodek', value: 'LDAC' },
];

export const SPECS = [
  {
    id: 'battery',
    label: 'Czas pracy',
    value: 'do 40h',
    description: 'Ciągłe odtwarzanie z aktywną redukcją szumów.',
    icon: 'battery',
  },
  {
    id: 'anc',
    label: 'Aktywna Redukcja Szumów',
    value: 'ANC Pro',
    description: 'Adaptacyjne tłumienie otoczenia w czasie rzeczywistym.',
    icon: 'wave',
  },
  {
    id: 'hires',
    label: 'Audio Hi-Res',
    value: '24-bit / 96 kHz',
    description: 'Certified Hi-Res Wireless z kodekiem LDAC.',
    icon: 'audio',
  },
];

export const FEATURES = [
  {
    id: 'drivers',
    title: 'Titanium Drivers',
    description:
      '40 mm przetworniki z membraną tytanową — pełne spektrum bez kompresji, nawet przy najwyższej głośności.',
    span: 'large',
  },
  {
    id: 'spatial',
    title: 'Spatial Audio',
    description: 'Immersyjna przestrzeń dźwiękowa z dynamicznym śledzeniem ruchu głowy.',
    span: 'small',
  },
  {
    id: 'comfort',
    title: 'Memory Foam',
    description: 'Pianka z pamięcią kształtu i skóra vegan — komfort przez cały dzień.',
    span: 'small',
  },
  {
    id: 'multipoint',
    title: 'Multipoint 2.0',
    description:
      'Jednoczesne połączenie z dwoma urządzeniami. Przełączaj się między telefonem a laptopem bez przerwy.',
    span: 'large',
  },
];

export const MARQUEE_ITEMS = [
  'Hi-Res Wireless',
  'ANC Pro',
  '40h Battery',
  'LDAC Codec',
  'Spatial Audio',
  'Titanium Drivers',
  'Multipoint 2.0',
  'Memory Foam',
];
