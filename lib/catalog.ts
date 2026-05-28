import { Catalog, Product, Category } from '@/types/product';
import catalogData from '@/data/products.json';

const catalog = catalogData as Catalog;

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getCategories(): Category[] {
  return catalog.categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return catalog.categories.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return catalog.products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return catalog.products.filter((p) => p.category === categorySlug);
}

export function getTopProducts(limit = 12): Product[] {
  return catalog.products.filter((p) => p.is_top).slice(0, limit);
}

export function getNewProducts(limit = 8): Product[] {
  return catalog.products.filter((p) => p.is_new).slice(0, limit);
}

export function getRelatedProducts(
  product: Product,
  limit = 6
): Product[] {
  return catalog.products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category ||
          p.subcategory === product.subcategory)
    )
    .slice(0, limit);
}

export function getSubcategories(categorySlug: string): string[] {
  const products = getProductsByCategory(categorySlug);
  const subs = new Set(products.map((p) => p.subcategory));
  return Array.from(subs).sort();
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU').format(price) + ' ₸';
}
