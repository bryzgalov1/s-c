# s-c — screen capture

[![React 19](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white&style=flat-square)](https://www.typescriptlang.org)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white&style=flat-square)](https://vite.dev)
[![Jotai 3](https://img.shields.io/badge/Jotai-3-18181b?style=flat-square)](https://jotai.org)

> Скриншот с рамкой, стрелкой и подписью — из браузера сразу в буфер обмена или в файл.

**s-c** — SPA для быстрой разметки скриншотов. Захватите экран, окно или вкладку прямо в браузере (Screen Capture API) — либо вставьте снимок из буфера обмена (Print Screen → Ctrl+V) — и поверх него нарисуйте рамки, стрелки, подписи или закройте фрагмент мозаикой. Готовый результат — PNG в буфере обмена или файле.

Бэкенда нет: снимки и разметка не покидают браузер.

🌐 **Живая демка:** https://bryzgalov1.github.io/s-c/

![Пример размеченного скриншота в редакторе](src/pages/Home/hero.png)

## Возможности

**Снимок:**
- захват экрана, окна или вкладки через `getDisplayMedia` — без установки программ;
- вставка из буфера обмена — Ctrl+V на главной;
- демо-образцы, чтобы попробовать без захвата.

**Разметка:**
- пять фигур: рамка, блюр, стрелка, ломаная стрелка, текст;
- блюр — шахматная мозаика поверх фрагмента: закрывайте пароли, токены и личные данные;
- цвет и толщина линий, размер шрифта; дефолты для новых фигур;
- перетаскивание фигур, ресайз за уголки; у стрелок — ручки начала, излома и конца;
- список фигур с порядком наложения (поднять / опустить / удалить).

**Дальше:**
- кадрирование на отдельном экране;
- экспорт PNG в буфер обмена или в файл;
- светлая и тёмная темы;
- работа не пропадает: метаданные — в localStorage, изображения — в IndexedDB.

## Демо

Страница `/demo` — три образца: светлая тема, редактор и тёмная тема. Клик по образцу открывает его в редакторе.

<div align="center">
  <img src="src/pages/Demo/screen1.png" width="32%" alt="Главная страница — светлая тема" />
  <img src="src/pages/Demo/screen2.png" width="32%" alt="Редактор с разметкой" />
  <img src="src/pages/Demo/screen3.png" width="32%" alt="Главная страница — тёмная тема" />
</div>

## Стек

| Слой | Технологии |
|---|---|
| UI | React 19, TypeScript, CSS Modules |
| Роутинг | react-router-dom 7 (HashRouter — работает с GitHub Pages) |
| Состояние | Jotai 3 — атомы вместо редьюсеров |
| Хранение | localStorage (метаданные) + IndexedDB через idb (изображения) |
| Графика | Canvas 2D — все фигуры нарисованы вручную, без библиотек |
| Сборка | Vite 8, ESLint (flat config), knip |

## Как устроено

- **[src/store/](src/store/)** — состояние на jotai-атомах: `srcsAtom` (карта «srcUid → метаданные + фигуры») с персистом в localStorage; dataURL изображений — отдельный атом с IndexedDB; мутации — только write-атомы (`addSrcAtom`, `addFigureAtom`, `setFigureRectAtom`, …).
- **[src/blocks/CanvasBlock/](src/blocks/CanvasBlock/)** — фигуры рисуются вручную на 2D-canvas (`drawRectangle`, `drawArrow`, `drawBrokenArrow`, `drawText`, `drawBlur`), устаревшие кадры отменяются флагом `cancelled`.
- **Drag без библиотек** — [src/blocks/DragBlock/](src/blocks/DragBlock/) на чистых пропсах `position`/`setPosition`: Pointer Events + rAF-цикл, который живёт только во время перетаскивания; [src/blocks/ResizeFigure/](src/blocks/ResizeFigure/) собирает из него рамку выделения и ручки.
- **Быстрый драг на canvas** — фон кэшируется в offscreen-канвас двумя слоями (under/over), на каждом кадре рисуется только перетаскиваемая фигура.
- **Темы** — дизайн-токены на CSS-переменных в [src/index.css](src/index.css); «миллиметровка» рабочей зоны — градиенты, а не картинка; шрифты IBM Plex Sans и IBM Plex Mono — self-hosted woff2.

## Разработка

```bash
npm install
npm run dev   # http://localhost:8177
```

| Команда | Что делает |
|---|---|
| `npm run dev` | dev-сервер Vite (порт 8177) |
| `npm run build` | проверка типов + сборка в `docs/` |
| `npm run tscheck` | только проверка типов |
| `npm run lint` | ESLint |
| `npm run knip` | поиск мёртвого кода |
| `npm test` | vitest — jsdom и fake-indexeddb настроены, первые тесты в планах |
| `npm run preview` | предпросмотр собранной сборки |

Код: табы, строгий TypeScript (`verbatimModuleSyntax`, `noUnusedLocals`, `erasableSyntaxOnly`), без алиасов путей.

## Деплой на GitHub Pages

`npm run build` кладёт сайт в `docs/` — GitHub Pages публикует этот каталог ветки `main`. В [vite.config.ts](vite.config.ts) задан `base: './'`, роутинг — HashRouter, поэтому приложение целиком работает с project-пути `…/s-c/` без настройки сервера.
