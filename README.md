# GPS Store — интернет-магазин Garmin для Казахстана

Next.js 14 (App Router) + TypeScript + Tailwind. Каталог из 302 товаров загружен из вашего Excel.

## Что готово в этой версии (MVP)

- ✅ Главная: hero, USP, категории, топ продаж, новинки, блок «о нас»
- ✅ Каталог: фильтры (категория, линейка, цена, в наличии, со скидкой), сортировка, пагинация «показать ещё»
- ✅ Страницы категорий и подкатегорий (бренд-линеек Garmin)
- ✅ Карточка товара: галерея, табы, характеристики, похожие, Schema.org разметка
- ✅ Корзина (localStorage) + slide-out drawer
- ✅ Checkout с формой и валидацией
- ✅ API-роут `/api/orders` → Telegram + Google Sheets
- ✅ Статика: about, delivery, warranty, contacts, privacy, offer, 404
- ✅ SEO: sitemap.xml, robots.txt, meta-теги, Schema.org Product
- ✅ Адаптив, sticky header, мобильное меню, bottom-sheet фильтры

## Структура

```
garmin-kz/
├── app/                       # Next.js App Router
│   ├── layout.tsx            # Root layout (header, footer, providers)
│   ├── page.tsx              # Главная
│   ├── catalog/              # Каталог + категории
│   ├── product/[slug]/       # Карточка товара
│   ├── cart/                 # Корзина (отдельная страница)
│   ├── checkout/             # Оформление
│   ├── api/orders/           # POST endpoint для заказов
│   ├── thank-you/
│   ├── about|delivery|warranty|contacts|privacy|offer/
│   ├── sitemap.ts
│   └── robots.ts
├── components/               # React-компоненты
│   ├── Header, Footer, ProductCard, CartContext, CartDrawer
│   ├── CatalogGrid, CatalogFilters
│   └── ProductGallery, ProductActions
├── lib/
│   ├── catalog.ts            # API для чтения товаров
│   └── utils.ts
├── data/
│   └── products.json         # Каталог (генерируется из Excel)
├── scripts/
│   └── transform_excel.py    # Excel → products.json
├── types/product.ts
├── tailwind.config.js
├── next.config.js
└── package.json
```

## Локальный запуск

```bash
# 1. Установить зависимости
npm install

# 2. Скопировать .env.example в .env.local и заполнить (опционально для dev)
cp .env.example .env.local

# 3. Запустить dev-сервер
npm run dev
```

Откройте http://localhost:3000

## Обновление каталога

При изменении Excel-файла товаров:

```bash
python3 scripts/transform_excel.py /path/to/Garmin.xlsx data/products.json
```

После запуска `products.json` пересоздастся со всеми товарами.
Чтобы сайт подхватил изменения — закоммитьте файл в Git: Vercel пересоберёт сайт автоматически.

### Курс RUB → KZT

В файле `scripts/transform_excel.py` есть константа `RUB_TO_KZT = 5.6` — меняйте её при изменении курса.

## Деплой на Vercel

1. Создайте репозиторий на GitHub и запушьте код:
   ```bash
   git init
   git add .
   git commit -m "Initial"
   git remote add origin https://github.com/USER/garmin-kz.git
   git push -u origin main
   ```

2. Зайдите на [vercel.com](https://vercel.com), нажмите **New Project** → импортируйте репозиторий.

3. Vercel автоматически определит Next.js. В **Environment Variables** добавьте:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
   - `GOOGLE_SHEETS_WEBHOOK_URL`
   - `NEXT_PUBLIC_SITE_URL` (например `https://gpsstore.kz`)

4. Нажмите **Deploy**. Через 2–3 минуты сайт онлайн.

5. **Домен:** в настройках проекта на Vercel → **Domains** добавьте свой `.kz`-домен. В DNS-настройках регистратора (PS.kz, Hoster.kz) пропишите A-запись и CNAME, которые покажет Vercel. SSL подключится автоматически.

## Telegram-уведомления

1. Откройте [@BotFather](https://t.me/BotFather), создайте бота `/newbot`, получите токен.
2. Напишите боту любое сообщение, чтобы он мог писать вам.
3. Получите свой `chat_id`: напишите [@userinfobot](https://t.me/userinfobot) или откройте `https://api.telegram.org/bot<TOKEN>/getUpdates` после первого сообщения боту.
4. Положите оба значения в `.env.local` и в Environment Variables на Vercel.

## Google Sheets для заказов

См. [`docs/google-sheets.md`](./docs/google-sheets.md) — инструкция по созданию Apps Script-эндпоинта, который пишет заказы в таблицу.

## Что НЕ входит в MVP (запланируйте дальше)

- **Платёжные интеграции:** Kaspi Pay, Halyk эквайринг. Требуют ИП/ТОО и подключения через API. В MVP — приём заявок и оплата вручную через выставленный Kaspi-счёт.
- **Cloudinary CDN.** Сейчас изображения отдаются с `magazin-sportlife.ru` (источник Excel). На проде стоит перенести в Cloudinary и переписать ссылки.
- **Поиск.** Иконка есть, логика — не реализована. Подойдёт fuse.js на клиенте или Algolia.
- **Отзывы.** В ТЗ описаны как отдельный JSON; добавьте при необходимости.
- **Личный кабинет, программа лояльности, блог, многоязычность** — это второй этап.

## Юридический чек-лист перед запуском

- [ ] Зарегистрировать ИП или ТОО в РК
- [ ] Открыть счёт (Kaspi Business / Halyk)
- [ ] Подключить ОФД (Webkassa / Касса24 / Rekassa)
- [ ] Зарегистрироваться оператором ПД на egov.kz
- [ ] Юрист должен проверить тексты `/privacy` и `/offer`
- [ ] **Важно:** домен НЕ должен содержать слово "garmin" (риск претензий по товарному знаку)

## Ключевые цвета

- Акцент: **#00B4D8** (спортивный голубой)
- База: **#0F172A** (тёмный slate)
- Текст: **#1E293B**

Меняются в `tailwind.config.js` → `colors.brand` и `colors.ink`.

## Технический стек

- Next.js 14.2 (App Router, SSG/ISR)
- React 18, TypeScript 5
- Tailwind CSS 3.4 + кастомная тема
- lucide-react (иконки)
- next/image (lazy load + WebP/AVIF)
- Onest font (через next/font/google)
