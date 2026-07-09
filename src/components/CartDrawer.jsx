import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { ProductThumbnail } from './ProductVisual';

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const lineTotal = item.price * item.quantity;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
      className="flex gap-5 border border-zinc-800 bg-zinc-950 p-4"
    >
      <ProductThumbnail
        variantId={item.variantId ?? 'carbon-black'}
        className="h-24 w-24 shrink-0 border border-zinc-800"
      />

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-100">{item.name}</p>
          <p className={`mt-0.5 text-xs font-medium ${item.accentClass}`}>{item.variantName}</p>
          <p className="mt-2 text-xs text-zinc-500">
            {item.price.toLocaleString('pl-PL')} {item.currency} / szt.
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center border border-zinc-800">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.cartId, item.quantity - 1)}
              className="flex h-9 w-9 items-center justify-center text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
              aria-label="Zmniejsz ilość"
            >
              −
            </button>
            <span className="flex h-9 w-10 items-center justify-center border-x border-zinc-800 text-sm font-medium tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
              className="flex h-9 w-9 items-center justify-center text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
              aria-label="Zwiększ ilość"
            >
              +
            </button>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold tabular-nums text-zinc-100">
              {lineTotal.toLocaleString('pl-PL')} zł
            </p>
            <button
              type="button"
              onClick={() => onRemove(item.cartId)}
              className="mt-0.5 text-[10px] uppercase tracking-wider text-zinc-600 transition-colors hover:text-zinc-400"
            >
              Usuń
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

export default function CartDrawer({ onCheckoutSuccess }) {
  const {
    isOpen,
    closeCart,
    items,
    subtotal,
    itemCount,
    updateQuantity,
    removeItem,
    isCheckoutLoading,
    setCheckoutLoading,
    clearCart,
  } = useCart();

  const freeShipping = subtotal >= 500;

  const handleCheckout = () => {
    if (items.length === 0 || isCheckoutLoading) return;
    setCheckoutLoading(true);
    setTimeout(() => {
      setCheckoutLoading(false);
      clearCart();
      closeCart();
      onCheckoutSuccess?.();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-md"
            onClick={closeCart}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 35 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-zinc-800 bg-zinc-950 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Koszyk"
          >
            <div className="flex h-20 items-center justify-between border-b border-zinc-800 px-6">
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight">Koszyk</h2>
                <p className="text-xs text-zinc-500">
                  {itemCount} {itemCount === 1 ? 'produkt' : itemCount < 5 ? 'produkty' : 'produktów'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-10 w-10 items-center justify-center border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100"
                aria-label="Zamknij koszyk"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center border border-zinc-800 text-zinc-700">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="h-8 w-8">
                      <path d="M6 6h15l-1.5 9h-12z" />
                      <circle cx="9" cy="20" r="1" />
                      <circle cx="18" cy="20" r="1" />
                      <path d="M6 6L5 3H2" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-300">Koszyk jest pusty</p>
                    <p className="mt-1 text-xs text-zinc-600">Dodaj VONA Pro i poczuj różnicę</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="border border-zinc-800 px-8 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100"
                  >
                    Kontynuuj zakupy
                  </button>
                </div>
              ) : (
                <ul className="flex flex-col gap-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <CartItem
                        key={item.cartId}
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeItem}
                      />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-zinc-800 p-6">
                <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-zinc-600">
                  <span className={`h-1.5 w-1.5 rounded-full ${freeShipping ? 'bg-emerald-500' : 'bg-zinc-600'}`} />
                  {freeShipping ? 'Darmowa dostawa w cenie' : 'Darmowa dostawa od 500 zł'}
                </div>

                <div className="mb-6 space-y-2">
                  <div className="flex items-center justify-between text-sm text-zinc-500">
                    <span>Produkty</span>
                    <span className="tabular-nums">{subtotal.toLocaleString('pl-PL')} zł</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-zinc-500">
                    <span>Dostawa</span>
                    <span className={freeShipping ? 'text-emerald-500' : ''}>
                      {freeShipping ? 'Gratis' : '19 zł'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
                    <span className="text-sm font-medium text-zinc-300">Suma</span>
                    <motion.span
                      key={subtotal}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-display text-2xl font-bold tracking-tight tabular-nums text-zinc-100"
                    >
                      {(subtotal + (freeShipping ? 0 : 19)).toLocaleString('pl-PL')} zł
                    </motion.span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={isCheckoutLoading}
                  className="relative flex w-full items-center justify-center gap-3 border border-zinc-100 bg-zinc-100 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-950 transition-all duration-300 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isCheckoutLoading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
                      Przetwarzanie...
                    </>
                  ) : (
                    'Przejdź do kasy'
                  )}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
