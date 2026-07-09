/** Keyframes mapping scroll progress (0–1) to headphone rotation and explode amount. */
export const HEADPHONE_SCROLL_KEYFRAMES = {
  rotation: {
    progress: [0, 0.42, 0.78, 1],
    values: [-58, 32, -18, 12],
  },
  explode: {
    progress: [0, 0.18, 0.55, 1],
    values: [0, 0, 0.72, 1],
  },
};

export const EXPERIENCE_CALLOUTS = [
  {
    id: 'band',
    title: 'Pałąk Mg-Al',
    sub: 'Ultralekka rama',
    threshold: 0.52,
    position: 'top-[16%] left-1/2 -translate-x-1/2',
  },
  {
    id: 'driver-l',
    title: 'Driver Titanium',
    sub: '40 mm · Hi-Res',
    threshold: 0.68,
    position: 'top-[58%] left-[11%] sm:left-[14%]',
  },
  {
    id: 'driver-r',
    title: 'Driver Titanium',
    sub: '40 mm · Hi-Res',
    threshold: 0.68,
    position: 'top-[58%] right-[11%] sm:right-[14%]',
  },
  {
    id: 'anc',
    title: 'ANC Pro',
    sub: 'Chip H2 · 98%',
    threshold: 0.82,
    position: 'bottom-[16%] left-1/2 -translate-x-1/2',
  },
];

export const EXPERIENCE_SCROLL_STEPS = [
  {
    id: 'perspective',
    at: 0,
    end: 0.28,
    tag: '01 · Perspektywa',
    titleLine1: 'Cisza,',
    titleLine2: 'która mówi',
    body: 'Przewiń w dół — słuchawki obracają się, odsłaniając każdy detal konstrukcji.',
  },
  {
    id: 'driver',
    at: 0.28,
    end: 0.52,
    tag: '02 · Driver',
    titleLine1: 'Titanium',
    titleLine2: '40 mm',
    body: 'Membrana z tytanu. Certyfikat Hi-Res Wireless. Pełne spektrum bez kompresji.',
  },
  {
    id: 'anc',
    at: 0.52,
    end: 0.76,
    tag: '03 · ANC Pro',
    titleLine1: 'Chip H2',
    titleLine2: '98% ciszy',
    body: 'Adaptacyjne tłumienie szumu w czasie rzeczywistym. Architektura ciszy.',
  },
  {
    id: 'construction',
    at: 0.76,
    end: 1,
    tag: '04 · Konstrukcja',
    titleLine1: 'Aluminium',
    titleLine2: 'lotnicze',
    body: '28% lżejsza obudowa. Każdy element — samowystarczalny i perfekcyjnie dopasowany.',
  },
];

export const EXPERIENCE_MOBILE_STATS = [
  { value: '0.8', unit: 'ms', label: 'Opóźnienie' },
  { value: '98', unit: '%', label: 'Redukcja' },
  { value: '32', unit: 'Ω', label: 'Impedancja' },
];
