'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/components/CartContext';
import { formatPrice } from '@/lib/catalog';

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-wide py-20 text-center">
        <h1 className="font-display text-3xl font-semibold mb-4">Корзина пуста</h1>
        <p className="text-ink-500 mb-8">Самое время выбрать что-нибудь интересное</p>
        <Link href="/catalog" className="btn-primary">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="container-wide py-10">
      <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-8">
        Корзина
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-4 p-4 border border-ink-100 rounded-2xl"
            >
              <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-ink-50 flex-shrink-0">
                {item.product.main_image && (
                  <Image
                    src={item.product.main_image}
                    alt={item.product.name}
                    fill
                    sizes="96px"
                    className="object-contain p-2"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.product.slug}`}
                  className="font-medium hover:text-brand-600 line-clamp-2"
                >
                  {item.product.name}
                </Link>
                <p className="text-sm text-ink-500 mt-1">
                  {formatPrice(item.product.price_kzt)}
                </p>
                <div className="flex items-center gap-1 border border-ink-200 rounded-full w-fit mt-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                    className="p-1.5 hover:bg-ink-100 rounded-full"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-medium w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                    className="p-1.5 hover:bg-ink-100 rounded-full"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-full"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <span className="font-semibold">
                  {formatPrice(item.product.price_kzt * item.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <aside>
          <div className="sticky top-24 p-6 bg-ink-50 rounded-2xl">
            <h2 className="font-display text-xl font-semibold mb-4">Итого</h2>
            <div className="space-y-2 text-sm mb-4 pb-4 border-b border-ink-200">
              <div className="flex justify-between">
                <span className="text-ink-600">Товары</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-600">Доставка</span>
                <span className="text-ink-500">рассчитается далее</span>
              </div>
            </div>
            <div className="flex justify-between mb-6">
              <span className="font-medium">К оплате</span>
              <span className="font-display text-2xl font-semibold">
                {formatPrice(subtotal)}
              </span>
            </div>
            <Link href="/checkout" className="btn-primary w-full">
              Оформить заказ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
