# Google Sheets для записи заказов

Простой и бесплатный способ собирать заказы — Google Apps Script, превращённый в Web App.

## Шаг 1. Создайте таблицу

1. Откройте [Google Sheets](https://sheets.google.com), создайте новую таблицу «GPS Store — Orders».
2. На листе `Sheet1` сделайте заголовки в первой строке (A1..L1):

```
Дата | OrderID | Имя | Телефон | Email | Город | Адрес | Доставка | Оплата | Товары | Сумма | Комментарий
```

## Шаг 2. Apps Script

1. В таблице: **Extensions → Apps Script**.
2. Вставьте код:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const data = JSON.parse(e.postData.contents);

  const items = (data.items || [])
    .map(i => `${i.name} (${i.quantity} × ${i.price} ₸)`)
    .join('; ');

  sheet.appendRow([
    new Date(),
    data.orderId,
    data.customer.name,
    data.customer.phone,
    data.customer.email || '',
    data.customer.city,
    data.customer.address || '',
    data.customer.delivery,
    data.customer.payment,
    items,
    data.subtotal,
    data.customer.comment || '',
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ok: true}))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Сохраните (💾).
4. **Deploy → New deployment** → Type: **Web app**.
5. Configuration:
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Нажмите **Deploy**, разрешите доступ. Скопируйте полученный URL.
7. Положите URL в `GOOGLE_SHEETS_WEBHOOK_URL` в `.env.local` и Vercel.

## Шаг 3. Проверка

Сделайте тестовый заказ на сайте — строка должна появиться в таблице.

## Когда переходить на полноценную БД

Google Sheets отлично работает до ~100 заказов в день. Дальше:
- **Supabase** — Postgres + готовые таблицы, бесплатный тариф до 500 МБ.
- **Vercel Postgres** — встроено в Vercel, проще в настройке.
- **Notion как CRM** — если уже им пользуетесь.
