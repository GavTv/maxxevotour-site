export type TripGalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  layout: "wide" | "portrait";
};

export type TripGalleryAlbum = {
  slug: string;
  title: string;
  date: string;
  description: string;
  cover: string;
  coverMobile: string;
  coverAlt: string;
  photoCount: number;
  sourceUrl?: string;
  photos: TripGalleryPhoto[];
};

export const tripGalleryAlbums: TripGalleryAlbum[] = [
  {
    slug: "ples-kostroma-rybinsk",
    title: "Плёс — Кострома — Рыбинск",
    date: "Май 2026",
    description: "Города, берег реки и автомобили в дороге.",
    cover: "road-convoy.webp",
    coverMobile: "mobile/road-convoy.webp",
    coverAlt: "Автомобили участников едут по извилистой дороге среди леса",
    photoCount: 20,
    sourceUrl: "https://disk.yandex.ru/d/6ejG7vreGbql7A",
    photos: [
      { src: "kostroma-church.webp", alt: "Белый храм с синими и золотыми куполами", caption: "Кострома · белые храмы", layout: "portrait" },
      { src: "ples-river-boat.webp", alt: "Лодка у берега реки", caption: "У воды", layout: "wide" },
      { src: "old-belltower.webp", alt: "Старинная колокольня среди зелени", caption: "Архитектура городов", layout: "portrait" },
      { src: "city-square.webp", alt: "Старинная площадь и автомобили", caption: "Городская остановка", layout: "wide" },
      { src: "cars-on-road.webp", alt: "Дорога и автомобили участников поездки", caption: "Автомобильный маршрут", layout: "portrait" },
      { src: "river-embankment.webp", alt: "Памятник на набережной у реки", caption: "На набережной", layout: "portrait" },
      { src: "volga-boats.webp", alt: "Речные суда на Волге", caption: "Волжские берега", layout: "wide" },
      { src: "town-model.webp", alt: "Макет исторического города", caption: "История в деталях", layout: "portrait" },
      { src: "travelers-by-river.webp", alt: "Участники поездки на берегу реки", caption: "Остановка у воды", layout: "wide" },
      { src: "cars-in-the-city.webp", alt: "Автомобили на фоне исторического храма", caption: "Город и автомобили", layout: "wide" },
      { src: "lime-car-road.webp", alt: "Салатовый спортивный автомобиль на трассе", caption: "В дороге", layout: "wide" },
      { src: "city-belltower.webp", alt: "Высокая колокольня в старом городе", caption: "Городской силуэт", layout: "portrait" },
      { src: "classic-cars-street.webp", alt: "Классические автомобили на старой улице", caption: "На старых улицах", layout: "wide" },
      { src: "cars-by-monastery.webp", alt: "Автомобили у старинного монастыря", caption: "Остановка по пути", layout: "wide" },
      { src: "wooden-church.webp", alt: "Деревянная церковная архитектура", caption: "Деревянное зодчество", layout: "portrait" },
      { src: "church-interior.webp", alt: "Росписи и детали церковного интерьера", caption: "Культурные открытия", layout: "wide" },
      { src: "red-car-road.webp", alt: "Красный автомобиль на загородной дороге", caption: "Дорога между городами", layout: "wide" },
      { src: "river-park.webp", alt: "Зелёный берег и деревья у реки", caption: "Природа маршрута", layout: "wide" },
      { src: "cars-under-trees.webp", alt: "Автомобиль на тенистой дороге", caption: "В пути", layout: "portrait" },
    ],
  },
];

export const tripGalleryImageRoot = (slug: string) => `/images/trips/${slug}`;
