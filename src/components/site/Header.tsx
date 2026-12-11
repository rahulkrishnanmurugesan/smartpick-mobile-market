import { Link } from "@tanstack/react-router";
import { ShoppingCart, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";

const links = [
  { hash: "home", label: "Home" },
  { hash: "products", label: "Products" },
  { hash: "contact", label: "Contact" },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-foreground">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-elegant">
        <Smartphone className="size-5" aria-hidden="true" />
      </span>
      Mobile<span className="-ml-2 text-primary">Mart</span>
    </span>
  );
}

export function Header({ onOpenCart }: { onOpenCart: () => void }) {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" hash="home" aria-label="MobileMart home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="hidden rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:inline-flex"
            >
              {link.label}
            </Link>
          ))}
          <Button onClick={onOpenCart} className="relative ml-1 rounded-full" aria-label={`Cart, ${count} items`}>
            <ShoppingCart aria-hidden="true" />
            Cart
            <span
              data-testid="cart-count"
              className="flex min-w-5 items-center justify-center rounded-full bg-primary-foreground px-1.5 text-xs font-bold text-primary"
            >
              {count}
            </span>
          </Button>
        </nav>
      </div>

      <nav aria-label="Sections" className="flex justify-center gap-1 border-t border-border px-4 py-1.5 sm:hidden">
        {links.map((link) => (
          <Link
            key={link.hash}
            to="/"
            hash={link.hash}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
