import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-wide py-32 text-center">
      <p className="font-display text-8xl font-semibold text-brand-500 mb-4">404</p>
      <h1 className="font-display text-3xl font-semibold tracking-tight mb-3">
        Страница не найдена
      </h1>
      <p className="text-ink-500 mb-8">
        Возможно, ссылка устарела или страница была удалена.
      </p>
      <Link href="/" className="btn-primary">
        На главную
      </Link>
    </div>
  );
}
