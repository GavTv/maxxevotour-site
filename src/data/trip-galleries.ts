export type TripGalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  layout: "wide" | "portrait" | "square";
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

export const tripGalleryAlbums = ([
  {
    "slug": "suzdal-palekh-vladimir",
    "title": "Суздаль — Палех — Покрова на Нерли — Владимир",
    "date": "Ноябрь 2025",
    "description": "Осенний маршрут по древним городам: храмы, палехские росписи и дорога среди лесов.",
    "cover": "cover.webp",
    "coverMobile": "cover-mobile.webp",
    "coverAlt": "Автомобили едут по осенней дороге среди леса",
    "photoCount": 20,
    "sourceUrl": "https://disk.yandex.ru/d/RPW0fHoUj-pacw",
    "photos": [
      {
        "src": "photo-01.webp",
        "alt": "Белый Porsche и автомобили участников на остановке",
        "caption": "Автомобильная остановка",
        "layout": "portrait"
      },
      {
        "src": "photo-02.webp",
        "alt": "Классические автомобили на одной из остановок маршрута",
        "caption": "Встреча в дороге",
        "layout": "portrait"
      },
      {
        "src": "photo-03.webp",
        "alt": "Осенний берег реки и тихий городской пейзаж",
        "caption": "У реки",
        "layout": "portrait"
      },
      {
        "src": "photo-04.webp",
        "alt": "Золочёные детали иконостаса в старинном храме",
        "caption": "Храмовые росписи",
        "layout": "portrait"
      },
      {
        "src": "photo-05.webp",
        "alt": "Вид через арку в историческом храме",
        "caption": "Архитектура изнутри",
        "layout": "portrait"
      },
      {
        "src": "photo-06.webp",
        "alt": "Резной иконостас и золотые детали интерьера",
        "caption": "История в деталях",
        "layout": "portrait"
      },
      {
        "src": "photo-07.webp",
        "alt": "Старинная колокольня на фоне вечернего неба",
        "caption": "Городской силуэт",
        "layout": "portrait"
      },
      {
        "src": "photo-08.webp",
        "alt": "Красная церковь и купола в старом городе",
        "caption": "Древняя архитектура",
        "layout": "portrait"
      },
      {
        "src": "photo-09.webp",
        "alt": "Белый и красный спортивные автомобили на загородной дороге",
        "caption": "Автомобили в пути",
        "layout": "portrait"
      },
      {
        "src": "photo-10.webp",
        "alt": "Белая церковь среди осенних деревьев",
        "caption": "Тихая остановка",
        "layout": "portrait"
      },
      {
        "src": "photo-11.webp",
        "alt": "Деталь классического автомобиля на остановке",
        "caption": "Автомобильная история",
        "layout": "portrait"
      },
      {
        "src": "photo-12.webp",
        "alt": "Классические автомобили у придорожной заправки",
        "caption": "Короткая остановка",
        "layout": "wide"
      },
      {
        "src": "photo-13.webp",
        "alt": "Жёлтый спортивный автомобиль на городской улице",
        "caption": "Цвет маршрута",
        "layout": "portrait"
      },
      {
        "src": "photo-14.webp",
        "alt": "Белый храм с синими куполами на фоне деревьев",
        "caption": "Купола старого города",
        "layout": "portrait"
      },
      {
        "src": "photo-15.webp",
        "alt": "Зелёный деревянный дом на узкой улице",
        "caption": "Старинная улица",
        "layout": "portrait"
      },
      {
        "src": "photo-16.webp",
        "alt": "Спортивный автомобиль на дороге сквозь лес",
        "caption": "В дороге",
        "layout": "portrait"
      },
      {
        "src": "photo-17.webp",
        "alt": "Участники прогулки в осенний день",
        "caption": "Путешественники",
        "layout": "portrait"
      },
      {
        "src": "photo-18.webp",
        "alt": "Цветные купола старинного храма",
        "caption": "Архитектурная деталь",
        "layout": "portrait"
      },
      {
        "src": "photo-19.webp",
        "alt": "Белый храм и автомобили участников поездки",
        "caption": "Город и автомобили",
        "layout": "portrait"
      }
    ]
  },
  {
    "slug": "arzamas-nizhny-gorokhovets",
    "title": "Арзамас — Нижний Новгород — Гороховец",
    "date": "Декабрь 2025",
    "description": "Зимние улицы, нарядные соборы, автомобильная история и виды на заснеженную Волгу.",
    "cover": "cover.webp",
    "coverMobile": "cover-mobile.webp",
    "coverAlt": "Старинный дом и автомобили на зимней улице",
    "photoCount": 20,
    "sourceUrl": "https://disk.yandex.ru/d/0ODd3VM2h8vH7w",
    "photos": [
      {
        "src": "photo-01.webp",
        "alt": "Купола собора в вечерних огнях",
        "caption": "Вечерний город",
        "layout": "portrait"
      },
      {
        "src": "photo-02.webp",
        "alt": "Путешественник фотографирует подсвеченный собор",
        "caption": "Моменты поездки",
        "layout": "portrait"
      },
      {
        "src": "photo-03.webp",
        "alt": "Освещённый храм в зимнем городе",
        "caption": "Вечерняя архитектура",
        "layout": "portrait"
      },
      {
        "src": "photo-04.webp",
        "alt": "Золотой интерьер старинного собора",
        "caption": "Внутри собора",
        "layout": "portrait"
      },
      {
        "src": "photo-05.webp",
        "alt": "Собор и городские огни после заката",
        "caption": "Город вечером",
        "layout": "portrait"
      },
      {
        "src": "photo-06.webp",
        "alt": "Старинная улица в праздничной подсветке",
        "caption": "Улицы Нижнего",
        "layout": "portrait"
      },
      {
        "src": "photo-07.webp",
        "alt": "Декоративная деталь исторического фасада",
        "caption": "Городские детали",
        "layout": "portrait"
      },
      {
        "src": "photo-08.webp",
        "alt": "Старинное здание под зимним небом",
        "caption": "Архитектура города",
        "layout": "wide"
      },
      {
        "src": "photo-09.webp",
        "alt": "Арочный проход в историческом здании",
        "caption": "Старые стены",
        "layout": "portrait"
      },
      {
        "src": "photo-10.webp",
        "alt": "Кирпичный городской фасад",
        "caption": "Городская фактура",
        "layout": "wide"
      },
      {
        "src": "photo-11.webp",
        "alt": "Деревянный дом с резными деталями",
        "caption": "Деревянное зодчество",
        "layout": "wide"
      },
      {
        "src": "photo-12.webp",
        "alt": "Памятник на заснеженной площади",
        "caption": "Городская история",
        "layout": "portrait"
      },
      {
        "src": "photo-13.webp",
        "alt": "Старинный фасад с узорной кладкой",
        "caption": "Архитектура Гороховца",
        "layout": "portrait"
      },
      {
        "src": "photo-14.webp",
        "alt": "Автомобильная экспозиция в музее",
        "caption": "История автомобилей",
        "layout": "portrait"
      },
      {
        "src": "photo-15.webp",
        "alt": "Классический автомобиль в музейном зале",
        "caption": "Автомобильная коллекция",
        "layout": "portrait"
      },
      {
        "src": "photo-16.webp",
        "alt": "Ретроавтомобили в выставочном пространстве",
        "caption": "Музейная остановка",
        "layout": "portrait"
      },
      {
        "src": "photo-17.webp",
        "alt": "Вечерний вид на заснеженную реку",
        "caption": "Зимняя Волга",
        "layout": "portrait"
      },
      {
        "src": "photo-18.webp",
        "alt": "Автомобили участников во время снегопада",
        "caption": "Зимняя дорога",
        "layout": "portrait"
      },
      {
        "src": "photo-19.webp",
        "alt": "Участники поездки у заснеженного берега",
        "caption": "Остановка у реки",
        "layout": "wide"
      }
    ]
  },
  {
    "slug": "cosmonautics-maslenitsa",
    "title": "Музей космонавтики и проводы Масленицы",
    "date": "Февраль 2026",
    "description": "Зимние города, проводы Масленицы и встреча с историей космонавтики в музее.",
    "cover": "cover.webp",
    "coverMobile": "cover-mobile.webp",
    "coverAlt": "Масленичный костёр зимним вечером",
    "photoCount": 20,
    "sourceUrl": "https://disk.yandex.ru/d/MarATO9dAsHSgA",
    "photos": [
      {
        "src": "photo-01.webp",
        "alt": "Белый храм с синими куполами зимой",
        "caption": "Зимний город",
        "layout": "portrait"
      },
      {
        "src": "photo-02.webp",
        "alt": "Заснеженные дома у леса",
        "caption": "Зимний пейзаж",
        "layout": "portrait"
      },
      {
        "src": "photo-03.webp",
        "alt": "Деревня у леса под свежим снегом",
        "caption": "Дорога за городом",
        "layout": "wide"
      },
      {
        "src": "photo-04.webp",
        "alt": "Старинная церковь среди зимних крыш",
        "caption": "Городская архитектура",
        "layout": "portrait"
      },
      {
        "src": "photo-05.webp",
        "alt": "Историческая роспись на фасаде старого дома",
        "caption": "История на стенах",
        "layout": "square"
      },
      {
        "src": "photo-06.webp",
        "alt": "Зимняя сцена у окна",
        "caption": "Момент поездки",
        "layout": "portrait"
      },
      {
        "src": "photo-07.webp",
        "alt": "Старинная городская иллюстрация на стене",
        "caption": "Городские истории",
        "layout": "wide"
      },
      {
        "src": "photo-08.webp",
        "alt": "Деревянный дом под снегом",
        "caption": "Старинная улица",
        "layout": "wide"
      },
      {
        "src": "photo-09.webp",
        "alt": "Фрагмент росписи на историческом фасаде",
        "caption": "Городские детали",
        "layout": "wide"
      },
      {
        "src": "photo-10.webp",
        "alt": "Лошади на зимнем пастбище",
        "caption": "За городом",
        "layout": "wide"
      },
      {
        "src": "photo-11.webp",
        "alt": "Лошади на заснеженном поле",
        "caption": "Сельский пейзаж",
        "layout": "wide"
      },
      {
        "src": "photo-12.webp",
        "alt": "Масленичное чучело перед праздником",
        "caption": "Проводы зимы",
        "layout": "portrait"
      },
      {
        "src": "photo-13.webp",
        "alt": "Экспонат музея космонавтики под стеклянным куполом",
        "caption": "Космос в музее",
        "layout": "portrait"
      },
      {
        "src": "photo-14.webp",
        "alt": "Макет космического аппарата в экспозиции",
        "caption": "Космическая история",
        "layout": "portrait"
      },
      {
        "src": "photo-15.webp",
        "alt": "Космическая техника в музейном зале",
        "caption": "Музейная коллекция",
        "layout": "portrait"
      },
      {
        "src": "photo-16.webp",
        "alt": "Планетоход на музейной площадке",
        "caption": "Исследование космоса",
        "layout": "wide"
      },
      {
        "src": "photo-17.webp",
        "alt": "Космический аппарат среди экспонатов",
        "caption": "Музей космонавтики",
        "layout": "wide"
      },
      {
        "src": "photo-18.webp",
        "alt": "Макет ракеты в музейной экспозиции",
        "caption": "Техника и история",
        "layout": "portrait"
      },
      {
        "src": "photo-19.webp",
        "alt": "Спутник в зале музея",
        "caption": "Космические открытия",
        "layout": "portrait"
      }
    ]
  },
  {
    "slug": "pereslavl-yaroslavl-vyatskoe",
    "title": "Переславль-Залесский — Ярославль — Вятское",
    "date": "Апрель 2026",
    "description": "Весенний маршрут по древним городам, монастырям и музейным улицам Ярославской земли.",
    "cover": "cover.webp",
    "coverMobile": "cover-mobile.webp",
    "coverAlt": "Автомобили участников у старинной каменной арки",
    "photoCount": 20,
    "sourceUrl": "https://disk.yandex.ru/d/LbT7LHepjAzUMg",
    "photos": [
      {
        "src": "photo-01.webp",
        "alt": "Кирпичная колокольня среди весенних деревьев",
        "caption": "Городской силуэт",
        "layout": "portrait"
      },
      {
        "src": "photo-02.webp",
        "alt": "Путешественники у белого храма",
        "caption": "Остановка в городе",
        "layout": "wide"
      },
      {
        "src": "photo-03.webp",
        "alt": "Старинная церковь с золотыми куполами",
        "caption": "Храмовая архитектура",
        "layout": "wide"
      },
      {
        "src": "photo-04.webp",
        "alt": "Башня древнего монастыря и старые стены",
        "caption": "Крепостные стены",
        "layout": "wide"
      },
      {
        "src": "photo-05.webp",
        "alt": "Красный спортивный автомобиль у исторического дома",
        "caption": "Автомобиль на маршруте",
        "layout": "portrait"
      },
      {
        "src": "photo-06.webp",
        "alt": "Красная церковь среди весеннего сада",
        "caption": "Монастырский ансамбль",
        "layout": "wide"
      },
      {
        "src": "photo-07.webp",
        "alt": "Старинный храм за деревьями",
        "caption": "Архитектура маршрута",
        "layout": "wide"
      },
      {
        "src": "photo-08.webp",
        "alt": "Купола и резные детали старой церкви",
        "caption": "Исторические детали",
        "layout": "portrait"
      },
      {
        "src": "photo-09.webp",
        "alt": "Высокая колокольня над улицей",
        "caption": "Городская архитектура",
        "layout": "portrait"
      },
      {
        "src": "photo-10.webp",
        "alt": "Белый автомобиль на тихой улице с деревянными домами",
        "caption": "Деревянные улицы",
        "layout": "wide"
      },
      {
        "src": "photo-11.webp",
        "alt": "Гости у старинной церкви на площади",
        "caption": "Прогулка по городу",
        "layout": "portrait"
      },
      {
        "src": "photo-12.webp",
        "alt": "Белый храм среди старых улиц",
        "caption": "Старинный город",
        "layout": "portrait"
      },
      {
        "src": "photo-13.webp",
        "alt": "Весенний берег и широкий вид на озеро",
        "caption": "Озёрный пейзаж",
        "layout": "wide"
      },
      {
        "src": "photo-14.webp",
        "alt": "Улица старого Ярославля",
        "caption": "Городская прогулка",
        "layout": "wide"
      },
      {
        "src": "photo-15.webp",
        "alt": "Исторические фасады и автомобили на улице",
        "caption": "На городских улицах",
        "layout": "wide"
      },
      {
        "src": "photo-16.webp",
        "alt": "Церкви и колокольни на фоне ясного неба",
        "caption": "Купола и колокольни",
        "layout": "wide"
      },
      {
        "src": "photo-17.webp",
        "alt": "Мастерская и знакомство с народным ремеслом",
        "caption": "Ремесленные традиции",
        "layout": "portrait"
      },
      {
        "src": "photo-18.webp",
        "alt": "Старинное здание и автомобили участников",
        "caption": "Остановка по пути",
        "layout": "wide"
      },
      {
        "src": "photo-19.webp",
        "alt": "Автомобили едут по лесной дороге",
        "caption": "Весенняя дорога",
        "layout": "wide"
      }
    ]
  },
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
  {
    "slug": "kimry-torzhok-tver",
    "title": "Кимры — Торжок — Тверь",
    "date": "Август 2026",
    "description": "Деревянное зодчество, старые городские кварталы, реки и автомобили на дорогах Верхневолжья.",
    "cover": "cover.webp",
    "coverMobile": "cover-mobile.webp",
    "coverAlt": "Деревянная колокольня и автомобили участников",
    "photoCount": 20,
    "sourceUrl": "https://disk.yandex.ru/d/y68csa4Pl54p_A",
    "photos": [
      {
        "src": "photo-01.webp",
        "alt": "Старинная улица и автомобиль участников",
        "caption": "Въезд в город",
        "layout": "portrait"
      },
      {
        "src": "photo-02.webp",
        "alt": "Кирпичный фасад старого городского квартала",
        "caption": "Городская фактура",
        "layout": "portrait"
      },
      {
        "src": "photo-03.webp",
        "alt": "Деревянный дом среди зелени у воды",
        "caption": "Деревянное зодчество",
        "layout": "portrait"
      },
      {
        "src": "photo-04.webp",
        "alt": "Белый кабриолет у старой кирпичной стены",
        "caption": "Автомобиль у старых стен",
        "layout": "portrait"
      },
      {
        "src": "photo-05.webp",
        "alt": "Кирпичная арка старого здания",
        "caption": "История в деталях",
        "layout": "portrait"
      },
      {
        "src": "photo-06.webp",
        "alt": "Спортивные автомобили у старинного фасада",
        "caption": "Город и автомобили",
        "layout": "portrait"
      },
      {
        "src": "photo-07.webp",
        "alt": "Автомобили участников на зелёном лугу",
        "caption": "Остановка на маршруте",
        "layout": "wide"
      },
      {
        "src": "photo-08.webp",
        "alt": "Река и лесной берег Верхневолжья",
        "caption": "У воды",
        "layout": "wide"
      },
      {
        "src": "photo-09.webp",
        "alt": "Деревянная часовня под старыми деревьями",
        "caption": "Деревянная архитектура",
        "layout": "portrait"
      },
      {
        "src": "photo-10.webp",
        "alt": "Резной деревянный дом в Кимрах",
        "caption": "Дом с историей",
        "layout": "wide"
      },
      {
        "src": "photo-11.webp",
        "alt": "Усадьба на зелёном берегу реки",
        "caption": "Усадебный маршрут",
        "layout": "portrait"
      },
      {
        "src": "photo-12.webp",
        "alt": "Историческая усадьба на берегу",
        "caption": "Архитектура у воды",
        "layout": "wide"
      },
      {
        "src": "photo-13.webp",
        "alt": "Старинные городские дома и набережная",
        "caption": "Улицы Торжка",
        "layout": "wide"
      },
      {
        "src": "photo-14.webp",
        "alt": "Колокольня среди старых городских фасадов",
        "caption": "Городской силуэт",
        "layout": "portrait"
      },
      {
        "src": "photo-15.webp",
        "alt": "Деревянная многоярусная колокольня",
        "caption": "Деревянное зодчество",
        "layout": "portrait"
      },
      {
        "src": "photo-16.webp",
        "alt": "Автомобили у деревянного храма",
        "caption": "Остановка у храма",
        "layout": "portrait"
      },
      {
        "src": "photo-17.webp",
        "alt": "Белая церковь над старым городом",
        "caption": "Вид на город",
        "layout": "wide"
      },
      {
        "src": "photo-18.webp",
        "alt": "Излучина реки среди зелёных берегов",
        "caption": "Пейзаж Верхневолжья",
        "layout": "portrait"
      },
      {
        "src": "photo-19.webp",
        "alt": "Автомобиль на тенистой городской улице",
        "caption": "Дорога в городе",
        "layout": "wide"
      }
    ]
  },
  {
    "slug": "suzdal-september",
    "title": "Суздаль",
    "date": "Сентябрь 2026",
    "description": "Осенний Суздаль, классические автомобили и дорога, снятая прямо из путешествия.",
    "cover": "cover.webp",
    "coverMobile": "cover-mobile.webp",
    "coverAlt": "Автомобили участников на остановке в Суздале",
    "photoCount": 20,
    "sourceUrl": "https://disk.yandex.ru/d/Q30b9TB-XrSNSg",
    "photos": [
      {
        "src": "photo-01.webp",
        "alt": "Оранжевый ретроавтомобиль в музейном зале",
        "caption": "Автомобильная коллекция",
        "layout": "portrait"
      },
      {
        "src": "photo-02.webp",
        "alt": "Классический автомобиль крупным планом",
        "caption": "Музей ретроавтомобилей",
        "layout": "wide"
      },
      {
        "src": "photo-03.webp",
        "alt": "Красный ретроавтомобиль в экспозиции",
        "caption": "Классика на выставке",
        "layout": "portrait"
      },
      {
        "src": "photo-04.webp",
        "alt": "Porsche и другие автомобили на остановке",
        "caption": "Встреча участников",
        "layout": "portrait"
      },
      {
        "src": "photo-05.webp",
        "alt": "Вид с автомобиля на дороге к городу",
        "caption": "Из окна машины",
        "layout": "portrait"
      },
      {
        "src": "photo-06.webp",
        "alt": "Дорога сквозь осенние деревья",
        "caption": "Осенняя дорога",
        "layout": "portrait"
      },
      {
        "src": "photo-07.webp",
        "alt": "Автомобили у белых стен старого монастыря",
        "caption": "Автомобили у старых стен",
        "layout": "portrait"
      },
      {
        "src": "photo-08.webp",
        "alt": "Спортивные автомобили во дворе монастыря",
        "caption": "Остановка в Суздале",
        "layout": "portrait"
      },
      {
        "src": "photo-09.webp",
        "alt": "Автомобили участников на осенней стоянке",
        "caption": "Автомобильный маршрут",
        "layout": "wide"
      },
      {
        "src": "photo-10.webp",
        "alt": "Белый Porsche у взлётной полосы",
        "caption": "Автомобиль и аэродром",
        "layout": "portrait"
      },
      {
        "src": "photo-11.webp",
        "alt": "Небольшой самолёт в ангаре",
        "caption": "Авиационная коллекция",
        "layout": "wide"
      },
      {
        "src": "photo-12.webp",
        "alt": "Белый спортивный автомобиль на аэродроме",
        "caption": "На аэродроме",
        "layout": "portrait"
      },
      {
        "src": "photo-13.webp",
        "alt": "Красный автомобиль едет по мокрой осенней дороге",
        "caption": "В дороге · кадр из видео",
        "layout": "portrait"
      },
      {
        "src": "photo-14.webp",
        "alt": "Автомобили участников у белой монастырской стены",
        "caption": "Остановка у монастыря · кадр из видео",
        "layout": "portrait"
      },
      {
        "src": "photo-15.webp",
        "alt": "Колонна автомобилей едет по старой городской улице",
        "caption": "Улицы Суздаля · кадр из видео",
        "layout": "portrait"
      },
      {
        "src": "photo-16.webp",
        "alt": "Спортивный автомобиль едет по загородной дороге",
        "caption": "Загородный маршрут · кадр из видео",
        "layout": "portrait"
      },
      {
        "src": "photo-17.webp",
        "alt": "Автомобиль и самолёт на аэродроме",
        "caption": "Аэродром · кадр из видео",
        "layout": "portrait"
      },
      {
        "src": "photo-18.webp",
        "alt": "Белый Porsche у небольшой взлётной полосы",
        "caption": "Porsche в пути · кадр из видео",
        "layout": "portrait"
      },
      {
        "src": "photo-19.webp",
        "alt": "Небольшой самолёт на аэродроме",
        "caption": "Авиационная остановка · кадр из видео",
        "layout": "portrait"
      }
    ]
  },
  {
    "slug": "klin-zavidovo-tver",
    "title": "Клин — Завидово — Тверь",
    "date": "Ноябрь 2026",
    "description": "Музейные коллекции, исторические здания и вечерняя Тверь в одном осеннем путешествии.",
    "cover": "cover.webp",
    "coverMobile": "cover-mobile.webp",
    "coverAlt": "Ярко освещённое здание на вечерней улице",
    "photoCount": 20,
    "sourceUrl": "https://disk.yandex.ru/d/W04y66SAtzReRw",
    "photos": [
      {
        "src": "photo-01.webp",
        "alt": "Предметы старинной коллекции в музейной витрине",
        "caption": "Музейная остановка",
        "layout": "portrait"
      },
      {
        "src": "photo-02.webp",
        "alt": "Интерьер дома-музея с мебелью и экспонатами",
        "caption": "История в интерьере",
        "layout": "portrait"
      },
      {
        "src": "photo-03.webp",
        "alt": "Стол у окна в старом доме",
        "caption": "Домашние детали",
        "layout": "portrait"
      },
      {
        "src": "photo-04.webp",
        "alt": "Гостиная в историческом доме",
        "caption": "Интерьер усадьбы",
        "layout": "portrait"
      },
      {
        "src": "photo-05.webp",
        "alt": "Мебель и картины в старинном интерьере",
        "caption": "Усадебная история",
        "layout": "portrait"
      },
      {
        "src": "photo-06.webp",
        "alt": "Церковная колокольня осенним днём",
        "caption": "Городской силуэт",
        "layout": "portrait"
      },
      {
        "src": "photo-07.webp",
        "alt": "Старинная усадьба среди деревьев",
        "caption": "Усадебный маршрут",
        "layout": "portrait"
      },
      {
        "src": "photo-08.webp",
        "alt": "Колонны исторического городского здания",
        "caption": "Архитектура Твери",
        "layout": "portrait"
      },
      {
        "src": "photo-09.webp",
        "alt": "Белый храм с синими куполами",
        "caption": "Храмовая архитектура",
        "layout": "portrait"
      },
      {
        "src": "photo-10.webp",
        "alt": "Зелёный купол и старинный фасад",
        "caption": "Городские детали",
        "layout": "portrait"
      },
      {
        "src": "photo-11.webp",
        "alt": "Светлый исторический фасад на улице",
        "caption": "Улицы старого города",
        "layout": "portrait"
      },
      {
        "src": "photo-12.webp",
        "alt": "Парадный портрет в золочёной раме в музее",
        "caption": "Музейные коллекции",
        "layout": "portrait"
      },
      {
        "src": "photo-13.webp",
        "alt": "Табличка о кабинете великой княгини Екатерины Павловны",
        "caption": "Кабинет Екатерины Павловны",
        "layout": "portrait"
      },
      {
        "src": "photo-14.webp",
        "alt": "Колокольня на фоне вечернего неба",
        "caption": "Вечерний город",
        "layout": "portrait"
      },
      {
        "src": "photo-15.webp",
        "alt": "Синяя церковь в вечерней подсветке",
        "caption": "Вечерняя архитектура",
        "layout": "portrait"
      },
      {
        "src": "photo-16.webp",
        "alt": "Старинные вещи в музейной витрине",
        "caption": "Музейные коллекции",
        "layout": "portrait"
      },
      {
        "src": "photo-17.webp",
        "alt": "Памятник на площади после заката",
        "caption": "Городская история",
        "layout": "portrait"
      },
      {
        "src": "photo-18.webp",
        "alt": "Подсвеченный городской ансамбль ночью",
        "caption": "Тверь вечером",
        "layout": "portrait"
      },
      {
        "src": "photo-19.webp",
        "alt": "Встреча участников в музейном зале",
        "caption": "Впечатления поездки",
        "layout": "portrait"
      }
    ]
  }
] as TripGalleryAlbum[]).reverse();

export const tripGalleryImageRoot = (slug: string) => `/images/trips/${slug}`;
