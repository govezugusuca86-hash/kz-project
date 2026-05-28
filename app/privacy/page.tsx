import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Политика конфиденциальности',
};

export default function PrivacyPage() {
  return (
    <div className="container-wide py-16 max-w-3xl prose prose-ink">
      <h1 className="font-display text-4xl font-semibold tracking-tight mb-8">
        Политика конфиденциальности
      </h1>

      <p className="text-ink-500 mb-8">Последнее обновление: 28 мая 2026 г.</p>

      <p>
        Настоящая Политика разработана в соответствии с Законом Республики Казахстан
        «О персональных данных и их защите» и определяет порядок обработки персональных
        данных пользователей сайта GPS Store (далее — Сайт).
      </p>

      <h2 className="font-display text-2xl font-semibold mt-8 mb-4">
        1. Какие данные мы собираем
      </h2>
      <ul>
        <li>Имя, фамилия</li>
        <li>Номер телефона</li>
        <li>Email-адрес (если указали)</li>
        <li>Адрес доставки</li>
        <li>Технические данные: IP-адрес, тип браузера, cookies</li>
      </ul>

      <h2 className="font-display text-2xl font-semibold mt-8 mb-4">
        2. Цели обработки
      </h2>
      <ul>
        <li>Обработка и доставка заказов</li>
        <li>Связь с покупателем по поводу заказа</li>
        <li>Улучшение работы сайта (аналитика)</li>
      </ul>

      <h2 className="font-display text-2xl font-semibold mt-8 mb-4">
        3. Передача третьим лицам
      </h2>
      <p>
        Данные могут передаваться только службам доставки (СДЭК, Казпочта),
        платёжным системам (Kaspi, Halyk Bank) и аналитическим сервисам
        (Google Analytics, Meta Pixel).
      </p>

      <h2 className="font-display text-2xl font-semibold mt-8 mb-4">
        4. Хранение и защита
      </h2>
      <p>
        Данные хранятся на защищённых серверах в течение срока, необходимого
        для выполнения целей обработки, но не более 3 лет с момента последнего заказа.
      </p>

      <h2 className="font-display text-2xl font-semibold mt-8 mb-4">
        5. Ваши права
      </h2>
      <p>
        Вы можете запросить удаление или изменение ваших данных, отозвать согласие,
        написав на hello@gpsstore.kz.
      </p>

      <p className="mt-8 text-sm text-ink-500">
        Настоящая страница содержит шаблонный текст и требует юридической проверки перед запуском.
      </p>
    </div>
  );
}
