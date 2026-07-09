import { motion } from 'framer-motion';
import { FEATURES } from '../data/product';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Features() {
  return (
    <section id="features" className="relative border-t border-zinc-800">
      <div className="section-glow" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-zinc-500">
              Inżynieria dźwięku
            </p>
            <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
              Zaprojektowane
              <br />
              <span className="text-zinc-600">bez kompromisów</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-zinc-600">
            Cztery filary, na których opiera się każda sekunda słuchania.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-px border border-zinc-800 bg-zinc-800 md:grid-cols-2"
        >
          {FEATURES.map((feature, index) => (
            <motion.article
              key={feature.id}
              variants={item}
              className="group relative overflow-hidden bg-zinc-950 p-10 transition-colors duration-500 hover:bg-zinc-900/50 lg:p-14"
            >
              <div className="absolute right-6 top-6 h-16 w-16 border border-zinc-800/60 transition-colors duration-500 group-hover:border-zinc-700" />
              <span className="font-display relative text-6xl font-bold text-zinc-900 transition-colors duration-500 group-hover:text-zinc-800 lg:text-7xl">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display relative mt-8 text-2xl font-semibold tracking-tight text-zinc-100">
                {feature.title}
              </h3>
              <p className="relative mt-4 max-w-sm text-sm leading-[1.75] text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">
                {feature.description}
              </p>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-zinc-100 to-transparent transition-all duration-700 group-hover:w-full" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
