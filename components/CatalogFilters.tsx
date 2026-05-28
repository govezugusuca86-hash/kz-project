'use client';

import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

export interface FilterState {
  subcategory: string | null;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  minPrice: number | null;
  maxPrice: number | null;
  sort: 'popular' | 'price-asc' | 'price-desc' | 'new';
}

interface CatalogFiltersProps {
  subcategories: string[];
  priceMin: number;
  priceMax: number;
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  totalCount: number;
}

export function CatalogFilters({
  subcategories,
  priceMin,
  priceMax,
  filters,
  onChange,
  totalCount,
}: CatalogFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const reset = () =>
    onChange({
      subcategory: null,
      inStockOnly: false,
      onSaleOnly: false,
      minPrice: null,
      maxPrice: null,
      sort: 'popular',
    });

  const FiltersBody = (
    <div className="space-y-6">
      {/* Subcategory */}
      {subcategories.length > 1 && (
        <div>
          <h3 className="font-semibold text-sm mb-3">Линейка</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            <button
              onClick={() => onChange({ ...filters, subcategory: null })}
              className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition ${
                !filters.subcategory
                  ? 'bg-ink-900 text-white'
                  : 'hover:bg-ink-100'
              }`}
            >
              Все
            </button>
            {subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => onChange({ ...filters, subcategory: sub })}
                className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition ${
                  filters.subcategory === sub
                    ? 'bg-ink-900 text-white'
                    : 'hover:bg-ink-100'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div>
        <h3 className="font-semibold text-sm mb-3">Цена, ₸</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder={`от ${priceMin.toLocaleString('ru-RU')}`}
            value={filters.minPrice ?? ''}
            onChange={(e) =>
              onChange({
                ...filters,
                minPrice: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="w-full px-3 py-2 text-sm border border-ink-200 rounded-lg focus:outline-none focus:border-brand-500"
          />
          <input
            type="number"
            placeholder={`до ${priceMax.toLocaleString('ru-RU')}`}
            value={filters.maxPrice ?? ''}
            onChange={(e) =>
              onChange({
                ...filters,
                maxPrice: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="w-full px-3 py-2 text-sm border border-ink-200 rounded-lg focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              onChange({ ...filters, inStockOnly: e.target.checked })
            }
            className="w-4 h-4 rounded accent-brand-500"
          />
          <span className="text-sm">Только в наличии</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onSaleOnly}
            onChange={(e) =>
              onChange({ ...filters, onSaleOnly: e.target.checked })
            }
            className="w-4 h-4 rounded accent-brand-500"
          />
          <span className="text-sm">Со скидкой</span>
        </label>
      </div>

      <button
        onClick={reset}
        className="text-sm text-ink-500 hover:text-ink-900 underline"
      >
        Сбросить фильтры
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <h2 className="font-display text-lg font-semibold mb-6">Фильтры</h2>
          {FiltersBody}
        </div>
      </aside>

      {/* Mobile toolbar */}
      <div className="lg:hidden flex items-center justify-between mb-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 border border-ink-200 rounded-full text-sm"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Фильтры
        </button>
        <span className="text-sm text-ink-500">{totalCount} товаров</span>
      </div>

      {/* Mobile bottom sheet */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-lg font-semibold">Фильтры</h2>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-ink-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FiltersBody}
            <button
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full mt-6"
            >
              Показать {totalCount} товаров
            </button>
          </div>
        </div>
      )}
    </>
  );
}
