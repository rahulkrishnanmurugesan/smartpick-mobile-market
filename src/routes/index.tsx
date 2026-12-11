import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CartSheet } from "@/components/site/CartSheet";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ProductsSection } from "@/components/site/ProductsSection";
import { CartProvider } from "@/hooks/use-cart";
import { productsQueryOptions } from "@/lib/products";

const title = "MobileMart — Smartphones from top brands";
const description =
  "Shop smartphones from Apple, Samsung, OnePlus, Redmi, Vivo and Oppo. Compare price, RAM and storage at MobileMart.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: z.object({ q: z.string().optional() }),
  // Not awaited: the page shows at once and the products section shows its own loading message.
  loader: ({ context }) => {
    void context.queryClient.prefetchQuery(productsQueryOptions());
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Header onOpenCart={() => setCartOpen(true)} />
        <main className="flex-1">
          <Hero />
          <ProductsSection />
          <ContactSection />
        </main>
        <Footer />
        <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
      </div>
    </CartProvider>
  );
}
