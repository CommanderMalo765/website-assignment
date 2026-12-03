import { ReactNode } from "react";

export const PageHeader = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) => (
  <section className="relative overflow-hidden bg-gradient-warm">
    <div className="grain absolute inset-0 opacity-60" />
    <div className="container relative py-20 text-center md:py-28">
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      )}
      <h1 className="font-display text-5xl text-balance text-primary md:text-7xl">{title}</h1>
      {children && (
        <div className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{children}</div>
      )}
    </div>
  </section>
);
