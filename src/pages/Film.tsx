import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPinned, Utensils, Clapperboard, ArrowRight } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { BlogGrid } from "@/components/BlogGrid";
import { LeadForm } from "@/components/LeadForm";

const benefits = [
  {
    icon: Clock,
    title: "Работа 24/7",
    description: "Ночные смены, ранние коллы и переработки — фудтрак на площадке столько, сколько нужно продакшену.",
  },
  {
    icon: MapPinned,
    title: "Выезд в поле",
    description: "Автономная кухня без привязки к инфраструктуре: лес, промзона, натурная площадка — приедем куда угодно.",
  },
  {
    icon: Utensils,
    title: "Без остановки процесса",
    description: "Ланч-боксы и подача по графику, синхронизированному с таймингом смены, чтобы группа не теряла время.",
  },
  {
    icon: Clapperboard,
    title: "Опыт продакшена",
    description: "Понимаем специфику кино- и ТВ-съемок: райдеры, каст-крю, разное количество едоков день ото дня.",
  },
];

const cases = [
  { title: "Съемки музыкального клипа", meta: "40 человек · 2 смены · ночная локация" },
  { title: "ТВ-программа для федерального канала", meta: "65 человек · 12 съемочных дней" },
  { title: "Рекламный ролик автобренда", meta: "90 человек · выезд за МКАД" },
];

const mealTypes = ["Завтрак", "Обед", "Ужин", "Ланч-боксы"] as const;

function estimate(people: number, meal: (typeof mealTypes)[number], overtime: boolean) {
  const base: Record<(typeof mealTypes)[number], number> = {
    Завтрак: 650,
    Обед: 950,
    Ужин: 900,
    "Ланч-боксы": 750,
  };
  const perPerson = base[meal] * (overtime ? 1.2 : 1);
  return Math.round((people || 0) * perPerson);
}

export default function Film() {
  const [people, setPeople] = useState<number>(40);
  const [meal, setMeal] = useState<(typeof mealTypes)[number]>("Обед");
  const [overtime, setOvertime] = useState(false);
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const total = useMemo(() => estimate(people, meal, overtime), [people, meal, overtime]);

  return (
    <PageTransition>
      <Header />

      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <HeroBackdrop variant="film" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
          <span className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold-2">
            ПИТАНИЕ СЪЕМОЧНЫХ ГРУПП
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-milk sm:text-5xl"
          >
            Кейтеринг для съемочной площадки,{" "}
            <span className="text-gradient-gold">который не срывает смену</span>
          </motion.h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-milk/65">
            Фудтрак Little Foodtruck выезжает на локацию любой сложности и кормит
            группу по графику продакшена — от раннего колла до ночного овертайма.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button size="lg" onClick={() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" })}>
              Получить расчет смены
              <ArrowRight className="h-4 w-4" />
            </Button>
            <a href="#cases">
              <Button variant="outline" size="lg">Смотреть кейсы</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-noir py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Почему продакшены выбирают нас"
            title="Кухня, которая работает по вашему графику"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-milk/10 bg-noir-2/60 p-6 transition-colors hover:border-gold/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gold/10 text-gold-2">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-milk">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-milk/60">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="bg-noir-2 py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Калькулятор"
            title="Рассчитайте стоимость питания смены"
            description="Заполните параметры — получите ориентировочную стоимость и оставьте заявку на точный расчет."
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 grid gap-8 rounded-3xl border border-milk/10 bg-noir/60 p-6 md:grid-cols-2 md:p-10"
          >
            <div className="flex flex-col gap-6">
              <div>
                <label className="mb-2 block text-sm text-milk/60">Количество человек в группе</label>
                <input
                  type="number"
                  min={1}
                  value={people}
                  onChange={(e) => setPeople(Number(e.target.value))}
                  className="w-full rounded-lg border border-milk/15 bg-noir-2 px-4 py-3 text-milk outline-none focus:border-gold/60"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-milk/60">Тип питания</label>
                <select
                  value={meal}
                  onChange={(e) => setMeal(e.target.value as (typeof mealTypes)[number])}
                  className="w-full rounded-lg border border-milk/15 bg-noir-2 px-4 py-3 text-milk outline-none focus:border-gold/60"
                >
                  {mealTypes.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-milk/60">Локация съемки</label>
                <input
                  type="text"
                  placeholder="Например: павильон Мосфильма / выезд за МКАД"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-lg border border-milk/15 bg-noir-2 px-4 py-3 text-milk placeholder:text-milk/30 outline-none focus:border-gold/60"
                />
              </div>

              <label className="flex items-center gap-3 text-sm text-milk/70">
                <input
                  type="checkbox"
                  checked={overtime}
                  onChange={(e) => setOvertime(e.target.checked)}
                  className="h-4 w-4 rounded border-milk/30 accent-[#c99a4b]"
                />
                Есть переработки (овертайм)
              </label>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-noir-3 to-noir-2 p-7">
              <div>
                <p className="text-sm text-milk/50">Ориентировочная стоимость смены</p>
                <p className="mt-2 font-display text-4xl font-semibold text-gold-2">
                  {total.toLocaleString("ru-RU")} ₽
                </p>
                <p className="mt-2 text-xs text-milk/40">
                  Финальная стоимость зависит от меню, локации и логистики
                </p>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-gold/30 bg-gold/10 p-4 text-center text-sm text-gold-2">
                  Заявка отправлена! Перезвоним для уточнения деталей.
                </div>
              ) : (
                <Button className="mt-8 w-full" onClick={() => setSubmitted(true)}>
                  Получить расчет смены
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="bg-noir py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Портфолио" title="Кейсы со съемочных площадок" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {cases.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-milk/10 bg-noir-2/60"
              >
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-noir-3 to-ember/20">
                  <Clapperboard className="h-10 w-10 text-gold/40 transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-milk">{c.title}</h3>
                  <p className="mt-2 text-sm text-milk/55">{c.meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BlogGrid limit={3} />
      <LeadForm
        title="Получить расчет смены"
        description="Расскажите о съемке — пришлем точный расчет питания в течение часа."
      />
      <Footer />
    </PageTransition>
  );
}
