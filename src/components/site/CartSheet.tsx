import { Minus, Plus, ShoppingCart, Smartphone, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/products";

export function CartSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { items, count, total, setQty, clear } = useCart();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5 text-left">
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>
            {count === 0 ? "No items yet" : `${count} ${count === 1 ? "item" : "items"}`}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center text-muted-foreground">
            <ShoppingCart className="size-10" aria-hidden="true" />
            <p>Your cart is empty. Add a phone to get started.</p>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {items.map(({ product, quantity }) => (
                <li key={product.id} data-testid="cart-item" className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-muted p-1.5">
                    {product.image ? (
                      <img src={product.image} alt="" loading="lazy" width={56} height={56} className="size-full object-contain" />
                    ) : (
                      <Smartphone className="size-6 text-muted-foreground" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Button variant="outline" size="icon" className="size-7 rounded-full" aria-label={`Decrease ${product.name}`} onClick={() => setQty(product.id, quantity - 1)}>
                        <Minus />
                      </Button>
                      <span className="w-6 text-center text-sm font-semibold" aria-label="Quantity">{quantity}</span>
                      <Button variant="outline" size="icon" className="size-7 rounded-full" aria-label={`Increase ${product.name}`} onClick={() => setQty(product.id, quantity + 1)}>
                        <Plus />
                      </Button>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground" aria-label={`Remove ${product.name}`} onClick={() => setQty(product.id, 0)}>
                    <Trash2 />
                  </Button>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-border p-5">
              <div className="flex items-center justify-between text-lg font-extrabold">
                <span>Total</span>
                <span data-testid="cart-total">{formatPrice(total)}</span>
              </div>
              <Button variant="outline" className="w-full rounded-full" onClick={clear}>
                Clear cart
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
