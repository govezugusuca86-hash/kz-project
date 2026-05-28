'use client';

import Link from 'next/link';
import Image from 'next/image';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from './CartContext';
import { formatPrice } from '@/lib/catalog';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    itemCount,
  } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden
      />
      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-[440px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Корзина"
      >
        <div className="flex items-center justify-between p-5 border-b border-ink-100">
          <h2 className="font-display text-xl font-semibold">
            Корзина {itemCount > 0 && <span className="text-ink-400 font-normal">· {itemCount}</span>}
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-ink-100 rounded-full"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-ink-100 flex items-center justify-center mb-4">
              <span className="text-3xl">🛒</span>
            </div>
            <p className="text-ink-500 mb-6">Пока пусто</p>
            <button onClick={closeCart} className="btn-primary">
              Перейти в каталог
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 pb-4 border-b border-ink-100 last:border-0"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-ink-50 flex-shrink-0">
                    {item.product.main_image && (
                      <Image
                        src={item.product.main_image}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        className="object-contain"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={closeCart}
                      className="text-sm font-medium hover:text-brand-600 line-clamp-2"
                    >
                      {item.product.name}
                    </Link>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 border border-ink-200 rounded-full">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-1.5 hover:bg-ink-100 rounded-full"
                          aria-label="Уменьшить"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-medium w-7 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-1.5 hover:bg-ink-100 rounded-full"
                          aria-label="Увеличить"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-semibold text-sm">
                        {formatPrice(item.product.price_kzt * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-full self-start"
                    aria-label="Удалить"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-ink-100 p-5 space-y-4 bg-ink-50/50">
              <div className="flex items-baseline justify-between">
                <span className="text-ink-600">Итого</span>
                <span className="font-display text-2xl font-semibold">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="btn-primary w-full"
              >
                Оформить заказ
              </Link>
              <p className="text-xs text-ink-500 text-center">
                Доставка и налоги рассчитываются при оформлении
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
