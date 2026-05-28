import { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Контакты',
};

export default function ContactsPage() {
  return (
    <div className="container-wide py-16 max-w-4xl">
      <h1 className="font-display text-4xl font-semibold tracking-tight mb-8">
        Контакты
      </h1>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex gap-3">
            <Phone className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Телефон</p>
              <a href="tel:+77000000000" className="text-ink-600 hover:text-brand-600">
                +7 700 000 00 00
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <Mail className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Email</p>
              <a href="mailto:hello@gpsstore.kz" className="text-ink-600 hover:text-brand-600">
                hello@gpsstore.kz
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <MapPin className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Адрес</p>
              <p className="text-ink-600">г. Алматы, ул. Достык 100, офис 5</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Clock className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Часы работы</p>
              <p className="text-ink-600">Пн–Сб: 10:00–20:00<br />Вс: 11:00–18:00</p>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <a
              href="https://t.me/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 text-white rounded-full hover:bg-brand-600 transition"
            >
              <Send className="w-4 h-4" /> Telegram
            </a>
            <a
              href="https://wa.me/77000000000"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="aspect-video bg-ink-100 rounded-2xl flex items-center justify-center text-ink-400">
          Карта 2GIS
        </div>
      </div>
    </div>
  );
}
