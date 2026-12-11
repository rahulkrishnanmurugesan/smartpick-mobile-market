import { Suspense, useState } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { CatchBoundary, getRouteApi } from "@tanstack/react-router";
import { AlertCircle, Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { filterProducts, productsQueryOptions } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const route = getRouteApi("/");

function ProductGrid({ search }: { search: string }) {
  const { data: products } = useSuspenseQuery(productsQueryOptions());
  const visible = filterProducts(products, search);

  if (products.length === 0) {
    return (
      <p role="status" className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
        No products found in the store yet.
      </p>
    );
  }

  if (visible.length === 0) {
    return (
      <p role="status" className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
        No phones match “{search.trim()}”. Try another name or brand.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {visible.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function LoadingMessage() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-muted p-12 text-muted-foreground">
      <Loader2 className="size-7 animate-spin text-primary" aria-hidden="true" />
      <p className="font-medium">Loading products…</p>
    </div>
  );
}

function ErrorMessage({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-10 text-center">
      <AlertCircle className="size-7 text-destructive" aria-hidden="true" />
      <p className="font-semibold text-foreground">Sorry, we couldn't load the products.</p>
      <p className="max-w-md text-sm text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
      <Button variant="outline" className="rounded-full" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

export function ProductsSection() {
  const { q } = route.useSearch();
  const navigate = route.useNavigate();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState(q ?? "");

  const onSearch = (value: string) => {
    setSearch(value);
    void navigate({
      to: ".",
      search: (prev) => {
        const { q: _q, ...rest } = prev;
        return value.trim() ? { ...rest, q: value } : rest;
      },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <section id="products" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <h2 className="text-3xl font-extrabold tracking-tight">Our smartphones</h2>
          <p className="mt-2 text-muted-foreground">
            Phones from Apple, Samsung, OnePlus, Redmi, Vivo and Oppo.
          </p>
        </div>
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search by name or brand"
            aria-label="Search products"
            className="h-11 rounded-full bg-background pl-11"
          />
        </div>
      </div>

      <div className="mt-8">
        <CatchBoundary
          getResetKey={() => "products"}
          errorComponent={({ error, reset }) => (
            <ErrorMessage
              error={error}
              onRetry={() => {
                void queryClient.resetQueries({ queryKey: productsQueryOptions().queryKey });
                reset();
              }}
            />
          )}
        >
          <Suspense fallback={<LoadingMessage />}>
            <ProductGrid search={search} />
          </Suspense>
        </CatchBoundary>
      </div>
    </section>
  );
}
