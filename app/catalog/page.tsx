import { Metadata } from 'next';
import Link from 'next/link';
import { CatalogGrid } from '@/components/CatalogGrid';
import { getAllProducts, getCategories } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Каталог Garmin',
  description:
    'Полный каталог часов, велокомпьютеров, эхолотов и навигаторов Garmin в Казахстане.',
};

export default function CatalogPage() {
  const products = getAllProducts();
  const categories = getCategories();
  const subcategories = Array.from(
    new Set(products.map((p) => p.subcategory))
  ).sort();

  return (
    <div className="container-wide py-10">
      {/* Breadcrumbs */}
      <nav className="text-sm text-ink-500 mb-6">
        <Link href="/" className="hover:text-ink-900">
          Главная
        </Link>{' '}
        / <span className="text-ink-900">Каталог</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
            Каталог Garmin
          </h1>
          <p className="text-ink-500 mt-2">
            Все {products.length} моделей в одном месте
          </p>
        </div>
      </div>

      {/* Categories chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/catalog/${cat.slug}`}
            className="flex-shrink-0 px-4 py-2 bg-ink-100 hover:bg-ink-900 hover:text-white rounded-full text-sm font-medium transition"
          >
            {cat.name} <span className="opacity-50">· {cat.count}</span>
          </Link>
        ))}
      </div>

      <CatalogGrid products={products} subcategories={subcategories} />
    </div>
  );
}
