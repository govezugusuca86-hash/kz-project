import type { Metadata } from 'next';
import { Onest } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartProvider } from '@/components/CartContext';
import './globals.css';

const onest = Onest({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-onest',
});

export const metadata: Metadata = {
  title: {
    default: 'GPS Store · Garmin в Казахстане — часы, навигаторы, эхолоты',
    template: '%s · GPS Store',
  },
  description:
    'Магазин спортивных часов, велокомпьютеров, эхолотов и GPS-навигаторов Garmin в Казахстане. Доставка по Алматы, Астане и регионам. Гарантия магазина.',
  keywords: [
    'Garmin',
    'купить Garmin Казахстан',
    'спортивные часы Алматы',
    'Fenix',
    'Forerunner',
    'эхолот',
    'велокомпьютер',
  ],
  openGraph: {
    type: 'website',
    locale: 'ru_KZ',
    siteName: 'GPS Store',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={onest.variable}>
      <body>
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
