import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Truck, ShieldCheck, CreditCard, Headphones } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { getCategories, getTopProducts, getNewProducts } from '@/lib/catalog';

export default function HomePage() {
  const categories = getCategories();
  const topProducts = getTopProducts(8);
  const newProducts = getNewProducts(8);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-ink-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-700 rounded-full blur-3xl" />
        </div>
        <div className="relative container-wide py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-brand-400 mb-6">
              <span className="w-8 h-px bg-brand-400" />
              Garmin в Казахстане
            </p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight mb-6">
              Часы, которые{' '}
              <span className="text-brand-400">не сдаются</span>
            </h1>
            <p className="text-lg text-ink-300 mb-8 max-w-lg leading-relaxed">
              Спортивные часы, велокомпьютеры, эхолоты и навигаторы Garmin —
              доставка по всей стране, гарантия магазина.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/catalog" className="btn-primary">
                Смотреть каталог <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/catalog/chasy"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-ink-700 hover:bg-white hover:text-ink-900 transition"
              >
                Спортивные часы
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* USP */}
      <section className="border-b border-ink-100">
        <div className="container-wide grid grid-cols-2 md:grid-cols-4 gap-px bg-ink-100">
          {[
            { icon: Truck, label: 'Доставка по РК', sub: 'От 1 дня' },
            { icon: ShieldCheck, label: 'Гарантия 1 год', sub: 'От магазина' },
            { icon: CreditCard, label: 'Kaspi рассрочка', sub: '0-0-12' },
            { icon: Headphones, label: 'Поддержка', sub: 'Telegram, WhatsApp' },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 flex flex-col items-center text-center"
            >
              <item.icon className="w-6 h-6 text-brand-500 mb-2" />
              <p className="font-semibold text-sm">{item.label}</p>
              <p className="text-xs text-ink-500 mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
                Категории
              </h2>
              <p className="text-ink-500 mt-2">
                Выберите по своему виду спорта
              </p>
            </div>
            <Link
              href="/catalog"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium hover:text-brand-600 transition"
            >
              Все товары <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.slug}
                href={`/catalog/${cat.slug}`}
                className={`group relative p-6 rounded-2xl bg-ink-50 hover:bg-ink-900 hover:text-white transition-all duration-300 ${
                  i === 0 ? 'md:col-span-2 md:row-span-2 bg-brand-500 text-white hover:bg-brand-600' : ''
                }`}
              >
                <div className="flex flex-col h-full justify-between gap-8">
                  <div>
                    <h3 className={`font-display font-semibold tracking-tight ${i === 0 ? 'text-3xl md:text-4xl' : 'text-xl'}`}>
                      {cat.name}
                    </h3>
                    <p className={`text-sm mt-1 ${i === 0 ? 'text-brand-100' : 'opacity-60'}`}>
                      {cat.count} товаров
                    </p>
                  </div>
                  <ArrowRight className={`w-5 h-5 group-hover:translate-x-1 transition ${i === 0 ? '' : 'opacity-60 group-hover:opacity-100'}`} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top products */}
      {topProducts.length > 0 && (
        <section className="py-20 bg-ink-50/50">
          <div className="container-wide">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-brand-500 mb-2">
                  Хиты продаж
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
                  Что покупают сейчас
                </h2>
              </div>
              <Link
                href="/catalog"
                className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium hover:text-brand-600 transition"
              >
                Смотреть все <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {topProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New products */}
      {newProducts.length > 0 && (
        <section className="py-20">
          <div className="container-wide">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-brand-500 mb-2">
                  Новинки
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
                  Только из коробки
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {newProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About teaser */}
      <section className="py-20 bg-ink-900 text-white">
        <div className="container-wide grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-medium tracking-wide uppercase text-brand-400 mb-4">
              О нас
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              Знаем Garmin лучше, чем себя
            </h2>
            <p className="text-ink-300 mb-6 leading-relaxed">
              Мы любим эти железки. И знаем, какие часы выдержат марафон в Чарыне,
              какой эхолот возьмёт окуня на Капчагае, и какой велокомпьютер не подведёт
              на спуске с Шымбулака. Поможем выбрать, расскажем что к чему — и доставим.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { num: '5', label: 'лет на рынке' },
                { num: '10K+', label: 'клиентов' },
                { num: '300+', label: 'моделей' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-semibold text-brand-400">
                    {s.num}
                  </div>
                  <div className="text-xs text-ink-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 hover:text-brand-300 transition"
            >
              Подробнее о нас <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-ink-800 flex items-center justify-center text-ink-600">
            <span className="text-sm">Фото магазина / команды</span>
          </div>
        </div>
      </section>
    </>
  );
}
