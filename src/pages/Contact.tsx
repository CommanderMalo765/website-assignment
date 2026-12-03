import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Mail, Phone, Instagram } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Contact = () => {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setSending(true);

  const form = e.currentTarget;
  const formData = new FormData(form);

  try {
    await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(formData as any).toString(),
    });

    toast.success("Message sent! We'll get back to you within one business day.");
    form.reset();
  } catch (error) {
    toast.error("Something went wrong. Please try again.");
  }

  setSending(false);
};

  return (
    <>
      <Helmet>
        <title>Contact — Tony's Bakery</title>
        <meta name="description" content="Get in touch with Tony's Bakery — phone, email, social, and our shop location. Send us a message about orders, hours, or visiting." />
        <link rel="canonical" href="/contact" />
      </Helmet>
      <PageHeader eyebrow="Get in touch" title="We'd love to hear from you">
        Questions, special requests, or just want to say hi? Pick whatever's easiest.
      </PageHeader>

      <section className="container grid gap-10 py-16 lg:grid-cols-[1.1fr_1fr]">
        <form
  name="contact"
  method="POST"
  data-netlify="true"
  data-netlify-honeypot="bot-field"
  onSubmit={onSubmit}
  className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10"
>
           <input type="hidden" name="form-name" value="contact" />

  <p hidden>
    <label>
      Don't fill this out:
      <input name="bot-field" />
    </label>
  </p>

          <h2 className="font-display text-3xl text-primary">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We reply within one business day.</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required className="mt-1.5" />
            </div>
          </div>
          <div className="mt-5">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" name="subject" className="mt-1.5" />
          </div>
          <div className="mt-5">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={5} required className="mt-1.5" />
          </div>
          <Button type="submit" variant="caramel" size="lg" className="mt-6 w-full" disabled={sending}>
            {sending ? "Sending..." : "Send message"}
          </Button>
        </form>

        <div className="space-y-4">
          {[
            { Icon: Phone, label: "Phone", value: "437-775-3358", href: "tel:+14377753358" },
            { Icon: Mail, label: "Email", value: "tonyssweetshop@gmail.com", href: "mailto:tonyssweetshop@gmail.com" },
          ].map(({ Icon, label, value, href }) => (
            <a
              key={label}
              href={href || "#"}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-caramel text-accent-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">{label}</p>
                <p className="mt-1 text-primary">{value}</p>
              </div>
            </a>
          ))}

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Follow along</p>
            <div className="mt-3 flex gap-3">
              <a href="https://www.instagram.com/tonyssweetshop/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary transition-colors hover:bg-accent hover:text-accent-foreground">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
