import { Link } from "react-router-dom";
import { Product } from "@/data/products";

export const ProductCard = ({ product }: { product: Product }) => (
  <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-warm">
    <div className="relative aspect-square overflow-hidden bg-secondary">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        width={800}
        height={800}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {product.tag && (
        <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground shadow-soft">
          {product.tag}
        </span>
      )}
    </div>
    <div className="flex flex-1 flex-col p-6">
      <p className="text-xs uppercase tracking-widest text-accent">{product.category}</p>
      <h3 className="mt-1 font-display text-2xl text-primary">{product.name}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{product.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="font-display text-xl text-primary">{product.price}</span>
        <Link
          to="/order"
          className="text-sm font-semibold text-accent hover:underline"
        >
          Order →
        </Link>
      </div>
    </div>
  </article>
);
