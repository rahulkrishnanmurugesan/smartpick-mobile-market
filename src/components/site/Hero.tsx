import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const brands = ["Apple", "Samsung", "OnePlus", "Redmi", "Vivo", "Oppo"];

export function Hero() {
  return (
    <section id="home" className="bg-hero">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-24">
        <div className="min-w-0">
          <p className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Your smartphone store
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Find your next phone at <span className="text-primary">MobileMart</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Compare the latest smartphones from the brands you trust — price, RAM and storage at a
            glance.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="products"
              className={cn(buttonVariants({ size: "lg" }), "rounded-full px-7 shadow-elegant")}
            >
              Shop phones <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/"
              hash="contact"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "rounded-full px-7")}
            >
              Contact us
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Brands">
            {brands.map((brand) => (
              <li
                key={brand}
                className="rounded-full border border-border bg-background px-3 py-1 text-sm font-medium text-foreground"
              >
                {brand}
              </li>
            ))}
          </ul>
        </div>

        {/* Decorative phone drawn with CSS */}
        <div className="relative mx-auto hidden w-full max-w-xs md:block" aria-hidden="true">
          <div className="absolute -inset-6 rounded-full bg-primary-glow/25 blur-3xl" />
          <div className="relative mx-auto aspect-[9/18] w-56 rotate-6 rounded-[2.5rem] border-[6px] border-foreground bg-linear-to-br from-primary to-primary-glow p-4 shadow-elegant">
            <div className="mx-auto h-4 w-16 rounded-full bg-foreground" />
            <div className="mt-8 space-y-3">
              <div className="h-3 w-24 rounded-full bg-primary-foreground/80" />
              <div className="h-3 w-32 rounded-full bg-primary-foreground/50" />
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="aspect-square rounded-2xl bg-primary-foreground/25" />
                <div className="aspect-square rounded-2xl bg-primary-foreground/40" />
                <div className="aspect-square rounded-2xl bg-primary-foreground/40" />
                <div className="aspect-square rounded-2xl bg-primary-foreground/25" />
              </div>
            </div>
          </div>
          <div className="absolute -left-4 top-10 flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 text-sm font-semibold text-card-foreground shadow-elegant">
            <ShieldCheck className="size-4 text-primary" /> Top brands
          </div>
          <div className="absolute -right-2 bottom-12 flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 text-sm font-semibold text-card-foreground shadow-elegant">
            <Truck className="size-4 text-primary" /> Easy to compare
          </div>
        </div>
      </div>
    </section>
  );
}
