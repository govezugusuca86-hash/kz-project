import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CatalogGrid } from '@/components/CatalogGrid';
import {
  getCategories,
  getCategoryBySlug,
  getProductsByCategory,
  getSubcategories,
} from '@/lib/catalog';

interface PageProps {
  params: { category: string };
}

export async function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const cat = getCategoryBySlug(params.category);
  if (!cat) return {};
  return {
    title: `${cat.name} Garmin`,
    description: `${cat.name} Garmin — ${cat.count} моделей. Доставка по Казахстану, гарантия магазина.`,
  };
}

export default function CategoryPage({ params }: PageProps) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const products = getProductsByCategory(params.category);
  const subcategories = getSubcategories(params.category);

  return (
    <div className="container-wide py-10">
      <nav className="text-sm text-ink-500 mb-6">
        <Link href="/" className="hover:text-ink-900">
          Главная
        </Link>{' '}
        /{' '}
        <Link href="/catalog" className="hover:text-ink-900">
          Каталог
        </Link>{' '}
        / <span className="text-ink-900">{category.name}</span>
      </nav>

      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
          {category.name} Garmin
        </h1>
        <p className="text-ink-500 mt-2">
          {category.count} моделей в каталоге
        </p>
      </div>

      <CatalogGrid products={products} subcategories={subcategories} />
    </div>
  );
}
