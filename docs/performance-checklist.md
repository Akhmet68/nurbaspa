# Performance checklist для NurBaspa

## Lighthouse

Цель:

- Performance: 95+
- Accessibility: 95+
- SEO: 95+
- Best Practices: 95+

Проверить:

1. `npm run build`
2. `npm run preview`
3. Chrome DevTools → Lighthouse → Mobile → Analyze

## Chrome Performance tab

Проверить:

- нет длинных задач Long Task больше 50 ms;
- нет постоянных layout recalculation при scroll;
- анимации идут через Composite Layers;
- FPS держится около 60;
- карта и тяжёлые блоки не грузятся на первом экране.

Что тюнить:

- заменить реальные изображения на WebP/AVIF;
- использовать `srcset` и `sizes`;
- не вставлять тяжёлый iframe карты до взаимодействия пользователя;
- держать JS bundle минимальным;
- вынести тяжёлые расчёты в Web Worker, если появится сложный прайсинг.

## Mobile проверка

Проверить на телефоне:

- burger-меню открывается без рывков;
- sticky-кнопка “Заказать” не перекрывает важные поля;
- форма удобно заполняется одной рукой;
- input type для телефона открывает цифровую клавиатуру;
- клики по WhatsApp и 2ГИС работают.

## Accessibility

Проверить:

- Tab-навигация проходит по кнопкам и ссылкам;
- есть focus states;
- contrast текста достаточный;
- форма имеет понятные label;
- success/error сообщения видны и озвучиваются через `aria-live`.

## SEO

Проверить:

- один H1 на странице;
- title/description заполнены;
- Open Graph есть;
- Schema.org LocalBusiness валидируется;
- sitemap.xml и robots.txt открываются;
- URL канонический заменён на реальный домен.
