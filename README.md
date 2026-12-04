# MaxxEvo Tour

Адаптивный сайт-визитка клуба авторских автомобильных путешествий. Проект собран на Next.js, Tailwind CSS и Framer Motion и публикуется через GitHub Pages на домене `maxxevotour.ru`.

## Разработка

```bash
npm install
npm run dev
```

## Публикация

Push в `main` запускает GitHub Actions. Next.js собирает статический сайт в `out/`, после чего workflow публикует его в GitHub Pages.

Изображения хранятся в `public/images`, видео — в `public/video`. Исходные кадры сайта взяты из предоставленного архива; для мобильного hero используется отдельная вертикальная фотография.
