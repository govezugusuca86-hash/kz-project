import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Гарантия и возврат',
};

export default function WarrantyPage() {
  return (
    <div className="container-wide py-16 max-w-3xl">
      <h1 className="font-display text-4xl font-semibold tracking-tight mb-8">
        Гарантия и возврат
      </h1>

      <section className="mb-12">
        <h2 className="font-display text-2xl font-semibold mb-4">Гарантия</h2>
        <p className="text-ink-700 mb-4">
          На все товары распространяется <strong>гарантия магазина 1 год</strong>.
          Это собственная гарантия GPS Store, а не официальная гарантия производителя Garmin —
          мы работаем по схеме параллельного импорта и не имеем доступа к авторизованным
          сервисным центрам Garmin в РК.
        </p>
        <p className="text-ink-700 mb-4">
          В рамках гарантии мы:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-ink-700">
          <li>Принимаем устройство для диагностики</li>
          <li>Бесплатно ремонтируем или заменяем при выявлении заводского брака</li>
          <li>Возвращаем деньги, если ремонт невозможен</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold mb-4">Возврат</h2>
        <p className="text-ink-700 mb-4">
          В соответствии с Законом РК «О защите прав потребителей», вы можете вернуть товар
          в течение <strong>14 дней</strong> с момента получения, если он не использовался,
          сохранён товарный вид, упаковка и комплектация.
        </p>
        <p className="text-ink-700">
          Для возврата свяжитесь с нами по телефону +7 700 000 00 00 или в Telegram.
        </p>
      </section>
    </div>
  );
}
