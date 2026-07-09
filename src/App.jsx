import { useState } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { VARIANTS } from './data/product';
import { createCartItem } from './utils/cart';
import AmbientGlow from './components/AmbientGlow';
import ScrollProgress from './components/ScrollProgress';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Features from './components/Features';
import Experience from './components/Experience';
import SpecsGrid from './components/SpecsGrid';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutToast from './components/CheckoutToast';
import MobileStickyBar from './components/MobileStickyBar';

function AppContent() {
  const [activeVariant, setActiveVariant] = useState(VARIANTS[0]);
  const [showToast, setShowToast] = useState(false);
  const { addItem } = useCart();

  const addCurrentVariant = () => {
    addItem(createCartItem(activeVariant));
  };

  const handleCheckoutSuccess = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  return (
    <div className="grain relative min-h-screen bg-zinc-950 text-zinc-100">
      <ScrollProgress />
      <AmbientGlow activeVariant={activeVariant} />

      <div className="relative z-10">
        <Header />
        <main className="pb-24 lg:pb-0">
          <Hero
            variants={VARIANTS}
            activeVariant={activeVariant}
            onVariantChange={setActiveVariant}
          />
          <Marquee />
          <Features />
          <Experience activeVariant={activeVariant} />
          <SpecsGrid />
        </main>

        <Footer onAddToCart={addCurrentVariant} />
      </div>

      <CartDrawer onCheckoutSuccess={handleCheckoutSuccess} />
      <CheckoutToast show={showToast} onClose={() => setShowToast(false)} />
      <MobileStickyBar activeVariant={activeVariant} onAddToCart={addCurrentVariant} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
