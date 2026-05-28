'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/catalog';
import { useCart } from './CartContext';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-ink-100 hover:border-ink-200 hover:shadow-lg transition-all duration-300"
    >
      <div className="relative aspect-square bg-ink-50 overflow-hidden">
        {product.main_image ? (
          <Image
            src={product.main_image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-300">
            Нет фото
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.is_new && <span className="badge-new">Новинка</span>}
          {product.is_top && <span className="badge-top">Хит</span>}
          {product.discount_percent > 0 && (
            <span className="badge-sale">−{product.discount_percent}%</span>
          )}
        </div>

        {/* Quick add */}
        <button
          onClick={handleAdd}
          aria-label="Добавить в корзину"
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white shadow-md hover:bg-brand-500 hover:text-white flex items-center justify-center transition opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-ink-500 mb-1">{product.subcategory}</p>
        <h3 className="font-medium text-sm leading-snug line-clamp-2 mb-3 group-hover:text-brand-600 transition">
          {product.name}
        </h3>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold">
            {formatPrice(product.price_kzt)}
          </span>
          {product.old_price_kzt && product.old_price_kzt > product.price_kzt && (
            <span className="text-sm text-ink-400 line-through">
              {formatPrice(product.old_price_kzt)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
