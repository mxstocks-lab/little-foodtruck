import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Cake, Briefcase, Sparkles, ArrowRight, Star } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { BlogGrid } from "@/components/BlogGrid";
import { LeadForm } from "@/components/LeadForm";
import { cn } from "@/lib/utils";

const eventTypes = [
  { icon: Heart, label: "Свадьба" },
  { icon: Cake, label: "День рождения" },
  { icon: Briefcase, label: "Корпоратив" },
  { icon: Sparkles, label: "Другое" },
];

const galleries = [
  { title: "Свадьба в загородном поместье", meta: "120 гостей · кофе-бар + коктейли" },
  { title: "День рождения на крыше", meta: "40 гостей · авторские лимонады" },
  { title: "Корпоратив IT-компании", meta: "300 гостей · экспресс-бар и десерты" },
];

const testimonials = [
  {
    name: "Анна, организатор свадеб",
    text: "Фудтрак стал центром внимания на площадке — гости фотографировались больше, чем у арки. Бариста работали без сбоев весь вечер.",
  },
  {
    name: "Дмитрий, HR-директор",
    text: "Заказывали кофе-бар на корпоратив на 300 человек — очередей не было вообще, все четко по таймингу.",
  },
];

export default function Events() {
  const [type, setType] = useState("Свадьба");
  const [guests, setGuests] = useState(50);

  return (
    <PageTransition>
      <Header />

      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <HeroBackdrop variant="events" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
          <span className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold-2">
            КЕЙТЕРИНГ НА МЕРОПРИЯТИЯХ
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-milk sm:text-5xl"
          >
            Фудтрак, который станет{" "}
            <span className="text-gradient-gold">изюминкой праздника</span>
          </motion.h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-milk/65">
            От камерного дня рождения до свадьбы на 300 гостей — соберем меню,
            бар и команду под атмосферу вашего события.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#constructor">
              <Button size="lg">
                Собрать меню
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#gallery">
              <Button variant="outline" size="lg">Смотреть галерею</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Menu constructor */}
      <section id="constructor" className="bg-noir py-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading eyebrow="Конструктор" title="Соберите формат под ваше событие" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 rounded-3xl border border-milk/10 bg-noir-2/60 p-6 md:p-10"
          >
            <p className="mb-4 text-sm text-milk/60">Тип события</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {eventTypes.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  onClick={() => setType(label)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border p-4 text-sm transition-colors",
                    type === label
                      ? "border-gold bg-gold/10 text-gold-2"
                      : "border-milk/12 text-milk/60 hover:border-milk/25"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between text-sm text-milk/60">
                <span>Количество гостей</span>
                <span className="font-semibold text-gold-2">{guests}</span>
              </div>
              <input
                type="range"
                min={10}
                max={500}
                step={10}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-3 w-full accent-[#c99a4b]"
              />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <input
                placeholder="Ваше имя"
                className="w-full rounded-lg border border-milk/15 bg-noir px-4 py-3 text-sm text-milk placeholder:text-milk/30 outline-none focus:border-gold/60"
              />
              <input
                placeholder="Телефон"
                className="w-full rounded-lg border border-milk/15 bg-noir px-4 py-3 text-sm text-milk placeholder:text-milk/30 outline-none focus:border-gold/60"
              />
            </div>
            <Button className="mt-6 w-full">Получить подборку меню</Button>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-noir-2 py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Портфолио" title="Свадьбы, дни рождения, корпоративы" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {galleries.map((g, i) => (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-milk/10 bg-noir/60"
              >
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-noir-3 to-gold/10">
                  <Sparkles className="h-10 w-10 text-gold/40 transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-milk">{g.title}</h3>
                  <p className="mt-2 text-sm text-milk/55">{g.meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-noir py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <SectionHeading eyebrow="Отзывы" title="Что говорят организаторы" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-milk/10 bg-noir-2/60 p-7"
              >
                <div className="mb-4 flex gap-1 text-gold-2">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-milk/75">«{t.text}»</p>
                <p className="mt-4 text-sm font-medium text-gold/70">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BlogGrid limit={3} />
      <LeadForm />
      <Footer />
    </PageTransition>
  );
}
