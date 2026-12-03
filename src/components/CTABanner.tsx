import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTABanner = () => (
  <section className="container my-20">
    <div className="grain relative overflow-hidden rounded-3xl bg-gradient-caramel px-6 py-16 text-center text-accent-foreground shadow-warm md:px-16 md:py-24">
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cream/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-cocoa/30 blur-3xl" />
      <div className="relative mx-auto max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent-foreground/80">Fresh out of the oven</p>
        <h2 className="font-display text-4xl text-balance md:text-6xl">Hungry yet?</h2>
        <p className="mx-auto mt-4 max-w-md text-accent-foreground/90">
          Order ahead for pickup, place a custom request for your event, or just come say hi.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="cocoa" size="lg">
            <Link to="/order">Place a custom order <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="cream" size="lg">
            <Link to="/menu">See the full menu</Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);
