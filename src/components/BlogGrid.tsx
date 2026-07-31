import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { blogPosts, type BlogCategory } from "@/lib/blog";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

const categories: (BlogCategory | "Все")[] = ["Все", "Кино", "Мероприятия", "Промо"];

export function BlogGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<(typeof categories)[number]>("Все");

  const posts = useMemo(() => {
    const filtered = active === "Все" ? blogPosts : blogPosts.filter((p) => p.category === active);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [active, limit]);

  return (
    <section className="bg-noir py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Журнал" title="Из практики Little Foodtruck" />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === c
                  ? "border-gold bg-gold/15 text-gold-2"
                  : "border-milk/15 text-milk/60 hover:border-milk/30 hover:text-milk"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="group flex flex-col rounded-2xl border border-milk/10 bg-noir-2/60 p-6 transition-colors hover:border-gold/40"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-medium tracking-wide text-gold-2">
                    {post.category}
                  </span>
                  <span className="text-xs text-milk/40">{post.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-milk transition-colors group-hover:text-gold-2">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-milk/60">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-milk/40">
                  <span>{post.date}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-2" />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
