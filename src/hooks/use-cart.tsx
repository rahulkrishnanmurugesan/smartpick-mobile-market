import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { addItem, cartCount, cartTotal, setQuantity, type CartItem } from "@/lib/cart";
import type { Product } from "@/lib/products";

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product) => void;
  setQty: (productId: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: cartCount(items),
      total: cartTotal(items),
      add: (product) => setItems((prev) => addItem(prev, product)),
      setQty: (productId, quantity) => setItems((prev) => setQuantity(prev, productId, quantity)),
      clear: () => setItems([]),
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
