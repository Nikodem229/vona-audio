import { useState } from 'react';
import { useMotionValueEvent } from 'framer-motion';

/** Mirrors a Framer Motion value into React state for conditional rendering. */
export function useMotionValueState(motionValue, initial = 0) {
  const [value, setValue] = useState(initial);
  useMotionValueEvent(motionValue, 'change', setValue);
  return value;
}
