import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clapperboard, PartyPopper, Megaphone, ArrowRight } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { PageTransition } from "@/components/PageTransition";
import { BlogGrid } from "@/components/BlogGrid";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";

const scenarios = [
  {
    to: "/film",
    icon: Clapperboard,
    title: "Кино и ТВ",
    tag: "Питание съемочных групп",
    description: "Фудтрак на площадке 24/7 — без остановки продакшена, в поле и в павильоне.",
  },
  {
    to: "/events",
    icon: PartyPopper,
    title: "Мероприятия",
    tag: "Кейтеринг праздников и корпоративов",
    description: "От свадьбы до делового форума — фудтрак как изюминка события.",
  },
  {
    to: "/promo",
    icon: Megaphone,
    title: "Промо и BTL",
    tag: "Рекламные акции",
    description: "Брендированный фудтрак, дегустации и раздачи в проходимых локациях.",
  },
];

export default function Hub() {
  return (
    <PageTransition>
      <div className="relative flex min-h-screen flex-col overflow-hidden">
        <HeroBackdrop />

        <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 md:px-8">
          <Logo />
          <a
            href="tel:+79624429794"
            className="hidden rounded-full border border-milk/15 px-4 py-2 text-sm text-milk/80 hover:border-gold/50 sm:block"
          >
            +7 (962) 442-97-94
          </a>
        </header>

        <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-16 text-center md:px-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold-2"
          >
            МОБИЛЬНЫЙ КЕЙТЕРИНГ · МОСКВА И МО
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-milk sm:text-5xl md:text-6xl"
          >
            Мобильный кейтеринг{" "}
            <span className="text-gradient-gold">Little Foodtruck</span>: от выездной
            вечеринки до съемочной площадки
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-milk/65"
          >
            Фудтрак, который накормит группу в поле, проведет промо-акцию в центре
            города или станет изюминкой вашего праздника.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-14 grid w-full gap-5 sm:grid-cols-3"
          >
            {scenarios.map(({ to, icon: Icon, title, tag, description }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              >
                <Link
                  to={to}
                  className="group relative flex h-full flex-col items-start overflow-hidden rounded-2xl border border-milk/12 bg-noir-2/70 p-7 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_20px_50px_-20px_rgba(201,154,75,0.4)]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold-2 transition-colors group-hover:bg-gold/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.2em] text-gold/70">
                    {tag.toUpperCase()}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-milk">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-milk/55">{description}</p>
                  <span className="mt-6 flex items-center gap-1.5 text-sm font-medium text-gold-2">
                    Смотреть
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </main>
      </div>

      <BlogGrid limit={3} />
      <Footer />
    </PageTransition>
  );
}
