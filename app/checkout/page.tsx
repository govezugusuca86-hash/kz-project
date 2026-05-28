'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import { formatPrice } from '@/lib/catalog';

const CITIES = ['Алматы', 'Астана', 'Шымкент', 'Караганда', 'Актобе', 'Тараз', 'Павлодар', 'Усть-Каменогорск', 'Семей', 'Атырау', 'Костанай', 'Кызылорда', 'Уральск', 'Петропавловск', 'Актау', 'Темиртау', 'Туркестан', 'Другой'];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Алматы',
    address: '',
    delivery: 'courier',
    payment: 'kaspi',
    comment: '',
    agreed: false,
  });

  if (items.length === 0 && !submitting) {
    return (
      <div className="container-wide py-20 text-center">
        <h1 className="font-display text-3xl font-semibold mb-4">Корзина пуста</h1>
        <Link href="/catalog" className="btn-primary">В каталог</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.agreed) {
      setError('Необходимо согласие на обработку персональных данных');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: form,
          items: items.map((i) => ({
            sku: i.product.sku,
            name: i.product.name,
            price: i.product.price_kzt,
            quantity: i.quantity,
          })),
          subtotal,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Ошибка отправки заказа');
      }

      clearCart();
      router.push(`/thank-you?order=${data.orderId}`);
    } catch (err: any) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="container-wide py-10">
      <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-8">
        Оформление заказа
      </h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Contact */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-semibold">Контакты</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Имя и фамилия *"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                required
              />
              <Input
                label="Телефон *"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                placeholder="+7 ___ ___ __ __"
                required
                type="tel"
              />
              <div className="sm:col-span-2">
                <Input
                  label="Email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  type="email"
                />
              </div>
            </div>
          </section>

          {/* Delivery */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-semibold">Доставка</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Select
                label="Город *"
                value={form.city}
                onChange={(v) => setForm({ ...form, city: v })}
                options={CITIES}
              />
              <Input
                label="Адрес"
                value={form.address}
                onChange={(v) => setForm({ ...form, address: v })}
              />
            </div>
            <div className="space-y-2">
              {[
                { id: 'courier', label: 'Курьер по городу', price: 'от 1500 ₸' },
                { id: 'cdek', label: 'СДЭК', price: 'рассчитается' },
                { id: 'kazpost', label: 'Казпочта', price: 'рассчитается' },
                { id: 'pickup', label: 'Самовывоз из офиса', price: 'бесплатно' },
              ].map((opt) => (
                <Radio
                  key={opt.id}
                  name="delivery"
                  value={opt.id}
                  checked={form.delivery === opt.id}
                  onChange={(v) => setForm({ ...form, delivery: v })}
                  label={opt.label}
                  right={opt.price}
                />
              ))}
            </div>
          </section>

          {/* Payment */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-semibold">Оплата</h2>
            <div className="space-y-2">
              {[
                { id: 'kaspi', label: 'Kaspi Pay / QR' },
                { id: 'card', label: 'Картой онлайн (Visa / Mastercard)' },
                { id: 'cash', label: 'При получении' },
                { id: 'installment', label: 'Рассрочка Kaspi 0-0-12' },
              ].map((opt) => (
                <Radio
                  key={opt.id}
                  name="payment"
                  value={opt.id}
                  checked={form.payment === opt.id}
                  onChange={(v) => setForm({ ...form, payment: v })}
                  label={opt.label}
                />
              ))}
            </div>
          </section>

          {/* Comment */}
          <section>
            <label className="block text-sm font-medium mb-2">
              Комментарий к заказу
            </label>
            <textarea
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              rows={3}
              className="w-full px-4 py-2.5 border border-ink-200 rounded-xl text-sm focus:outline-none focus:border-brand-500"
            />
          </section>

          {/* Consent */}
          <label className="flex items-start gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.agreed}
              onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
              className="w-4 h-4 mt-0.5 accent-brand-500"
            />
            <span className="text-ink-700">
              Согласен с{' '}
              <Link href="/privacy" className="underline hover:text-brand-600">
                политикой конфиденциальности
              </Link>{' '}
              и{' '}
              <Link href="/offer" className="underline hover:text-brand-600">
                публичной офертой
              </Link>
            </span>
          </label>

          {error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Summary */}
        <aside>
          <div className="sticky top-24 p-6 bg-ink-50 rounded-2xl">
            <h2 className="font-display text-xl font-semibold mb-4">Ваш заказ</h2>
            <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
              {items.map((i) => (
                <div key={i.product.id} className="flex justify-between text-sm">
                  <span className="line-clamp-1 mr-2">
                    {i.product.name} × {i.quantity}
                  </span>
                  <span className="font-medium whitespace-nowrap">
                    {formatPrice(i.product.price_kzt * i.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-ink-200 flex justify-between font-display text-xl font-semibold mb-6">
              <span>Итого</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full"
            >
              {submitting ? 'Отправляем…' : 'Подтвердить заказ'}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}

// --- form atoms ---

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium mb-2">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-2.5 border border-ink-200 rounded-xl text-sm focus:outline-none focus:border-brand-500"
      />
    </label>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium mb-2">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 border border-ink-200 rounded-xl text-sm focus:outline-none focus:border-brand-500 bg-white"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Radio({
  name,
  value,
  checked,
  onChange,
  label,
  right,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
  label: string;
  right?: string;
}) {
  return (
    <label
      className={`flex items-center justify-between gap-3 p-4 border rounded-xl cursor-pointer transition ${
        checked ? 'border-brand-500 bg-brand-50/50' : 'border-ink-200 hover:border-ink-300'
      }`}
    >
      <div className="flex items-center gap-3">
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={() => onChange(value)}
          className="w-4 h-4 accent-brand-500"
        />
        <span className="text-sm font-medium">{label}</span>
      </div>
      {right && <span className="text-sm text-ink-500">{right}</span>}
    </label>
  );
}
