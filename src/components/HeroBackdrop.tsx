import { cn } from "@/lib/utils";

/**
 * Cinematic CSS-only backdrop used across hero sections — layered gradients,
 * a soft vignette and film grain stand in for photography while keeping the
 * palette consistent (deep noir + gold/mustard accent).
 */
export function HeroBackdrop({
  variant = "default",
  className,
}: {
  variant?: "default" | "film" | "events" | "promo";
  className?: string;
}) {
  const accents: Record<string, string> = {
    default: "from-gold/25 via-transparent to-transparent",
    film: "from-ember/30 via-transparent to-transparent",
    events: "from-gold/25 via-transparent to-transparent",
    promo: "from-mustard/30 via-transparent to-transparent",
  };

  return (
    <div className={cn("grain absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-noir-3 via-noir to-noir" />
      <div className={cn("absolute inset-0 bg-gradient-to-tr opacity-70", accents[variant])} />
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
      {/* subtle horizon line reminiscent of a foodtruck counter */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-noir/40 to-noir" />
    </div>
  );
}
