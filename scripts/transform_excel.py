"""
Трансформация Excel-каталога Garmin → products.json для сайта.
Запуск: python scripts/transform_excel.py <input.xlsx> <output.json>
"""
import json
import re
import sys
import unicodedata
from pathlib import Path
import pandas as pd

# Курс RUB → KZT (обновляйте вручную при изменении)
RUB_TO_KZT = 5.6

# Маппинг русских категорий в slug + английский ключ
CATEGORY_MAP = {
    "Спортивные часы": {"slug": "chasy", "name": "Часы"},
    "Велокомпьютеры": {"slug": "velokompyutery", "name": "Велокомпьютеры"},
    "Эхолоты": {"slug": "ekholoty", "name": "Эхолоты"},
    "GPS навигаторы": {"slug": "navigatory", "name": "GPS навигаторы"},
    "Дайвинг компьютеры": {"slug": "dayving", "name": "Дайвинг-компьютеры"},
    "Охота и дрессировка": {"slug": "ohota", "name": "Охота и дрессировка"},
    "Пульсометры": {"slug": "pulsometry", "name": "Пульсометры"},
}

# Известные бренд-линейки Garmin для определения subcategory
BRAND_LINES = [
    "Fenix", "Forerunner", "Edge", "Instinct", "Venu", "Vivoactive",
    "Vivomove", "Vivosmart", "Tactix", "Enduro", "Epix", "MARQ",
    "Approach", "Quatix", "Descent", "Striker", "Echomap", "GPSMAP",
    "Etrex", "Montana", "Alpha", "Pro", "Lily", "Swim", "Vivofit",
    "Edge Explore", "Garmin Pay"
]


def transliterate_ru(text: str) -> str:
    """Транслитерация русского в латиницу для slug."""
    table = {
        'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh',
        'з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o',
        'п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'ts',
        'ч':'ch','ш':'sh','щ':'sch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'
    }
    result = ''.join(table.get(ch.lower(), ch) for ch in text)
    return result


def slugify(text: str) -> str:
    """Преобразование строки в URL-slug."""
    text = transliterate_ru(text)
    text = unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode('ascii')
    text = re.sub(r'[^a-zA-Z0-9\s-]', '', text).strip().lower()
    text = re.sub(r'[-\s]+', '-', text)
    return text


def detect_brand_line(name: str) -> str:
    """Определение бренд-линейки из названия товара."""
    for line in BRAND_LINES:
        if line.lower() in name.lower():
            return line
    return "Other"


def parse_specs(specs_text: str) -> list:
    """Парсинг характеристик 'Ключ: значение\\n' в список объектов."""
    if not isinstance(specs_text, str):
        return []
    result = []
    for line in specs_text.split('\n'):
        line = line.strip()
        if ':' in line:
            key, _, value = line.partition(':')
            key = key.strip()
            value = value.strip()
            if key and value:
                result.append({"key": key, "value": value})
    return result


def parse_images(images_text: str) -> list:
    """Парсинг URL-ов изображений (разделены \\n)."""
    if not isinstance(images_text, str):
        return []
    urls = [u.strip() for u in images_text.split('\n') if u.strip().startswith('http')]
    return urls


def clean_description(desc: str) -> str:
    """Очистка описания от мусорных переносов."""
    if not isinstance(desc, str):
        return ""
    desc = desc.replace('\\n', '\n')
    # Убираем избыточные пустые строки
    desc = re.sub(r'\n{3,}', '\n\n', desc)
    return desc.strip()


def short_description(desc: str, limit: int = 200) -> str:
    """Короткое описание для карточек."""
    desc = clean_description(desc)
    # Берём первый абзац
    first_para = desc.split('\n')[0] if desc else ""
    if len(first_para) <= limit:
        return first_para
    return first_para[:limit].rsplit(' ', 1)[0] + '...'


def transform(input_path: str, output_path: str):
    df = pd.read_excel(input_path)
    print(f"Загружено товаров: {len(df)}")

    products = []
    slugs_used = set()

    for _, row in df.iterrows():
        # Цена: RUB → KZT, округление до сотен
        price_rub = float(row['Цена']) if pd.notna(row['Цена']) else 0
        old_price_rub = float(row['Старая цена']) if pd.notna(row['Старая цена']) else 0
        price_kzt = round(price_rub * RUB_TO_KZT / 100) * 100
        old_price_kzt = round(old_price_rub * RUB_TO_KZT / 100) * 100 if old_price_rub > 0 else None

        name = str(row['Название']).strip()
        category_ru = str(row['Категория']).strip()
        category_info = CATEGORY_MAP.get(category_ru, {"slug": "other", "name": category_ru})

        # Slug: транслитерация имени + ID для уникальности
        base_slug = slugify(name)
        slug = base_slug
        counter = 1
        while slug in slugs_used:
            counter += 1
            slug = f"{base_slug}-{counter}"
        slugs_used.add(slug)

        # SKU: используем ID из Excel
        sku = f"GRM-{row['ID']}"

        # Скидка
        has_discount = old_price_kzt is not None and old_price_kzt > price_kzt
        discount_percent = round((1 - price_kzt / old_price_kzt) * 100) if has_discount else 0

        # Stock: симулируем (в Excel везде "Да", без количества)
        in_stock = str(row['В наличии']).strip().lower() in ('да', 'yes', 'true')

        # is_top определим после цикла (по топ-N дорогих)
        is_top = False
        is_new = any(model in name for model in ['Fenix 8', 'Forerunner 970', 'Forerunner 570', 'Edge 1050', 'Instinct 3', 'Venu 3', 'Vivoactive 6'])

        description = clean_description(row['Описание'])
        specs = parse_specs(row['Характеристики'])
        images = parse_images(row['Фото'])

        product = {
            "id": int(row['ID']),
            "sku": sku,
            "slug": slug,
            "name": name,
            "category": category_info["slug"],
            "category_name": category_info["name"],
            "subcategory": detect_brand_line(name),
            "price_kzt": int(price_kzt),
            "old_price_kzt": int(old_price_kzt) if old_price_kzt else None,
            "discount_percent": discount_percent,
            "currency": "KZT",
            "in_stock": in_stock,
            "stock_qty": 5 if in_stock else 0,  # симуляция
            "is_top": is_top,
            "is_new": is_new,
            "description_short": short_description(description),
            "description_full": description,
            "specs": specs,
            "images": images,
            "main_image": images[0] if images else None,
            "meta_title": f"{name} — купить в Казахстане",
            "meta_description": short_description(description, 160),
            "source_url": str(row['URL']) if pd.notna(row['URL']) else None,
        }
        products.append(product)

    # Назначаем is_top = топ-24 по цене (по 3-4 на категорию)
    by_category = {}
    for p in products:
        by_category.setdefault(p['category'], []).append(p)
    for cat_products in by_category.values():
        # сортируем по цене и берём верхние 4 в качестве "топов"
        cat_sorted = sorted(cat_products, key=lambda x: x['price_kzt'], reverse=True)
        for p in cat_sorted[:4]:
            p['is_top'] = True

    # Категории (агрегат для меню)
    categories = []
    for ru_name, info in CATEGORY_MAP.items():
        count = sum(1 for p in products if p['category'] == info['slug'])
        if count > 0:
            categories.append({
                "slug": info['slug'],
                "name": info['name'],
                "count": count
            })

    output = {
        "meta": {
            "currency": "KZT",
            "exchange_rate_rub_kzt": RUB_TO_KZT,
            "total_products": len(products),
            "categories_count": len(categories),
        },
        "categories": categories,
        "products": products,
    }

    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    print(f"✓ Сохранено: {output_path}")
    print(f"  Товаров: {len(products)}")
    print(f"  Категорий: {len(categories)}")
    print(f"  С изображениями: {sum(1 for p in products if p['images'])}")
    print(f"  Со скидкой: {sum(1 for p in products if p['discount_percent'] > 0)}")
    print(f"  В топе: {sum(1 for p in products if p['is_top'])}")
    print(f"  Новинок: {sum(1 for p in products if p['is_new'])}")


if __name__ == "__main__":
    input_file = sys.argv[1] if len(sys.argv) > 1 else "Garmin.xlsx"
    output_file = sys.argv[2] if len(sys.argv) > 2 else "data/products.json"
    transform(input_file, output_file)
