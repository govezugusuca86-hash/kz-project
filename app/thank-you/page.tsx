import Link from 'next/link';
import { Check } from 'lucide-react';

interface PageProps {
  searchParams: { order?: string };
}

export default function ThankYouPage({ searchParams }: PageProps) {
  return (
    <div className="container-wide py-20 text-center max-w-xl mx-auto">
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
        <Check className="w-10 h-10 text-green-600" />
      </div>
      <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
        Заказ принят
      </h1>
      {searchParams.order && (
        <p className="text-ink-600 mb-2">
          Номер заказа:{' '}
          <span className="font-mono font-semibold">{searchParams.order}</span>
        </p>
      )}
      <p className="text-ink-500 mb-8">
        Мы свяжемся с вами в течение 15 минут для подтверждения и уточнения деталей доставки.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/catalog" className="btn-secondary">
          Продолжить покупки
        </Link>
        <a href="https://t.me/" className="btn-primary">
          Написать в Telegram
        </a>
      </div>
    </div>
  );
}
