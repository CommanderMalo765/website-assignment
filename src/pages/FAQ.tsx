import { Helmet } from "react-helmet-async";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const groups = [
  {
    title: "Allergens & ingredients",
    items: [
      { q: "Do your cookies contain nuts?", a: "Our kitchen handles tree nuts and peanuts. While individual recipes vary, we cannot guarantee a nut-free environment. Allergen tags are listed on every product page." },
      { q: "Are gluten-free or vegan options available?", a: "As of now, gluten-free options are not available due to the fact that our kitchen handles gluten products. We do have vegan options. However that would require 7 days' notice." },
    ],
  },
  {
    title: "Ordering & pickup",
    items: [
      { q: "How do I place an order?", a: "To place an order feel free to contact via email, phone number, or the order form." },
      { q: "Do you deliver?", a: "Yes we do offer delivery. An additional charge would apply to your order depending on distance." },
    ],
  },
  {
    title: "Custom orders & events",
    items: [
      { q: "How much notice do you need?", a: "Standard custom orders: 7 days. Weddings, large parties, and wholesale: 4+ weeks. The earlier the better — we book out fast on weekends." },
      { q: "Is there a minimum?", a: "Custom cookies start at half dozen. Cupcake orders start at a half-dozen. Wholesale minimums vary — ask us." },
      { q: "Can you match a theme or color?", a: "Absolutely. Send us inspiration photos with your inquiry and we'll match flavors and decoration to fit your event." },
    ],
  },
];

const FAQ = () => (
  <>
    <Helmet>
      <title>FAQ — Tony's Bakery | Allergens, Orders, Pickup</title>
      <meta name="description" content="Common questions about Tony's Bakery: allergens, custom orders, pickup, delivery, and shop hours." />
      <link rel="canonical" href="/faq" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: groups.flatMap((g) => g.items).map((i) => ({
          "@type": "Question",
          name: i.q,
          acceptedAnswer: { "@type": "Answer", text: i.a },
        })),
      })}</script>
    </Helmet>
    <PageHeader eyebrow="FAQ" title="Good questions, baked-in answers" />

    <section className="container max-w-3xl py-16">
      {groups.map((g) => (
        <div key={g.title} className="mb-10">
          <h2 className="mb-4 font-display text-2xl text-accent">{g.title}</h2>
          <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-6 shadow-soft">
            {g.items.map((it, i) => (
              <AccordionItem key={i} value={`${g.title}-${i}`} className="border-border last:border-0">
                <AccordionTrigger className="py-5 text-left font-medium text-primary hover:no-underline">
                  {it.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{it.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </section>

    <CTABanner />
  </>
);

export default FAQ;
