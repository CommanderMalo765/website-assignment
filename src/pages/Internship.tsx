import { Helmet } from "react-helmet-async";
import { PageHeader } from "@/components/PageHeader";

const Internship = () => <>
  <Helmet><title>Internship — Tony's Sweet Shop</title><meta name="description" content="Learn about La Strada Bakery Ltd. in Woodbridge, Ontario." /></Helmet>
  <PageHeader eyebrow="Portfolio" title="Internship">A description of La Strada Bakery Ltd.</PageHeader>
  <section className="container max-w-5xl py-14 md:py-20">
    <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"><img src="/images/la-strada-bakery-reference.webp" alt="La Strada Bakery website showing its address and contact information" className="h-full min-h-64 w-full object-cover" /></div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Woodbridge, Ontario</p>
        <h2 className="mb-5 font-display text-3xl text-primary md:text-4xl">La Strada Bakery Ltd.</h2>
        <p className="mb-4 leading-7 text-muted-foreground">La Strada Bakery is a family bakery with a baking tradition dating back to 1961. The bakery highlights its commitment to quality ingredients and freshly prepared products, including breads, pastries, cakes, and other baked goods.</p>
        <p className="mb-6 leading-7 text-muted-foreground">Located in Woodbridge, Ontario, La Strada offers a range of baked goods for everyday enjoyment and special occasions, combining traditional baking values with a variety of sweet and savoury choices.</p>
        <div className="border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
          <p><strong className="text-foreground">Address:</strong> 830 Rowntree Dairy Rd, Unit 7, Woodbridge, ON L4L 5V2</p>
          <p><strong className="text-foreground">Phone:</strong> 905-264-3111</p>
          <a className="mt-2 inline-block font-semibold text-accent underline-offset-4 hover:underline" href="https://lastradabakery.com/" target="_blank" rel="noreferrer">Visit La Strada Bakery's website</a>
        </div>
      </div>
    </div>
  </section>
</>;
export default Internship;
