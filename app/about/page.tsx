import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'О нас',
  description: 'Магазин GPS Store — специалисты по Garmin в Казахстане. История, команда, ценности.',
};

export default function AboutPage() {
  return (
    <div className="container-wide py-16 max-w-4xl">
      <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mb-6">
        О нас
      </h1>
      <p className="text-xl text-ink-600 mb-12">
        Мы помогаем людям выбирать спортивную технику Garmin с 2019 года.
      </p>

      <div className="aspect-[16/9] bg-ink-100 rounded-2xl mb-12 flex items-center justify-center text-ink-400">
        Фото магазина / команды
      </div>

      <div className="prose prose-lg max-w-none space-y-6 text-ink-700">
        <p>
          GPS Store — независимый магазин спортивной техники и навигаторов Garmin в Казахстане.
          Мы не являемся официальным дилером — работаем по параллельному импорту, что позволяет
          нам предлагать честные цены и широкий ассортимент моделей, в том числе тех, которые
          не доступны через официальные каналы в РК.
        </p>

        <p>
          Мы сами катаемся на велосипедах, бегаем марафоны, ходим в походы и рыбачим — поэтому
          знаем эту технику не по каталогу. Если вы не уверены, какие часы вам нужны, или
          сомневаетесь между двумя моделями эхолота — напишите, расскажем по-человечески.
        </p>

        <h2 className="font-display text-2xl font-semibold mt-12 mb-4">Что мы гарантируем</h2>

        <ul className="space-y-3">
          <li>
            <strong>Оригинальный товар.</strong> Все часы и устройства — оригинальные, привезённые
            из Европы и США. Серийные номера, оригинальные коробки и комплектация.
          </li>
          <li>
            <strong>Гарантия магазина 1 год.</strong> Возьмём на себя ремонт или замену — без
            переписок с международной поддержкой Garmin.
          </li>
          <li>
            <strong>Доставка по всей стране.</strong> Алматы — в день заказа, регионы — 2–5 дней
            через СДЭК или Казпочту.
          </li>
          <li>
            <strong>Рассрочка через Kaspi.</strong> 0-0-12 на товары от 50 000 ₸.
          </li>
        </ul>

        <h2 className="font-display text-2xl font-semibold mt-12 mb-4">Контакты</h2>
        <p>
          Алматы, ул. Достык 100, офис 5<br />
          Телефон: <a href="tel:+77000000000" className="text-brand-600">+7 700 000 00 00</a><br />
          Email: <a href="mailto:hello@gpsstore.kz" className="text-brand-600">hello@gpsstore.kz</a>
        </p>
      </div>
    </div>
  );
}
