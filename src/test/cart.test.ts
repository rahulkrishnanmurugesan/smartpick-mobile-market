import { describe, expect, it } from "vitest";
import { addItem, cartCount, cartTotal, setQuantity } from "@/lib/cart";
import { filterProducts, normalizeProduct, type Product } from "@/lib/products";

const phone = (id: string, price: number | null, name = "Phone", brand = "Apple"): Product => ({
  id,
  name,
  brand,
  price,
  ram: "8 GB",
  storage: "128 GB",
  stock: 5,
  image: null,
});

describe("cart", () => {
  it("adding the same phone twice raises its quantity instead of duplicating it", () => {
    const items = addItem(addItem([], phone("1", 50000)), phone("1", 50000));
    expect(items).toHaveLength(1);
    expect(cartCount(items)).toBe(2);
  });

  it("totals price times quantity across items", () => {
    let items = addItem(addItem([], phone("1", 50000)), phone("2", 20000));
    items = setQuantity(items, "2", 3);
    expect(cartTotal(items)).toBe(110000);
  });

  it("removes an item when its quantity drops to zero", () => {
    const items = setQuantity(addItem([], phone("1", 50000)), "1", 0);
    expect(items).toEqual([]);
  });
});

describe("products", () => {
  it("search matches name or brand, ignoring case", () => {
    const list = [phone("1", 1, "Galaxy S24", "Samsung"), phone("2", 1, "iPhone 15", "Apple")];
    expect(filterProducts(list, "galaxy").map((p) => p.id)).toEqual(["1"]);
    expect(filterProducts(list, "APPLE").map((p) => p.id)).toEqual(["2"]);
    expect(filterProducts(list, "  ")).toHaveLength(2);
  });

  it("reads a database row into the fields the shop shows", () => {
    const p = normalizeProduct(
      { id: 7, name: "Redmi Note 13", brand: "Redmi", price: "17999", ram: 8, storage: "256GB", stock: 35, image_url: "https://x/y.png" },
      0,
    );
    expect(p).toEqual({
      id: "7",
      name: "Redmi Note 13",
      brand: "Redmi",
      price: 17999,
      ram: "8 GB",
      storage: "256GB",
      stock: 35,
      image: "https://x/y.png",
    });
  });
});
