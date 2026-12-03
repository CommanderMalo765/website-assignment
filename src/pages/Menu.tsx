import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { CTABanner } from "@/components/CTABanner";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/data/products";
import { cn } from "@/lib/utils";

const Menu = () => {
  const [active, setActive] = useState<string>("All");
  const filters = ["All", ...categories];
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <Helmet>
        <title>Menu — Tony's Bakery | Gourmet Cookies, Cakes & Macarons</title>
        <meta name="description" content="Browse Tony's Bakery menu: signature stuffed cookies (Chocolate Chip, S'mores, Biscoff, Cookies 'n' Cream), buttercream cupcakes, decadent cakes and cheesecakes, French macarons, and seasonal bakes." />
        <link rel="canonical" href="/menu" />
      </Helmet>
      <PageHeader eyebrow="The Menu" title="What's in the case today">
        Small-batch cookies, cakes, cheesecakes, and macarons — rotated often. Pricing is per piece or per dozen — bulk orders welcome.
      </PageHeader>

      <section className="container py-16">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-medium transition-all",
                active === f
                  ? "border-accent bg-accent text-accent-foreground shadow-soft"
                  : "border-border bg-card text-foreground/70 hover:border-accent hover:text-accent"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted-foreground">
          Prices shown are starting points — final pricing confirmed at checkout. Allergen info
          available on each product card and on our FAQ page.
        </p>

        <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-soft md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Don't see what you're craving?
          </p>
          <h2 className="mt-3 font-display text-3xl text-primary md:text-4xl">
            Ask about a custom bake
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            If a dessert you love isn't on the menu, reach out — chances are I can make it
            (or something even better) for you.
          </p>
          <Button asChild variant="caramel" size="lg" className="mt-6">
            <Link to="/contact">Contact Tony</Link>
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Menu;
