import { Link } from "react-router-dom";
import { ArrowRight, Cookie, Heart, Sparkles, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { CTABanner } from "@/components/CTABanner";
import { products } from "@/data/products";
import heroImg from "@/assets/hero-cookies-tray.jpg";
import bakerImg from "@/assets/antonio-piping-thing.png";

const Home = () => {
  const featured = [products[0], products[4], products[6], products[8]]; // cookie, cupcake, cake, macaron
  const testimonials = [
    { name: "Marisa T.", text: "The Biscoff cookie ruined every other cookie for me. Worth it.", role: "Wedding client" },
    { name: "Devon R.", text: "Tony catered our office launch — every box came back empty in 15 minutes.", role: "Local business" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-warm">
        <div className="grain absolute inset-0 opacity-70" />
        <div className="container relative grid gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-8 md:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-cream/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
              <Sparkles className="h-3.5 w-3.5" /> Small-batch · Hand-rolled
            </span>
            <h1 className="mt-6 font-display text-5xl text-balance text-primary md:text-7xl lg:text-[5.5rem] lg:leading-[0.95]">
              Homemade Desserts <em className="text-accent not-italic">Crafted with Care</em>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              From gourmet cookies and cheesecakes to custom cakes and seasonal treats, Tony's Sweet Shop brings fresh-baked sweetness to your home.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="caramel" size="xl">
                <Link to="/order">Order Now <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="cream" size="xl">
                <Link to="/menu">Browse the menu</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5 text-accent">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <span><strong className="text-primary">500+</strong> happy regulars</span>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-accent/20 blur-2xl" />
            <img
              src={heroImg}
              alt="Assortment of gourmet cookies from Tony's Bakery"
              width={1600}
              height={1100}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-warm"
            />
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-card p-4 shadow-warm md:flex md:items-center md:gap-3 animate-float-slow">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-caramel text-accent-foreground">
                <Cookie className="h-6 w-6" />
              </div>
              <div className="leading-tight">
                <p className="font-display text-lg text-primary">Baked today</p>
                <p className="text-xs text-muted-foreground">Fresh batch every morning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY STRIP */}
      <section className="container grid gap-12 py-20 md:grid-cols-2 md:items-center">
        <div className="relative">
          <img
            src={bakerImg}
            alt="Baker kneading dough by hand"
            loading="lazy"
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-warm"
          />
          <div className="absolute -right-4 -top-4 hidden rotate-3 rounded-2xl bg-cocoa px-5 py-3 text-cream shadow-warm md:block">
            <p className="font-display text-lg leading-tight">Since 2023</p>
            <p className="text-xs text-cream/70">Hand-rolled, every batch</p>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Our Story</p>
          <h2 className="mt-3 font-display text-4xl text-balance text-primary md:text-5xl">
            One baker, real butter, and a lot of stubborn patience.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Tony's started in a home oven with a single chocolate-chip recipe and a long line of
            neighbors at the door. Today we still hand-roll every cookie, weigh every dough ball,
            and refuse to use anything we wouldn't feed our own family.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "100%", v: "Real butter" },
              { k: "0", v: "Preservatives" },
              { k: "Daily", v: "Fresh batches" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-border bg-card p-4 text-center">
                <p className="font-display text-2xl text-accent">{s.k}</p>
                <p className="text-xs text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="default" className="mt-8 rounded-full">
            <Link to="/about">Read our story <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container py-20">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">The Lineup</p>
            <h2 className="mt-2 font-display text-4xl text-balance text-primary md:text-5xl">
              Today's featured bakes
            </h2>
          </div>
          <Link to="/menu" className="group inline-flex items-center gap-2 font-semibold text-accent">
            View full menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary py-20">
        <div className="container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Heart className="mx-auto h-6 w-6 text-accent" />
            <h2 className="mt-3 font-display text-4xl text-balance text-primary md:text-5xl">
              Loved by the neighborhood
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="relative rounded-3xl bg-card p-8 shadow-soft">
                <Quote className="h-7 w-7 text-accent/40" />
                <blockquote className="mt-3 text-lg text-primary">"{t.text}"</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold text-primary">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Home;
