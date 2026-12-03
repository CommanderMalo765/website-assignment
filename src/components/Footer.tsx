import { Link } from "react-router-dom";
import { Instagram, Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => (
  <footer className="mt-24 border-t border-border bg-cocoa text-cream">
    <div className="container grid gap-10 py-14 md:grid-cols-4">
      <div className="space-y-4 md:col-span-2">
        <div className="[&_a]:!text-cream">
          <Logo />
        </div>
        <p className="max-w-sm text-sm text-cream/70">
          Small-batch gourmet cookies, cupcakes & seasonal bakes — handmade with real butter,
          good chocolate, and stubborn patience.
        </p>
        <div className="flex gap-3">
          {[
            { Icon: Instagram, href: "https://www.instagram.com/tonyssweetshop/", label: "Instagram" },
            { Icon: Mail, href: "mailto:tonyssweetshop@gmail.com", label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 font-display text-lg">Visit</h4>
        <ul className="space-y-2 text-sm text-cream/70">
          <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-accent" /> 437-775-3358</li>
          <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-accent" /> tonyssweetshop@gmail.com</li>
        </ul>
      </div>

      <div>
        <h4 className="mb-3 font-display text-lg">Explore</h4>
        <ul className="space-y-2 text-sm text-cream/70">
          {[
            ["/menu", "Menu"],
            ["/gallery", "Gallery"],
            ["/about", "Our Story"],
            ["/order", "Custom Orders"],
            ["/faq", "FAQ"],
            ["/contact", "Contact"],
          ].map(([to, label]) => (
            <li key={to}>
              <Link to={to} className="transition-colors hover:text-accent">{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="border-t border-cream/10">
      <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 md:flex-row">
        <span>© {new Date().getFullYear()} Tony's Bakery. Baked with love.</span>
        <span>Open Tue–Sun · 8am–6pm</span>
      </div>
    </div>
  </footer>
);
