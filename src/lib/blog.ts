export type BlogCategory = "Кино" | "Мероприятия" | "Промо";

export interface BlogPost {
  id: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "night-shoot-catering",
    category: "Кино",
    title: "Как накормить группу из 80 человек в 4 утра и не сорвать смену",
    excerpt:
      "Логистика питания на ночных съемках: тайминг, ланч-боксы и работа без остановки продакшена.",
    date: "12 июня 2026",
    readTime: "6 мин",
  },
  {
    id: "wedding-coffee-bar",
    category: "Мероприятия",
    title: "Кофе-бар на свадьбе: почему это стало обязательным пунктом",
    excerpt:
      "Разбираем тренд на кофейные и коктейльные станции вместо стандартного фуршета.",
    date: "28 мая 2026",
    readTime: "4 мин",
  },
  {
    id: "brand-activation-foottraffic",
    category: "Промо",
    title: "Брендированный фудтрак как инструмент BTL: кейс с ростом трафика на 34%",
    excerpt:
      "Как выбрать локацию, упаковать акцию и превратить дегустацию в охват в соцсетях.",
    date: "15 мая 2026",
    readTime: "5 мин",
  },
  {
    id: "tv-production-meals",
    category: "Кино",
    title: "Питание на ТВ-съемках: чем отличается от кино-продакшена",
    excerpt:
      "Многодневные съемки программ требуют другого подхода к меню и графику подачи.",
    date: "30 апреля 2026",
    readTime: "5 мин",
  },
  {
    id: "corporate-event-menu",
    category: "Мероприятия",
    title: "Конструктор меню для корпоратива: что выбирают чаще всего",
    excerpt:
      "Топ форматов подачи для деловых мероприятий: от эспрессо-бара до авторских лимонадов.",
    date: "18 апреля 2026",
    readTime: "3 мин",
  },
  {
    id: "sampling-campaign-guide",
    category: "Промо",
    title: "Гид по дегустационным кампаниям: от брифа до отчета",
    excerpt:
      "Пошаговая схема запуска промо-акции с фудтраком в центре города.",
    date: "2 апреля 2026",
    readTime: "7 мин",
  },
];
