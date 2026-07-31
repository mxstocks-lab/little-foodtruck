import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const scenarios = [
  { to: "/film", label: "Кино" },
  { to: "/events", label: "Мероприятия" },
  { to: "/promo", label: "Промо" },
];

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const otherScenarios = scenarios.filter((s) => s.to !== pathname);
  const linksToShow = pathname === "/" ? scenarios : otherScenarios;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "bg-noir/90 backdrop-blur-md border-b border-milk/10" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {linksToShow.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="text-sm font-medium tracking-wide text-milk/75 transition-colors hover:text-gold-2"
            >
              {s.label}
            </Link>
          ))}
          <Link to="/blog" className="text-sm font-medium tracking-wide text-milk/75 transition-colors hover:text-gold-2">
            Блог
          </Link>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="tel:+79624429794"
            className="flex items-center gap-2 rounded-full border border-milk/15 px-4 py-2 text-sm text-milk/85 transition-colors hover:border-gold/50"
          >
            <Phone className="h-3.5 w-3.5 text-gold-2" />
            +7 (962) 442-97-94
          </a>
          <a
            href="#lead-form"
            className="rounded-full bg-gradient-to-r from-gold-2 to-mustard px-5 py-2.5 text-sm font-semibold text-noir transition-transform hover:-translate-y-0.5"
          >
            Оставить заявку
          </a>
        </div>

        <button
          className="text-milk md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Меню"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-milk/10 bg-noir px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {linksToShow.map((s) => (
              <Link key={s.to} to={s.to} className="text-base text-milk/85">
                {s.label}
              </Link>
            ))}
            <Link to="/blog" className="text-base text-milk/85">
              Блог
            </Link>
            <a href="tel:+79624429794" className="text-base text-gold-2">
              +7 (962) 442-97-94
            </a>
            <a
              href="#lead-form"
              className="mt-2 rounded-full bg-gradient-to-r from-gold-2 to-mustard px-5 py-3 text-center text-sm font-semibold text-noir"
            >
              Оставить заявку
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
