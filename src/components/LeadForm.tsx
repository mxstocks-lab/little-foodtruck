import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";

export function LeadForm({
  title = "Обсудим ваше мероприятие",
  description = "Оставьте заявку — предложим формат под ваш поток гостей, тайминг и площадку.",
}: {
  title?: string;
  description?: string;
}) {
  const [sent, setSent] = useState(false);

  return (
    <section id="lead-form" className="relative overflow-hidden bg-noir-2 py-24">
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-ember/10 blur-3xl" />
      <div className="relative mx-auto max-w-2xl px-5 text-center md:px-8">
        <h2 className="font-display text-3xl font-semibold text-milk md:text-4xl">{title}</h2>
        <p className="mt-4 text-milk/65">{description}</p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-10 rounded-2xl border border-gold/30 bg-noir/60 p-10"
          >
            <p className="text-lg text-gold-2">Заявка отправлена!</p>
            <p className="mt-2 text-sm text-milk/60">Мы свяжемся с вами в течение часа.</p>
          </motion.div>
        ) : (
          <form
            className="mt-10 rounded-2xl border border-milk/10 bg-noir/60 p-6 text-left md:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <p className="mb-5 text-center font-display text-lg text-milk">Оставить заявку</p>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-milk/50">Имя *</label>
                <input
                  required
                  placeholder="Ваше имя"
                  className="w-full rounded-lg border border-milk/15 bg-noir-2 px-4 py-3 text-sm text-milk placeholder:text-milk/30 outline-none focus:border-gold/60"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-milk/50">Телефон *</label>
                <input
                  required
                  placeholder="+7 (999) 123-45-67"
                  className="w-full rounded-lg border border-milk/15 bg-noir-2 px-4 py-3 text-sm text-milk placeholder:text-milk/30 outline-none focus:border-gold/60"
                />
              </div>
            </div>
            <Button type="submit" className="mt-6 w-full">
              Отправить заявку
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
