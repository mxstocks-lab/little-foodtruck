import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left")}
    >
      {eyebrow && (
        <span className="mb-3 inline-block text-xs font-semibold tracking-[0.3em] text-gold/80">
          {eyebrow.toUpperCase()}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl",
          light ? "text-noir" : "text-milk"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-base leading-relaxed md:text-lg", light ? "text-noir/70" : "text-milk/65")}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
