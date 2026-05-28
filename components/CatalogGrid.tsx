'use client';

import { useMemo, useState } from 'react';
import { ProductCard } from './ProductCard';
import { CatalogFilters, type FilterState } from './CatalogFilters';
import type { Product } from '@/types/product';

interface CatalogGridProps {
  products: Product[];
  subcategories: string[];
}

export function CatalogGrid({ products, subcategories }: CatalogGridProps) {
  const [filters, setFilters] = useState<FilterState>({
    subcategory: null,
    inStockOnly: false,
    onSaleOnly: false,
    minPrice: null,
    maxPrice: null,
    sort: 'popular',
  });

  const [visible, setVisible] = useState(24);

  const priceMin = useMemo(
    () => Math.min(...products.map((p) => p.price_kzt)),
    [products]
  );
  const priceMax = useMemo(
    () => Math.max(...products.map((p) => p.price_kzt)),
    [products]
  );

  const filtered = useMemo(() => {
    let list = [...products];
    if (filters.subcategory) {
      list = list.filter((p) => p.subcategory === filters.subcategory);
    }
    if (filters.inStockOnly) {
      list = list.filter((p) => p.in_stock);
    }
    if (filters.onSaleOnly) {
      list = list.filter((p) => p.discount_percent > 0);
    }
    if (filters.minPrice !== null) {
      list = list.filter((p) => p.price_kzt >= filters.minPrice!);
    }
    if (filters.maxPrice !== null) {
      list = list.filter((p) => p.price_kzt <= filters.maxPrice!);
    }

    switch (filters.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price_kzt - b.price_kzt);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price_kzt - a.price_kzt);
        break;
      case 'new':
        list.sort((a, b) => Number(b.is_new) - Number(a.is_new));
        break;
      default:
        list.sort((a, b) => Number(b.is_top) - Number(a.is_top));
    }
    return list;
  }, [products, filters]);

  return (
    <div className="flex gap-8">
      <CatalogFilters
        subcategories={subcategories}
        priceMin={priceMin}
        priceMax={priceMax}
        filters={filters}
        onChange={(f) => {
          setFilters(f);
          setVisible(24);
        }}
        totalCount={filtered.length}
      />

      <div className="flex-1 min-w-0">
        <div className="hidden lg:flex items-center justify-between mb-6">
          <span className="text-sm text-ink-500">
            Найдено: {filtered.length} {pluralize(filtered.length)}
          </span>
          <select
            value={filters.sort}
            onChange={(e) =>
              setFilters({ ...filters, sort: e.target.value as FilterState['sort'] })
            }
            className="px-4 py-2 border border-ink-200 rounded-full text-sm focus:outline-none focus:border-brand-500"
          >
            <option value="popular">По популярности</option>
            <option value="price-asc">Сначала дешёвые</option>
            <option value="price-desc">Сначала дорогие</option>
            <option value="new">Сначала новинки</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-ink-500">По выбранным фильтрам ничего не найдено</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.slice(0, visible).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {visible < filtered.length && (
              <div className="text-center mt-10">
                <button
                  onClick={() => setVisible((v) => v + 24)}
                  className="btn-secondary"
                >
                  Показать ещё ({filtered.length - visible})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function pluralize(n: number) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'товар';
  if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) return 'товара';
  return 'товаров';
}
