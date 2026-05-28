import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Доставка и оплата',
};

export default function DeliveryPage() {
  return (
    <div className="container-wide py-16 max-w-3xl">
      <h1 className="font-display text-4xl font-semibold tracking-tight mb-8">
        Доставка и оплата
      </h1>

      <section className="mb-12">
        <h2 className="font-display text-2xl font-semibold mb-4">Доставка</h2>
        <div className="space-y-4 text-ink-700">
          <p><strong>Алматы:</strong> курьер в течение дня заказа (если оформлен до 16:00), 1500 ₸. Бесплатно при заказе от 100 000 ₸.</p>
          <p><strong>Астана:</strong> курьер 1500 ₸, доставка на следующий день.</p>
          <p><strong>Регионы РК:</strong> СДЭК или Казпочта, 2–5 дней. Стоимость рассчитывается автоматически.</p>
          <p><strong>Самовывоз:</strong> из офиса в Алматы, бесплатно.</p>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold mb-4">Оплата</h2>
        <div className="space-y-4 text-ink-700">
          <p><strong>Kaspi Pay / Kaspi QR</strong> — оплата по QR-коду в Kaspi.kz.</p>
          <p><strong>Картой онлайн</strong> — Visa, Mastercard. Безопасная оплата через эквайринг Halyk Bank.</p>
          <p><strong>Рассрочка Kaspi 0-0-12</strong> — доступна для товаров от 50 000 ₸.</p>
          <p><strong>При получении</strong> — наличными курьеру или в отделении СДЭК.</p>
        </div>
      </section>
    </div>
  );
}
