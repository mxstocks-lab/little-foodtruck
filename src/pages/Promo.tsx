import { motion } from "framer-motion";
import { MapPin, Palette, Megaphone, TrendingUp, ArrowRight, Coffee, Gift } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { BlogGrid } from "@/components/BlogGrid";
import { LeadForm } from "@/components/LeadForm";

const locations = [
  { name: "Центр города", traffic: "12 000+", note: "деловые кварталы, офисные центры" },
  { name: "ТРЦ и молы", traffic: "25 000+", note: "выходной трафик, семейная аудитория" },
  { name: "Парки и набережные", traffic: "8 000+", note: "вечерний и уикенд трафик" },
  { name: "Событийные площадки", traffic: "по брифу", note: "фестивали, форумы, выставки" },
];

const branding = [
  { icon: Palette, title: "Полная оклейка фудтрака", description: "Брендирование кузова в фирменных цветах и айдентике." },
  { icon: Coffee, title: "Брендированные стаканы и меню", description: "Логотип, слоган и QR-код на каждой единице упаковки." },
  { icon: Gift, title: "Промо-униформа команды", description: "Фартуки, бейджи и мерч для барист под ваш бренд." },
];

const campaigns = [
  { icon: Coffee, title: "Дегустация нового продукта", meta: "Раздача 2000+ порций за уикенд" },
  { icon: Megaphone, title: "Промо-акция бренда напитков", meta: "Охват 40 000 в соцсетях за неделю" },
  { icon: TrendingUp, title: "Активация в ТРЦ", meta: "Рост трафика к стенду на 34%" },
];

export default function Promo() {
  return (
    <PageTransition>
      <Header />

      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <HeroBackdrop variant="promo" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
          <span className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold-2">
            РЕКЛАМНЫЕ АКЦИИ И BTL
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-milk sm:text-5xl"
          >
            Брендированный фудтрак —{" "}
            <span className="text-gradient-gold">инструмент, который заметят</span>
          </motion.h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-milk/65">
            Дегустации, раздачи и активации в проходимых локациях Москвы.
            Живой контакт с аудиторией вместо баннера, который пролистают.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#lead-form">
              <Button size="lg">
                Обсудить акцию
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#campaigns">
              <Button variant="outline" size="lg">Примеры акций</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Locations / foot traffic */}
      <section className="bg-noir py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Карта локаций"
            title="Выбираем точку с нужной вам проходимостью"
            description="Подбираем локацию под целевую аудиторию акции — от делового центра до фестивальной площадки."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((loc, i) => (
              <motion.div
                key={loc.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-milk/10 bg-noir-2/60 p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gold/10 text-gold-2">
                  <MapPin className="h-5 w-5" />
                </div>
                <p className="font-display text-2xl font-semibold text-gold-2">{loc.traffic}</p>
                <h3 className="mt-1 text-sm font-semibold text-milk">{loc.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-milk/50">{loc.note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Branding options */}
      <section className="bg-noir-2 py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Варианты брендирования" title="Ваш бренд на каждой детали" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {branding.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-milk/10 bg-noir/60 p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold-2">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-milk">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-milk/60">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign examples */}
      <section id="campaigns" className="bg-noir py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Примеры акций" title="Дегустации и раздачи, которые сработали" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {campaigns.map(({ icon: Icon, title, meta }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-milk/10 bg-noir-2/60"
              >
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-noir-3 to-mustard/20">
                  <Icon className="h-9 w-9 text-gold/40 transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-milk">{title}</h3>
                  <p className="mt-2 text-sm text-milk/55">{meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BlogGrid limit={3} />
      <LeadForm
        title="Обсудим вашу акцию"
        description="Пришлем варианты локаций и брендирования под ваш бюджет и сроки."
      />
      <Footer />
    </PageTransition>
  );
}
