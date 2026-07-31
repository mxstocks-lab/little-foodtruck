import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { BlogGrid } from "@/components/BlogGrid";
import { HeroBackdrop } from "@/components/HeroBackdrop";

export default function Blog() {
  return (
    <PageTransition>
      <Header />
      <section className="relative overflow-hidden py-20">
        <HeroBackdrop />
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center md:px-8">
          <span className="mb-5 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold-2">
            ЖУРНАЛ LITTLE FOODTRUCK
          </span>
          <h1 className="font-display text-4xl font-semibold text-milk sm:text-5xl">
            Заметки из практики
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-milk/65">
            Кейсы, гиды и наблюдения из съемок, мероприятий и промо-кампаний.
          </p>
        </div>
      </section>
      <BlogGrid />
      <Footer />
    </PageTransition>
  );
}
