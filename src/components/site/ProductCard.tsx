import { useState } from "react";
import { ShoppingCart, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      data-testid="product-card"
      className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground transition-shadow hover:shadow-elegant"
    >
      <div className="flex aspect-square items-center justify-center bg-muted p-6">
        {product.image && !imageFailed ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={400}
            height={400}
            onError={() => setImageFailed(true)}
            className="size-full object-contain"
          />
        ) : (
          <Smartphone className="size-16 text-muted-foreground" aria-label="No image available" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{product.brand}</p>
          <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug">{product.name}</h3>
        </div>

        <dl className="flex flex-wrap gap-2 text-xs">
          <div className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
            <dt className="inline font-medium">RAM: </dt>
            <dd className="inline font-semibold">{product.ram}</dd>
          </div>
          <div className="rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
            <dt className="inline font-medium">Storage: </dt>
            <dd className="inline font-semibold">{product.storage}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-3 pt-1">
          <p className="text-xl font-extrabold">{formatPrice(product.price)}</p>
          <Button
            className="w-full rounded-full"
            onClick={() => {
              add(product);
              toast.success(`${product.name} added to cart`);
            }}
          >
            <ShoppingCart aria-hidden="true" /> Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
