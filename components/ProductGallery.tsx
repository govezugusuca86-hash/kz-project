'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const main = images[active];

  if (!main) {
    return (
      <div className="aspect-square bg-ink-50 rounded-2xl flex items-center justify-center text-ink-300">
        Нет фото
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-square bg-ink-50 rounded-2xl overflow-hidden">
        <Image
          src={main}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-8"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.slice(0, 5).map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative aspect-square bg-ink-50 rounded-lg overflow-hidden border-2 transition ${
                i === active ? 'border-brand-500' : 'border-transparent hover:border-ink-200'
              }`}
            >
              <Image
                src={img}
                alt={`${name} — фото ${i + 1}`}
                fill
                sizes="100px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
