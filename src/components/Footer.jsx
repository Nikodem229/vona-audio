import { motion } from 'framer-motion';
import { PRODUCT } from '../data/product';

export default function Footer({ onAddToCart }) {
  return (
    <footer className="relative border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start justify-between gap-10 border-b border-zinc-800 py-20 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Gotowy na VONA Pro?
            </p>
            <p className="mt-3 text-sm text-zinc-500">
              Darmowa dostawa · 30 dni na zwrot · 2 lata gwarancji
            </p>
          </div>
          <button
            type="button"
            onClick={onAddToCart}
            className="group relative shrink-0 overflow-hidden border border-zinc-100 px-10 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-zinc-100 transition-colors duration-300 hover:text-zinc-950"
          >
            <span className="relative z-10">Kup teraz — {PRODUCT.price.toLocaleString('pl-PL')} zł</span>
            <span className="absolute inset-0 translate-y-full bg-zinc-100 transition-transform duration-300 group-hover:translate-y-0" />
          </button>
        </motion.div>

        <div className="flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <span className="font-display text-lg font-bold tracking-tight">VONA</span>
            <p className="text-xs text-zinc-600">© 2026 VONA Audio. Projekt portfolio.</p>
          </div>

          <div className="flex gap-8 text-xs text-zinc-600">
            <a href="#product" className="transition-colors hover:text-zinc-300">
              Produkt
            </a>
            <a href="#features" className="transition-colors hover:text-zinc-300">
              Funkcje
            </a>
            <a href="#specs" className="transition-colors hover:text-zinc-300">
              Specyfikacja
            </a>
          </div>

          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-700">
            Headless Commerce
          </p>
        </div>
      </div>
    </footer>
  );
}
