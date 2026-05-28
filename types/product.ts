export interface Spec {
  key: string;
  value: string;
}

export interface Product {
  id: number;
  sku: string;
  slug: string;
  name: string;
  category: string;
  category_name: string;
  subcategory: string;
  price_kzt: number;
  old_price_kzt: number | null;
  discount_percent: number;
  currency: string;
  in_stock: boolean;
  stock_qty: number;
  is_top: boolean;
  is_new: boolean;
  description_short: string;
  description_full: string;
  specs: Spec[];
  images: string[];
  main_image: string | null;
  meta_title: string;
  meta_description: string;
  source_url: string | null;
}

export interface Category {
  slug: string;
  name: string;
  count: number;
}

export interface Catalog {
  meta: {
    currency: string;
    exchange_rate_rub_kzt: number;
    total_products: number;
    categories_count: number;
  };
  categories: Category[];
  products: Product[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
