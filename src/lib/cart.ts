import type { Product } from "./products";

export type CartItem = { product: Product; quantity: number };

export function addItem(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((i) => i.product.id === product.id);
  if (!existing) return [...items, { product, quantity: 1 }];
  return items.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
}

// A quantity of 0 or less removes the item.
export function setQuantity(items: CartItem[], productId: string, quantity: number): CartItem[] {
  if (quantity <= 0) return items.filter((i) => i.product.id !== productId);
  return items.map((i) => (i.product.id === productId ? { ...i, quantity } : i));
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + (i.product.price ?? 0) * i.quantity, 0);
}
