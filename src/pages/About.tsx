import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { Award, Leaf, Heart } from "lucide-react";
import baker from "@/assets/antonio-selfie.jpeg";

const values = [
  { Icon: Leaf, title: "Real ingredients", text: "European butter, single-origin chocolate, whole eggs. Never margarine, never shortening." },
  { Icon: Heart, title: "Hand-made daily", text: "Every batch is baked to order, nothing premade or frozen." },
  { Icon: Award, title: "Small on purpose", text: "We could scale — but tiny batches taste better, and that's the whole point." },
];

const About = () => (
  <>
    <Helmet>
      <title>About — Tony's Sweet Shop | Hand-made gourmet desserts</title>
      <meta name="description" content="Welcome to Tony's Sweet Shop! Fresh, homemade desserts for every occasion. Learn the story behind your local bakery." />
      <link rel="canonical" href="/about" />
    </Helmet>
    <PageHeader eyebrow="About" title="My Story">
      A passion for baking turned into a local dessert destination.
    </PageHeader>

    <section className="container grid gap-12 py-16 md:grid-cols-2 md:items-center">
      <img
        src={baker}
        alt="Tony kneading dough"
        loading="lazy"
        width={1200}
        height={900}
        className="aspect-[4/5] w-full rounded-3xl object-cover shadow-warm"
      />
      <div>
        <h2 className="font-display text-4xl text-balance text-primary md:text-5xl">
          Our Story
        </h2>
        <div className="mt-6 space-y-4 text-muted-foreground">
          <p>
  Tony's Sweet Shop started in 2023 with a love for baking and a goal of sharing homemade desserts with family, friends, and the local community.
</p>

<p>
  What began with cookies and cupcakes quickly grew into custom orders, market events, and an expanding menu of sweet treats. Every recipe is made from scratch and carefully tested to ensure it meets the standards I'd proudly serve to my own family.
</p>

<p>
  Today, Tony's Sweet Shop offers everything from stuffed cookies and cheesecakes to custom cakes, macarons, pies, and seasonal specialties. Whether you're celebrating a birthday, hosting a gathering, or simply craving something sweet, every order is made with care and attention to detail.
</p>

<p>
  Thank you for supporting a local small business and allowing me to do what I love. I can't wait to bake something sweet for you!
</p>
        </div>
        <Button asChild variant="caramel" size="lg" className="mt-8">
          <Link to="/contact">Get in touch</Link>
        </Button>
      </div>
    </section>

    <section className="bg-secondary py-20">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">What we stand for</p>
          <h2 className="mt-2 font-display text-4xl text-balance text-primary md:text-5xl">Three small rules</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-3xl bg-card p-6 shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-caramel text-accent-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTABanner />
  </>
);

export default About;
