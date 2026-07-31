import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60";

const variants = {
  primary:
    "bg-gradient-to-r from-gold-2 to-mustard text-noir hover:shadow-[0_0_0_1px_rgba(201,154,75,0.4),0_10px_30px_-8px_rgba(201,154,75,0.6)] hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-milk/25 text-milk hover:border-gold/70 hover:text-gold-2 bg-transparent",
  ghost: "text-milk/80 hover:text-gold-2 bg-transparent",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-7 text-base",
  lg: "h-14 px-9 text-lg",
};

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  )
);
Button.displayName = "Button";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
}

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <a ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  )
);
ButtonLink.displayName = "ButtonLink";
