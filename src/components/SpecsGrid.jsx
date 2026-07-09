import { motion } from 'framer-motion';
import { SPECS } from '../data/product';

const ICONS = {
  battery: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
      <rect x="2" y="7" width="18" height="10" rx="1" />
      <path d="M22 11v2" />
      <path d="M6 11h4" />
    </svg>
  ),
  wave: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
      <path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />
      <path d="M2 17c2-4 4-4 6 0s4 4 6 0 4-4 6 0" opacity="0.4" />
    </svg>
  ),
  audio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
      <path d="M12 3v18" />
      <path d="M8 7v10" />
      <path d="M16 7v10" />
      <path d="M4 10v4" />
      <path d="M20 10v4" />
    </svg>
  ),
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function SpecsGrid() {
  return (
    <section id="specs" className="border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-zinc-500">
              Specyfikacja
            </p>
            <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
              Techniczna precyzja
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-500">
            Każdy parametr zaprojektowany z myślą o perfekcji dźwięku i komfortu przez cały dzień.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-px border border-zinc-800 bg-zinc-800 sm:grid-cols-3"
        >
          {SPECS.map((spec) => (
            <motion.article
              key={spec.id}
              variants={item}
              className="group relative overflow-hidden bg-zinc-950 p-8 transition-colors duration-500 hover:bg-zinc-900/60 lg:p-12"
            >
              <div className="mb-8 text-zinc-600 transition-colors duration-300 group-hover:text-zinc-400">
                {ICONS[spec.icon]}
              </div>
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                {spec.label}
              </p>
              <p className="font-display mt-5 text-3xl font-bold tracking-tight text-zinc-100">
                {spec.value}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">
                {spec.description}
              </p>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-zinc-700 transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
