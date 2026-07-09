import { motion } from 'framer-motion';

export default function AmbientGlow({ activeVariant }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        key={activeVariant.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute -left-1/4 top-0 h-[70vh] w-[70vw] rounded-full blur-[120px]"
        style={{ background: activeVariant.glowColor }}
      />
      <motion.div
        key={`${activeVariant.id}-secondary`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="absolute -right-1/4 bottom-0 h-[50vh] w-[50vw] rounded-full blur-[100px]"
        style={{ background: activeVariant.glowSecondary }}
      />
      <div className="absolute inset-0 bg-grid opacity-30" />
    </div>
  );
}
