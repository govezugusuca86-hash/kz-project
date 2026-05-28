import Link from 'next/link';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-300 mt-20">
      <div className="container-wide py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold">
              G
            </div>
            <span className="font-display text-xl font-semibold text-white">
              GPS Store
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Магазин спортивных часов и навигаторов Garmin в Казахстане.
            Доставка по всей стране, гарантия магазина 1 год.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
            Каталог
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/catalog/chasy" className="hover:text-white transition">
                Часы
              </Link>
            </li>
            <li>
              <Link href="/catalog/velokompyutery" className="hover:text-white transition">
                Велокомпьютеры
              </Link>
            </li>
            <li>
              <Link href="/catalog/ekholoty" className="hover:text-white transition">
                Эхолоты
              </Link>
            </li>
            <li>
              <Link href="/catalog/navigatory" className="hover:text-white transition">
                Навигаторы
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
            Информация
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">О нас</Link></li>
            <li><Link href="/delivery" className="hover:text-white">Доставка и оплата</Link></li>
            <li><Link href="/warranty" className="hover:text-white">Гарантия и возврат</Link></li>
            <li><Link href="/contacts" className="hover:text-white">Контакты</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Конфиденциальность</Link></li>
            <li><Link href="/offer" className="hover:text-white">Публичная оферта</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
            Контакты
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <a href="tel:+77000000000" className="hover:text-white">
                +7 700 000 00 00
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <a href="mailto:hello@gpsstore.kz" className="hover:text-white">
                hello@gpsstore.kz
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>г. Алматы</span>
            </li>
          </ul>
          <div className="flex gap-2 mt-4">
            <a href="https://t.me/" className="p-2 bg-ink-800 hover:bg-brand-500 rounded-lg transition" aria-label="Telegram">
              <Send className="w-4 h-4" />
            </a>
            <a href="https://wa.me/77000000000" className="p-2 bg-ink-800 hover:bg-brand-500 rounded-lg transition" aria-label="WhatsApp">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} GPS Store. Все права защищены.</p>
          <p className="text-ink-500">
            Магазин не является официальным дилером Garmin.
            Все товары проходят проверку. Гарантия от магазина.
          </p>
        </div>
      </div>
    </footer>
  );
}
