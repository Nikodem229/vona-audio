import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useScrolled } from './ScrollProgress';

const NAV_LINKS = [
  { href: '#product', label: 'Produkt' },
  { href: '#features', label: 'Funkcje' },
  { href: '#experience', label: 'Doświadczenie' },
  { href: '#specs', label: 'Specyfikacja' },
];

export default function Header() {
  const { itemCount, openCart } = useCart();
  const scrolled = useScrolled();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
        scrolled
          ? 'border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 lg:px-12 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        <a href="#" className="group flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-zinc-700 text-[10px] font-bold tracking-widest text-zinc-300 transition-colors group-hover:border-zinc-500 group-hover:text-zinc-100">
            V
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-zinc-100">
              VONA
            </span>
            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-zinc-600">
              Audio
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs font-medium uppercase tracking-[0.15em] text-zinc-500 transition-colors hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="group relative flex items-center gap-3 overflow-hidden border border-zinc-800 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-zinc-100 transition-all duration-300 hover:border-zinc-600"
          aria-label="Otwórz koszyk"
        >
          <span className="relative z-10">Koszyk</span>
          {itemCount > 0 && (
            <motion.span
              key={itemCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="relative z-10 flex h-5 min-w-5 items-center justify-center bg-zinc-100 px-1.5 text-[10px] font-bold text-zinc-950"
            >
              {itemCount}
            </motion.span>
          )}
          <span className="absolute inset-0 -translate-x-full bg-zinc-900 transition-transform duration-300 group-hover:translate-x-0" />
        </button>
      </div>
    </header>
  );
}
