import { Link } from "react-router-dom";
import logoAsset from "@/assets/tony-logo.png";

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" className={`flex items-center gap-2 group ${className}`} aria-label="Tony's Sweet Shop home">
    <span className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-cocoa shadow-soft transition-transform group-hover:rotate-12">
      <img src={logoAsset} alt="Tony's Sweet Shop logo" className="h-full w-full object-cover" />
    </span>
    <span className="flex flex-col leading-none">
      <span className="font-display text-xl font-bold tracking-tight text-primary">Tony's</span>
      <span className="font-display text-[0.65rem] uppercase tracking-[0.25em] text-accent">Sweet Shop</span>
    </span>
  </Link>
);
