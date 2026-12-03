'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { SearchModal } from '@/components/common/SearchModal';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return (
      <CurrencyProvider>
        <CartProvider>{children}</CartProvider>
      </CurrencyProvider>
    );
  }

  return (
    <CurrencyProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-white text-[#0b1f3a] selection:bg-[#eaf4fc] selection:text-[#103766]">
          <Navbar onOpenSearch={() => setSearchOpen(true)} />
          <main className="flex-1">{children}</main>
          <Footer />
          <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </div>
      </CartProvider>
    </CurrencyProvider>
  );
}
