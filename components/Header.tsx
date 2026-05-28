'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, ShoppingBag, Menu, X, Phone } from 'lucide-react';
import { useCart } from './CartContext';
import { CartDrawer } from './CartDrawer';
import { getCategories } from '@/lib/catalog';

export function Header() {
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const categories = getCategories();

  return (
    <>
      {/* Top strip */}
      <div className="bg-ink-900 text-ink-300 text-xs">
        <div className="container-wide flex items-center justify-between h-9">
          <span className="hidden sm:block">
            Доставка по Казахстану · Гарантия магазина 1 год
          </span>
          <a
            href="tel:+77000000000"
            className="inline-flex items-center gap-1.5 hover:text-white transition"
          >
            <Phone className="w-3.5 h-3.5" />
            +7 700 000 00 00
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-ink-100">
        <div className="container-wide flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold group-hover:bg-brand-600 transition">
              G
            </div>
            <span className="font-display text-xl font-semibold tracking-tight">
              GPS Store
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/catalog"
              className="px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 transition"
            >
              Все товары
            </Link>
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.slug}
                href={`/catalog/${cat.slug}`}
                className="px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 transition"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/about"
              className="px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 transition"
            >
              О нас
            </Link>
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-2">
            <button
              aria-label="Поиск"
              className="p-2 hover:bg-ink-100 rounded-full transition"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={openCart}
              aria-label="Корзина"
              className="relative p-2 hover:bg-ink-100 rounded-full transition"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-500 text-white text-xs font-semibold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Меню"
              className="p-2 hover:bg-ink-100 rounded-full transition lg:hidden"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-ink-100 bg-white">
            <nav className="container-wide py-4 flex flex-col gap-1">
              <Link
                href="/catalog"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-ink-100"
              >
                Все товары
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/catalog/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-ink-100 flex items-center justify-between"
                >
                  <span>{cat.name}</span>
                  <span className="text-xs text-ink-400">{cat.count}</span>
                </Link>
              ))}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-ink-100"
              >
                О нас
              </Link>
              <Link
                href="/delivery"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-ink-100"
              >
                Доставка и оплата
              </Link>
              <Link
                href="/contacts"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-ink-100"
              >
                Контакты
              </Link>
            </nav>
          </div>
        )}
      </header>

      <CartDrawer />
    </>
  );
}
