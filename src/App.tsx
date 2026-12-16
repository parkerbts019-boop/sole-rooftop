/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { CartBottomDrawer } from './components/CartBottomDrawer';
import { ChristmasCountdownBar, SnowfallOverlay } from './components/ChristmasDecor';
import { DeliverySection } from './components/DeliverySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ModeSelectorSection } from './components/ModeSelectorSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { SantoriniSection } from './components/SantoriniSection';
import { CartItem, MenuItem, VisitMode } from './types/sole';

export default function App() {
  const [mode, setMode] = useState<VisitMode>('famille');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
    setIsCartOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#14493A] text-[#FDFBF5] relative">
      <SnowfallOverlay />
      <Navbar mode={mode} onModeChange={setMode} />

      <main className="flex-1">
        <HeroSection />
        <ChristmasCountdownBar />
        <SantoriniSection />
        <ModeSelectorSection mode={mode} onModeChange={setMode} />
        <MenuSection
          mode={mode}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
        <DeliverySection mode={mode} />
        <ReservationSection mode={mode} />
      </main>

      <Footer />

      <CartBottomDrawer
        cart={cart}
        mode={mode}
        isOpen={isCartOpen}
        onOpenChange={setIsCartOpen}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
