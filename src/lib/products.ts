import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { fallbackPhoto } from "./product-photos";

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number | null;
  ram: string;
  storage: string;
  stock: number | null;
  image: string | null;
};

type Row = Record<string, unknown>;

function pick(row: Row, keys: string[]): unknown {
  for (const key of keys) {
    const value = row[key];
    if (value !== null && value !== undefined && value !== "") return value;
  }
  return undefined;
}

// "8" or 8 -> "8 GB"; "8GB" or "8 GB" stays as written.
function formatSpec(value: unknown): string {
  if (value === undefined) return "—";
  const text = String(value).trim();
  return /^\d+(\.\d+)?$/.test(text) ? `${text} GB` : text;
}

export function normalizeProduct(row: Row, index: number): Product {
  const rawPrice = pick(row, ["price", "price_inr", "amount", "cost"]);
  const price = rawPrice === undefined ? NaN : Number(String(rawPrice).replace(/[^\d.]/g, ""));
  const rawStock = pick(row, ["stock", "quantity", "qty"]);
  const stock = rawStock === undefined ? NaN : Number(rawStock);
  const image = pick(row, ["image_url", "image", "img", "img_url", "photo_url", "thumbnail"]);
  const name = String(pick(row, ["name", "title", "product_name", "model"]) ?? "Unnamed phone");
  return {
    id: String(pick(row, ["id", "product_id"]) ?? index),
    name,
    brand: String(pick(row, ["brand", "company", "manufacturer"]) ?? "Unknown"),
    price: Number.isFinite(price) ? price : null,
    ram: formatSpec(pick(row, ["ram", "ram_gb", "memory"])),
    storage: formatSpec(pick(row, ["storage", "storage_gb", "rom", "internal_storage"])),
    stock: Number.isFinite(stock) ? stock : null,
    image: image === undefined ? fallbackPhoto(name) : String(image),
  };
}

// Reads the active phones from public.products (publishable key; row-level security applies).
export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("brand")
    .order("name");
  if (error) throw new Error(error.message);
  return (data as Row[]).map(normalizeProduct);
}

export const productsQueryOptions = () =>
  queryOptions({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 60_000,
    retry: false,
  });

export function filterProducts(products: Product[], search: string): Product[] {
  const term = search.trim().toLowerCase();
  if (!term) return products;
  return products.filter(
    (p) => p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term),
  );
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number | null): string {
  return price === null ? "Price on request" : inr.format(price);
}
