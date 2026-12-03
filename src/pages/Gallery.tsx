import { Helmet } from "react-helmet-async";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import cheesecakeOreo from "@/assets/gallery-cheesecake-oreo.jpg";
import bananaBread from "@/assets/gallery-banana-bread.jpg";
import caramelCake from "@/assets/gallery-caramel-cake.jpg";
import cinnamonRolls from "@/assets/gallery-cinnamon-rolls.jpg";
import smoresCookie from "@/assets/gallery-smores-cookie.jpg";
import berryCake from "@/assets/gallery-berry-cake.jpg";
import marketStand from "@/assets/gallery-market-stand.jpg";

const items = [
  { src: cheesecakeOreo, alt: "Cookies 'n' cream cheesecake topped with Oreos", span: "row-span-2" },
  { src: smoresCookie, alt: "S'mores cookie with toasted marshmallow and graham cracker", span: "" },
  { src: cinnamonRolls, alt: "Tray of fresh cinnamon rolls with cream cheese glaze", span: "" },
  { src: caramelCake, alt: "Chocolate buttercream cake with caramel shards", span: "row-span-2" },
  { src: bananaBread, alt: "Chocolate chip walnut banana bread loaf", span: "" },
  { src: berryCake, alt: "Vanilla cake with fresh berries and whipped cream", span: "" },
  { src: marketStand, alt: "Tony's Sweet Shop market stand display", span: "" },
];

const Gallery = () => (
  <>
    <Helmet>
      <title>Gallery — Tony's Bakery</title>
      <meta name="description" content="See gourmet cookies, cakes, cinnamon rolls and seasonal bakes from Tony's Bakery. A peek inside our oven and pastry case." />
      <link rel="canonical" href="/gallery" />
    </Helmet>
    <PageHeader eyebrow="Gallery" title="A peek inside the oven">
      Real bakes, real days. Updated weekly — follow along on Instagram for the freshest crumbs.
    </PageHeader>

    <section className="container py-16">
      <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[260px] lg:grid-cols-4">
        {items.map((it, i) => (
          <figure
            key={i}
            className={`group relative overflow-hidden rounded-2xl bg-secondary shadow-soft ${it.span}`}
          >
            <img
              src={it.src}
              alt={it.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cocoa/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <figcaption className="absolute bottom-3 left-4 right-4 translate-y-2 text-sm font-medium text-cream opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
              {it.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>

    <CTABanner />
  </>
);

export default Gallery;
