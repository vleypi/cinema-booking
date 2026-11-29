export const GALLERY_SLIDE_DURATION_MS = 6_000;

export const ABOUT_TEXT = {
  title: "Луч — место, где свет, звук и тишина работают вместе",
  titleLines: ["Луч — место,", "где свет, звук и тишина", "работают вместе"],
  manifestLabel: "О сети кинотеатров «Луч»",
  manifestSegments: [
    { text: "«Луч» — сеть кинотеатров, где всё подчинено экрану: ", accent: false },
    { text: "лазерная проекция 4K,", accent: true },
    { text: " чистый ", accent: false },
    { text: "объёмный звук", accent: true },
    { text: " и тихие залы с широкими рядами. Каждое кресло и диван видны на схеме ещё до оплаты, билет с QR приходит за секунду, а ", accent: false },
    { text: "возврат", accent: true },
    { text: " открыт до самого начала сеанса.", accent: false },
  ],
  cinemasTitle: "Кинотеатры сети",
  cinemasLoading: "Загружаем список кинотеатров…",
  cinemasOpenSchedule: "К расписанию",
  cinemasHours: (opensAt: string, closesAt: string) => `${opensAt.slice(0, 5)} — ${closesAt.slice(0, 5)}`,
  galleryLabel: "Кинозалы «Луча»",
  gallery: [
    {
      index: "01",
      title: "Свет и проход",
      src: "/images/hall-aisle.png",
      alt: "Подсвеченные ступени и проход между рядами",
      caption: "Деликатная подсветка ступеней",
    },
    {
      index: "02",
      title: "Вид с балкона",
      src: "/images/hall-balcony.jpg",
      alt: "Симметричный вид на зал кинотеатра с балкона",
      caption: "Акустические панели и линейный свет",
    },
    {
      index: "03",
      title: "Амфитеатр",
      src: "/images/hall-rows.jpg",
      alt: "Ряды мягких кресел в зале кинотеатра «Луч»",
      caption: "Глубокая посадка и свободный обзор",
    },
  ],
} as const;
