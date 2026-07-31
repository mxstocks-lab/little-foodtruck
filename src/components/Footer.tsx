import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-milk/10 bg-noir-2/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-milk/60">
            Мобильный кейтеринг для съемочных площадок, мероприятий и промо-акций
            в Москве и области. Фудтрак, который приезжает туда, где нужен.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm text-milk/70">
            <a href="tel:+79624429794" className="hover:text-gold-2">
              +7 (962) 442-97-94
            </a>
            <a href="mailto:hello@littlefoodtruck.ru" className="hover:text-gold-2">
              hello@littlefoodtruck.ru
            </a>
            <span>г. Москва, ул. Правды, д. 7/9к1</span>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] text-gold/70">СЦЕНАРИИ</h4>
          <ul className="flex flex-col gap-3 text-sm text-milk/70">
            <li><Link to="/film" className="hover:text-gold-2">Питание киногрупп</Link></li>
            <li><Link to="/events" className="hover:text-gold-2">Кейтеринг мероприятий</Link></li>
            <li><Link to="/promo" className="hover:text-gold-2">Промо и BTL</Link></li>
            <li><Link to="/blog" className="hover:text-gold-2">Блог</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] text-gold/70">КОМПАНИЯ</h4>
          <ul className="flex flex-col gap-3 text-sm text-milk/70">
            <li><Link to="/" className="hover:text-gold-2">Главная</Link></li>
            <li><a href="#lead-form" className="hover:text-gold-2">Оставить заявку</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-milk/10 px-5 py-6 text-center text-xs text-milk/40 md:px-8">
        © 2026 Little Foodtruck. Часть семьи брендов Little Barista. Все права защищены.
      </div>
    </footer>
  );
}
