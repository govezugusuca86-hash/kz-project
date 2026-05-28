import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
  formatPrice,
} from '@/lib/catalog';
import { ProductCard } from '@/components/ProductCard';
import { ProductGallery } from '@/components/ProductGallery';
import { ProductActions } from '@/components/ProductActions';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.meta_title,
    description: product.meta_description,
    openGraph: {
      title: product.name,
      description: product.description_short,
      images: product.main_image ? [product.main_image] : [],
    },
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  // Schema.org Product
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description_short,
    sku: product.sku,
    brand: { '@type': 'Brand', name: 'Garmin' },
    offers: {
      '@type': 'Offer',
      url: `https://gpsstore.kz/product/${product.slug}`,
      priceCurrency: 'KZT',
      price: product.price_kzt,
      availability: product.in_stock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <div className="container-wide py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <nav className="text-sm text-ink-500 mb-6">
        <Link href="/" className="hover:text-ink-900">Главная</Link> /{' '}
        <Link href="/catalog" className="hover:text-ink-900">Каталог</Link> /{' '}
        <Link
          href={`/catalog/${product.category}`}
          className="hover:text-ink-900"
        >
          {product.category_name}
        </Link>{' '}
        / <span className="text-ink-900">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 mb-16">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs uppercase tracking-wide text-ink-500">
              {product.subcategory}
            </span>
            {product.is_new && <span className="badge-new">Новинка</span>}
            {product.is_top && <span className="badge-top">Хит</span>}
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            {product.name}
          </h1>
          <p className="text-sm text-ink-500 mb-6">Артикул: {product.sku}</p>

          <div className="flex items-baseline gap-3 mb-2">
            <span className="font-display text-4xl font-semibold">
              {formatPrice(product.price_kzt)}
            </span>
            {product.old_price_kzt && (
              <span className="text-xl text-ink-400 line-through">
                {formatPrice(product.old_price_kzt)}
              </span>
            )}
            {product.discount_percent > 0 && (
              <span className="badge-sale">−{product.discount_percent}%</span>
            )}
          </div>
          {product.in_stock ? (
            <p className="text-sm text-green-600 mb-6">● В наличии</p>
          ) : (
            <p className="text-sm text-ink-500 mb-6">Нет в наличии</p>
          )}

          <ProductActions product={product} />

          <div className="mt-8 p-4 bg-ink-50 rounded-xl space-y-2 text-sm">
            <p>📦 Доставка по Алматы — в день заказа</p>
            <p>🚚 По Казахстану — 2–5 дней</p>
            <p>🛡 Гарантия магазина — 1 год</p>
            <p>💳 Рассрочка Kaspi 0-0-12 доступна</p>
          </div>
        </div>
      </div>

      {/* Description & Specs */}
      <div className="grid md:grid-cols-3 gap-10 mb-16">
        <div className="md:col-span-2">
          <h2 className="font-display text-2xl font-semibold mb-4">Описание</h2>
          <div className="prose prose-ink max-w-none">
            {product.description_full.split('\n').map((para, i) => (
              <p key={i} className="mb-4 text-ink-700 leading-relaxed whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>
        </div>
        <aside>
          <h2 className="font-display text-2xl font-semibold mb-4">Характеристики</h2>
          {product.specs.length > 0 ? (
            <dl className="border-t border-ink-100">
              {product.specs.slice(0, 30).map((spec, i) => (
                <div
                  key={i}
                  className="flex justify-between gap-4 py-2.5 border-b border-ink-100 text-sm"
                >
                  <dt className="text-ink-500">{spec.key}</dt>
                  <dd className="text-right font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-ink-500">Уточняйте у менеджера</p>
          )}
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Похожие товары
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12">
        <Link
          href={`/catalog/${product.category}`}
          className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          Назад в {product.category_name}
        </Link>
      </div>
    </div>
  );
}
