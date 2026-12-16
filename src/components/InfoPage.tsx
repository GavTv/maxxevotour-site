import Link from "next/link";

const pages: Record<string, { title: string; paragraphs: string[] }> = {
  "style-guide": { title: "О проекте", paragraphs: ["MaxxEvo Tour — авторские автомобильные путешествия по России.", "Мы объединяем города, архитектуру и красивые дороги в маршруты, которые помогают увидеть страну по-новому."] },
  licenses: { title: "Источники", paragraphs: ["На сайте используются материалы MaxxEvo Tour, фотографии российских городов и шрифт General Sans.", "Информация о маршрутах, датах и условиях поездки уточняется при обращении."] },
  changelog: { title: "Обновления", paragraphs: ["Русская версия сайта о путешествиях по России: направления, карусель городов, впечатления гостей, ответы на вопросы и форма связи."] },
  service: { title: "Путешествия по России", paragraphs: ["Авторские автомобильные маршруты", "Поездки по историческим городам", "Архитектура и культурное наследие", "Индивидуальный подбор направления"] },
};

export function InfoPage({ slug }: { slug: string }) {
  const page = pages[slug] ?? pages["style-guide"];
  return <main className="homura h-subpage"><header className="h-header"><div className="h-container h-header__inner"><Link className="homura-mark" href="/" aria-label="MaxxEvo Tour — главная"><span className="homura-wordmark">MaxxEvo<small>TOUR</small></span></Link><Link href="/" className="h-text-link">На главную</Link></div></header><div className="h-container"><p className="h-eyebrow"><span/>Путешествия по России</p><h1>{page.title}</h1>{page.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}{slug === "licenses" && <><p>Фото первого экрана — <a href="https://www.pexels.com/photo/red-sports-car-driving-on-scenic-countryside-road-32647494/" target="_blank" rel="noreferrer">Quentin Martinez, Pexels</a>. Для телефонов использован фрагмент того же снимка.</p><p>Фото реки Оки у Тарусы: <a href="https://commons.wikimedia.org/wiki/File:Tarusa_OkaRiver_020_2434.jpg" target="_blank" rel="noreferrer">Ludvig14, Wikimedia Commons</a>. <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Изображение кадрировано для карточки билета.</p></>}{slug === "service" && <p><Link className="h-button" href="/#contact">Связаться с нами</Link></p>}</div></main>;
}
