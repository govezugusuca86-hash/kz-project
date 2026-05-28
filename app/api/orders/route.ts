import { NextResponse } from 'next/server';

/**
 * POST /api/orders
 * Принимает заказ, отправляет уведомление в Telegram, пишет в Google Sheets.
 *
 * Environment variables (.env.local):
 *   TELEGRAM_BOT_TOKEN — токен бота (получить у @BotFather)
 *   TELEGRAM_CHAT_ID — ID чата/канала владельца
 *   GOOGLE_SHEETS_WEBHOOK_URL — URL Google Apps Script для записи в таблицу
 */

interface OrderPayload {
  customer: {
    name: string;
    phone: string;
    email?: string;
    city: string;
    address?: string;
    delivery: string;
    payment: string;
    comment?: string;
  };
  items: Array<{
    sku: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
}

const DELIVERY_LABELS: Record<string, string> = {
  courier: 'Курьер',
  cdek: 'СДЭК',
  kazpost: 'Казпочта',
  pickup: 'Самовывоз',
};

const PAYMENT_LABELS: Record<string, string> = {
  kaspi: 'Kaspi Pay',
  card: 'Карта онлайн',
  cash: 'При получении',
  installment: 'Рассрочка Kaspi',
};

function formatTelegramMessage(order: OrderPayload, orderId: string): string {
  const itemsText = order.items
    .map(
      (i) =>
        `• ${i.name} — ${i.quantity} шт × ${i.price.toLocaleString('ru-RU')} ₸`
    )
    .join('\n');

  return `🛒 *Новый заказ #${orderId}*

👤 *Клиент*
${order.customer.name}
${order.customer.phone}
${order.customer.email || '—'}

📍 *Доставка*
${order.customer.city}${order.customer.address ? `, ${order.customer.address}` : ''}
Способ: ${DELIVERY_LABELS[order.customer.delivery] || order.customer.delivery}

💳 *Оплата*
${PAYMENT_LABELS[order.customer.payment] || order.customer.payment}

📦 *Товары*
${itemsText}

💰 *Итого: ${order.subtotal.toLocaleString('ru-RU')} ₸*

${order.customer.comment ? `📝 ${order.customer.comment}` : ''}`;
}

async function notifyTelegram(message: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn('Telegram credentials not configured — skipping notification');
    return;
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: 'Markdown',
    }),
  });

  if (!res.ok) {
    const txt = await res.text();
    console.error('Telegram send failed:', txt);
  }
}

async function pushToSheets(order: OrderPayload, orderId: string): Promise<void> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('Google Sheets webhook not configured');
    return;
  }

  await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      orderId,
      timestamp: new Date().toISOString(),
      ...order,
    }),
  }).catch((e) => console.error('Sheets push failed:', e));
}

export async function POST(request: Request) {
  try {
    const body: OrderPayload = await request.json();

    // Минимальная валидация
    if (!body.customer?.name || !body.customer?.phone || !body.items?.length) {
      return NextResponse.json(
        { error: 'Не заполнены обязательные поля' },
        { status: 400 }
      );
    }

    // Generate order ID
    const orderId = Date.now().toString(36).toUpperCase();

    // Отправляем уведомления параллельно, не блокируя ответ
    const message = formatTelegramMessage(body, orderId);

    await Promise.allSettled([
      notifyTelegram(message),
      pushToSheets(body, orderId),
    ]);

    return NextResponse.json({ ok: true, orderId });
  } catch (e: any) {
    console.error('Order error:', e);
    return NextResponse.json(
      { error: 'Ошибка обработки заказа' },
      { status: 500 }
    );
  }
}
