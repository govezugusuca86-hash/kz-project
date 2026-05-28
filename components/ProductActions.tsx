'use client';

import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Zap } from 'lucide-react';
import { useCart } from './CartContext';
import type { Product } from '@/types/product';

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="space-y-3">
      <div className="flex gap-3 items-stretch">
        <div className="flex items-center border border-ink-200 rounded-full">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="p-3 hover:bg-ink-100 rounded-full"
            aria-label="Уменьшить"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-10 text-center font-medium">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="p-3 hover:bg-ink-100 rounded-full"
            aria-label="Увеличить"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={() => addItem(product, qty)}
          disabled={!product.in_stock}
          className="btn-primary flex-1"
        >
          <ShoppingBag className="w-4 h-4" />В корзину
        </button>
      </div>
      <button
        onClick={() => {
          addItem(product, qty);
        }}
        disabled={!product.in_stock}
        className="btn-secondary w-full"
      >
        <Zap className="w-4 h-4" /> Купить в 1 клик
      </button>
    </div>
  );
}
