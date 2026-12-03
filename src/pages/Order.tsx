import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Cake, PartyPopper, Store, Users } from "lucide-react";

const eventTypes = [
  { Icon: PartyPopper, label: "Birthday / party" },
  { Icon: Cake, label: "Wedding / shower" },
  { Icon: Store, label: "Market / wholesale" },
  { Icon: Users, label: "Corporate / event" },
];

const Order = () => {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Inquiry received! Tony will follow up within 48 hours.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <>
      <Helmet>
        <title>Custom Orders — Tony's Bakery</title>
        <meta name="description" content="Request custom cookie boxes, cupcakes, and bulk bakes for weddings, parties, markets, and corporate events. Tell us what you need." />
        <link rel="canonical" href="/order" />
      </Helmet>
      <PageHeader eyebrow="Custom Orders" title="Let's bake something memorable">
        Events, markets, gifts, bulk orders — tell us what you need and we'll send a quote within 48 hours.
      </PageHeader>

      <section className="container py-16">
        <div className="mx-auto mb-10 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
          {eventTypes.map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center rounded-2xl border border-border bg-card p-4 text-center shadow-soft">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-caramel text-accent-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-2 text-sm font-medium text-primary">{label}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 shadow-warm md:p-12"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor="name">Your name *</Label>
              <Input id="name" name="name" required className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input id="email" name="email" type="email" required className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="date">Event date</Label>
              <Input id="date" name="date" type="date" className="mt-1.5" />
            </div>
            <div>
              <Label>Order type *</Label>
              <Select name="type" required>
                <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select an option" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="birthday">Birthday / party</SelectItem>
                  <SelectItem value="wedding">Wedding / shower</SelectItem>
                  <SelectItem value="market">Market / wholesale</SelectItem>
                  <SelectItem value="corporate">Corporate event</SelectItem>
                  <SelectItem value="gift">Gift box</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="quantity">Approx. quantity</Label>
              <Input id="quantity" name="quantity" placeholder="e.g. 4 dozen cookies" className="mt-1.5" />
            </div>
          </div>

          <div className="mt-5">
            <Label htmlFor="details">Tell us about it *</Label>
            <Textarea
              id="details"
              name="details"
              required
              rows={6}
              placeholder="Flavors you're thinking about, allergens, theme, delivery vs pickup, budget range..."
              className="mt-1.5"
            />
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Custom orders need at least 7 days notice. Wedding and large events: 4+ weeks recommended.
          </p>

          <Button type="submit" variant="caramel" size="xl" className="mt-6 w-full" disabled={sending}>
            {sending ? "Sending..." : "Send inquiry"}
          </Button>
        </form>
      </section>
    </>
  );
};

export default Order;
