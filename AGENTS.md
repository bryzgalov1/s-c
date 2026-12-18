# AGENTS.md

Инструкции для AI-агентов (GitHub Copilot, Claude Code и др.), работающих с этим репозиторием. Общение, UI-тексты и комментарии — на русском.

## Проект

«s-c» (screen-capture) — SPA для создания и аннотирования скриншотов: захват экрана (Screen Capture API) или вставка изображения из буфера → редактор с фигурами (рамка, блюр, стрелка, ломаная стрелка, текст) на 2D-canvas → экспорт PNG в буфер обмена или файл. Деплой — GitHub Pages: сборка кладётся в `docs/` и коммитится, сайт публикуется из каталога docs; поэтому `base: './'` и HashRouter. Публичное описание для людей — в README.md; источник знаний о коде — этот файл.

Стек: React 19, TypeScript, Vite 8, react-router-dom 7, jotai 3 (состояние), idb (IndexedDB), clsx, fast-deep-equal. Тестовый стек — vitest 5 + @testing-library/react (jsdom + fake-indexeddb), но тестовых файлов пока нет. Бэкенда и fetch-запросов нет — «внешний мир» это только браузерные API: `getDisplayMedia`, Clipboard API, Canvas 2D, localStorage, IndexedDB.

## Команды

- `npm run dev` — dev-сервер Vite (порт 8177 задан в [vite.config.ts](vite.config.ts))
- `npm run build` — `tsc -b && vite build` (сборка с проверкой типов; результат — в `docs/`, для GitHub Pages)
- `npm run tscheck` — только проверка типов: `tsc -p tsconfig.app.json --noEmit`
- `npm run lint` — ESLint: `eslint .` (flat config; линтует `src/**/*.{ts,tsx}`, `globalIgnores` — `dist`)
- `npm test` — `vitest run`; тестовых файлов нет — «No test files found» и exit 1 ожидаемы, это не поломка. Среда настроена: jsdom + fake-indexeddb + [src/test/setup.ts](src/test/setup.ts) (cleanup после каждого теста, заглушки `URL.createObjectURL`/`revokeObjectURL`). jsdom не реализует 2D-контекст канваса — при появлении тестов канваса его придётся мокать вручную.
- `npm run knip` — поиск мёртвого кода и неиспользуемых зависимостей (конфиг — [knip.ts](knip.ts), entry `src/main.tsx`)
- `npm run preview` — предпросмотр собранной сборки

После изменений прогоняй `npm run tscheck`, `npm run lint`.

## Архитектура

Точка входа: [index.html](index.html) → [src/main.tsx](src/main.tsx) (StrictMode) → [src/app/Root.tsx](src/app/Root.tsx) (HashRouter) → [src/app/AppRoutes.tsx](src/app/AppRoutes.tsx). `main.tsx` импортирует [src/utils/theme.ts](src/utils/theme.ts) до `index.css` — тема применяется без вспышки. Root монтирует: `<HashRouter><AppRoutes/></HashRouter>`, `RestoreDataUrls` (восстановление dataURL из IndexedDB через `restoreDataUrlsAtom` + `useLoading('restoreDataUrls')`), `Toasts`, `RootLoading` — тосты и загрузка вне ErrorBoundary/Suspense, переживают смену маршрута. AppRoutes: `lazy`-страницы в `Suspense` внутри `ErrorBoundary` (`resetKey = location.key`, fallback — `Fallback`); здесь же глобально вызывается `useClipboardImage` (вставка из буфера на любой странице). Маршруты: `/` (Home — вставка из буфера / захват экрана), `/demo` (выбор демо-скриншота), `/draw/:srcUid` (редактор), `/crop/:srcUid` (кадрирование), `*` → NoMatch.

Состояние — jotai-атомы в [src/store/](src/store/). Персист разделён: метаданные — в localStorage, изображения (dataURL) — в IndexedDB:

- [srcs/atoms.ts](src/store/srcs/atoms.ts) — главный стор: `srcsAtom = atomWithStorage<TSrcs>('s-c--srcs', {}, createJSONStorage(() => window.localStorage), {getOnInit: true})`. Карта `srcUid → TSrc` сама и есть стор (вложенности `{srcs: …}` нет). Хранит метаданные `{srcUid, dataUrl, width, height, figures}`; поле `dataUrl` в персисте всегда `''`. `getOnInit: true` — сохранённое значение читается сразу при создании атома.
- [dataUrlsAtom.ts](src/store/dataUrlsAtom.ts) — карта `srcUid → dataUrl` в памяти (без персиста) + write-атомы `setDataUrlAtom`/`removeDataUrlAtom`/`restoreDataUrlsAtom`. IndexedDB — в [db/srcUidStore.ts](src/store/db/srcUidStore.ts) (idb: БД `s-c`, object store `dataUrlStore`, v2; запись — `updateDataUrl` = `db.put`, удаление — `deleteDataUrl`, чтение всех — `getAllDataUrls` курсором). `restoreDataUrlsAtom` идемпотентен (StrictMode): пропускает уже загруженные и srcUid, которых нет в метаданных.
- [srcs/actionsSrc.ts](src/store/srcs/actionsSrc.ts) — write-атомы поверх srcsAtom: `addSrcAtom` (async, возвращает srcUid; uid = `getFormatDateString(now, 'yyyy-mm-dd--hh-mi-ss')` + `getSrcUid` — при коллизии суффикс `--1`, `--2`…; dataUrl пишется в IndexedDB через `setDataUrlAtom`), `setSrcAndEmptyFiguresAtom` (кадрирование; молча сбрасывает `figures: []` — имя раскрывает), `removeSrcAtom` (заодно удаляет dataUrl из IndexedDB).
- [srcs/actionsFigure.ts](src/store/srcs/actionsFigure.ts) — `addFigureAtom` (uid = `getFigureUid` → `'{type} {n}'`; блюр вставляется в **начало** массива — всегда под остальными фигурами, прочие — в конец), `removeFigureAtom`, `setFigureRectAtom` (точечно, для драга), `setFigureAtom`, `setFigureUpAtom`/`setFigureDownAtom` (z-order = порядок в массиве figures; последняя — самая верхняя).
- [srcs/selectors.ts](src/store/srcs/selectors.ts) — селекторы-фабрики: `getSrcDataAtom(srcUid)` (метаданные из srcsAtom + dataUrl из dataUrlsAtom; `null`, если src нет), `getSrcFiguresAtom(srcUid)`, `getFigureAtom(srcUid, figureUid)`, `getFigureDataColorAtom(srcUid, figureUid)` (цвет для свотча в списке; `null` для блюра). Инстансы не кэшируются — новый атом на каждый вызов; кэш переложен на хуки-потребители (`useMemo` + `selectAtom(…, equal)`).
- [srcs/index.ts](src/store/srcs/index.ts) — баррель зоны (atoms + selectors + actions) — единственный публичный вход для остального кода.
- [focusedFigureUidAtom.ts](src/store/focusedFigureUidAtom.ts) — `focusedFigureUidAtom`: uid выделенной фигуры, `''` — выделения нет. Простой атом в памяти, без персиста и вне srcsAtom.
- [dragFigureAtom.ts](src/store/dragFigureAtom.ts) — `dragFigureAtom`: boolean «идёт драг». Ставится из `ResizeFigure` (через `setDrag` каждого DragBlock). Во время драга `HoveredFigure` скрывается, рамка/уголки меняют вид.
- [defaultsAtom.ts](src/store/defaultsAtom.ts) — дефолты новых фигур (цвет/ширина), `atomWithStorage` в localStorage (`s-c--defaults`, `getOnInit: true`) + `setDefaultColorAtom`/`setDefaultWidthAtom`.
- [loadingAtom.ts](src/store/loadingAtom.ts) — очередь операций загрузки (карта `loadingUid → true`; `addLoadingAtom`/`removeLoadingAtom`).
- [toastsAtom.ts](src/store/toastsAtom.ts) — очередь тостов: массив `{uid, kind: 'err' | 'info', msg}`; `addToastAtom`/`removeToastAtom`; uid генерируется в `useBeep` через `getUid()`.
- [canvasActionsAtom.ts](src/store/canvasActionsAtom.ts) — `canvasGetBlobAtom: atom<(() => Promise<Blob>) | null>` — атом-держатель API Canvas для экспорта PNG. Функцию кладёт `CanvasBlock` в эффекте и снимает (`null`) на unmount. В атоме лежит функция — известная слабость (осознанная).
- [layoutBoardSectionMainViewportAtom.ts](src/store/layoutBoardSectionMainViewportAtom.ts) — размер вьюпорта рабочей зоны LayoutBoard (`TSize | null`); ставится из LayoutBoard, потребляется DrawSidebar (стартовый rect новых фигур) и Crop (начальная рамка кадрирования).

Хуки — [src/hooks/](src/hooks/):

- `useTick(callback, isActive)` — rAF-цикл живёт только пока `isActive` (запуск на pointerdown, останов на pointerup); callback в ref, смена identity цикл не пересоздаёт.
- `useGetPointerPosition` — ref с позицией курсора + статус указателя UP/DOWN; `pointerdown/up/cancel` вешаются с `{capture: true}` и снимаются с теми же аргументами.
- `useArrows` — keydown стрелок: `callback(key: 'LEFT'|'RIGHT'|'UP'|'DOWN', {shiftKey})`; игнорирует поля ввода (INPUT/TEXTAREA/SELECT/contentEditable) и сочетания ctrl/meta/alt. Потребитель — `ResizeFigure`: двигает/ресайзит активную часть фигуры на 1 px, с Shift — на 10 px.
- `useClipboardImageFile` — слушатель `paste` на document → File-картинка из буфера (тост «Пусто!», если картинки нет).
- `useClipboardImage` — глобальный сценарий вставки (вызывается в AppRoutes): file → dataURL → `addSrc` → `/draw/:uid`.
- `useElementSize` / `useElementRectSize` — ResizeObserver; `useElementRectSize` меряет border-box с поправкой на ширину скроллбара (вьюпорт CanvasBoard).
- `useSrcData`, `useFigure`, `useFiguresData`, `useSrcsUid` — `useMemo`-обёртки над фабриками селекторов + `selectAtom(…, equal)` (fast-deep-equal): подписчик ререндерится только при реальном изменении значения. `useFigureDataColor` — то же через `useStore` + `store.sub` (без ререндера на каждый тик драга).
- `useGoToPage`, `useIsMounted`, `useLoading` (uid = `${key}--${getUid()}` в `useState`), `useBeep` (тосты `err`/`info`).

Рендер и интерактив редактора — в [src/blocks/](src/blocks/):

- [CanvasBlock/](src/blocks/CanvasBlock/) — отрисовка на 2D-canvas тремя слоями: фон-изображение (offscreen, кэш декодированного изображения по `dataUrl`+`width`+`height`; асинхронная гонка отменяется флагом `cancelled` на unmount) → фигуры до выделенной (offscreen, кэш по `figuresString` — JSON с отсортированными ключами объектов) → выделенная фигура рисуется прямо в главный канвас → фигуры после неё (offscreen с кэшем). Разделение — [separateFigures.ts](src/blocks/CanvasBlock/separateFigures.ts); подписка на изменения — `store.sub(getSrcFiguresAtom)` (компонент не ререндерится, только перерисовывается канвас). Во время драга перерисовывается лишь выделенная фигура поверх кэшированных слоёв, z-order сохраняется. draw-функции — [drawRectangle.ts](src/blocks/CanvasBlock/drawRectangle.ts), [drawArrow.ts](src/blocks/CanvasBlock/drawArrow.ts), [drawBrokenArrow.ts](src/blocks/CanvasBlock/drawBrokenArrow.ts), [drawText.ts](src/blocks/CanvasBlock/drawText.ts), [drawBlur.ts](src/blocks/CanvasBlock/drawBlur.ts) (блюр — шахматная мозаика: тайл 2×2 клетки по 8 px, кэшируется на уровне модуля). Кладёт `toBlob(): Promise<Blob>` (через `getCanvasElementBlob`) в `canvasGetBlobAtom`.
- [CanvasBoard/](src/blocks/CanvasBoard/) — обёртка канваса: центрирование блока, нормализация отрицательных координат (origin + размеры сцены + автоподмотка `scrollLeft/scrollTop` в `useLayoutEffect`), DragBlock перетаскивания сцены. Вьюпорт — `useElementRectSize` (border-box: появление скроллбаров не «откатывает» центрирование).
- [HoveredFigure/](src/blocks/HoveredFigure/) — слой под курсором: hit-test по координатам (перебор с конца массива — верхняя фигура первая), подсветка `HoveredBlock`-ом, клик — фокус фигуры, pointerdown мимо фигур — сброс фокуса. Во время драга скрыт (`dragFigureAtom`).
- [DragFigure/](src/blocks/DragFigure/) — выделенная фигура → `ResizeFigure`; rect пишется в стор через `setFigureRectAtom` на каждый кадр драга. У стрелок/ломаных стрелок части — `['rect', 'x1y1', 'x2y2']` (рамка + ручки начала и конца), у остальных — все 5 (рамка + 4 уголка).
- [ResizeFigure/](src/blocks/ResizeFigure/) — рамка выделения и ручки: на каждую часть свой [DragBlock/](src/blocks/DragBlock/) (`zIndex: 999`); активная часть (`focusedPart`) — state; `useArrows` двигает/ресайзит её с клавиатуры (1 px, Shift — 10 px). Тот же компонент — рамка кадрирования в Crop (без записи в стор).
- [DragBlock/](src/blocks/DragBlock/) — перетаскивание на чистых пропсах `position`/`setPosition` (+ `setDrag`, `zIndex`): `transform: translate`, глобальные pointer-данные из `useGetPointerPosition`, rAF-цикл `useTick` живёт только во время драга (state `isDragging` + синхронный `dragRef`); останов — по статусу указателя UP/cancel.
- [ConfigFigure/](src/blocks/ConfigFigure/) — панель свойств выделенной фигуры (видна при `focusedFigureUid !== ''`): RectProps (X/Y/ширина/высота — InputNumber) + типозависимые RectangleProps (borderWidth/borderColor), ArrowProps/BrokenArrowProps (color/width), TextProps (text/color/fontSize); у блюра — только RectProps. Запись — `setFigureAtom`/`setFigureRectAtom`.
- [DrawSidebar/](src/blocks/DrawSidebar/) — левая панель: размер холста, экспорт («Копировать в буфер обмена» через `copyImagePngToClipboard`, «Сохранить PNG» через `download` + `getFileName(srcUid, 'png')`), переход на кадрирование, добавление всех фигур (стартовый rect — [getNewRect.ts](src/blocks/DrawSidebar/getNewRect.ts): по центру вьюпорта со случайным смещением; после добавления фигура получает фокус), дефолты цвета/ширины.
- [FiguresPanel/](src/blocks/FiguresPanel/) — правая панель: [ListFigures/](src/blocks/ListFigures/) (список фигур: обычные и блюры двумя разделами, `toReversed` — верхняя первая; у блюров нет кнопок z-order; строка — свотч цвета, заголовок из uid через `figureTitles`, кнопки «Выше»/«Ниже»/«Удалить») + ConfigFigure.

Страницы — [src/pages/](src/pages/):

- `Draw` — LayoutBoard (слева DrawSidebar, справа FiguresPanel) + CanvasBoard(CanvasWrap → CanvasBlock, HoveredFigure, DragFigure). Гейтов нет: `srcUid` берётся из params напрямую; при отсутствующем src CanvasWrap вернёт `null`.
- `Crop` — рамка кадрирования (`ResizeFigure`) + затемнение `Curtain` поверх CanvasBlock. Рамка — derive state в рендере (паттерн «храним предыдущее значение»): пересоздаётся при смене srcData/вьюпорта — в т.ч. на ресайз окна (известная слабость). «Применить»: blob из `canvasGetBlobAtom` → objectURL → [cropImg.ts](src/utils/cropImg.ts) → `setSrcAndEmptyFigures` → `/draw/:uid`.
- `Home` — вставка из буфера (Ctrl+V, обрабатывает глобальный `useClipboardImage`) / кнопка «Захват экрана» ([screenCapture/](src/utils/screenCapture/): `getDisplayMedia` → видео-кадр в canvas → dataURL; треки потока останавливаются) → `addSrc` → `/draw/:uid`. Картинка-герой — `hero.png` (используется и в README).
- `Demo` — три образца (`screen1–3.png`, тоже используются в README): `imageElementToDataURL` → `addSrc` → `/draw/:uid`.
- `NoMatch` — 404. Обе страницы-гейта из старой архитектуры (редирект на `/`) убраны.

Слои кода: [src/components/](src/components/) — общие UI-компоненты (Button, Header, Footer, LayoutMain/LayoutBoard, form/InputColor/InputNumber/InputTextArea, Loading, ThemeToggle, Toasts, SidebarCard, CanvasWrap, HoveredBlock), [src/blocks/](src/blocks/) — фичевые блоки редактора (см. выше), [src/utils/](src/utils/) — утилиты (включая screenCapture/, cropImg.ts, getSrcUid.ts, getFormatDateString.ts, getFigureUid.ts, getFileName.ts, getUid.ts, getNormRect.ts, getCropNormRect.ts, copyImagePngToClipboard.ts, download.ts, getCanvasElementBlob.ts, createImageElement.ts, imageElementToDataURL.ts, readFileAsDataURL.ts, getImageFileFromClipboard.ts, theme.ts), [src/hooks/](src/hooks/) — хуки. Новые UI-элементы — в `components/`, фичевые блоки редактора — в `blocks/`, хуки — в `hooks/`, утилиты — в `utils/`.

Типы в [src/types/](src/types/): `base.ts` (`TPosition` — кортеж `[x,y]`, `TSize` — `[width,height]`, `CSSPropertyColorList` — палитра 6 цветов, `DefaultColor '#FF0000'`, `DefaultBorderWidth 4`, `DefaultFontSize 30`), `figures.ts` (`TRect` `{x1,y1,x2,y2}`, `TFigure*` — 5 типов, `TFigurePost` — без uid), `srcs.ts` (`TSrc`, `TSrcs`, `TSrcPost`, `TSrcData` — TSrc без figures), `dataUrls.ts` (`TDataUrlEntry`), баррель `index.ts` (реэкспортирует всё).

Кнопки: [src/components/Button/](src/components/Button/) с пропом `variant` — `primary` (основное действие, заливка акцентом, по умолчанию), `secondary` (контур без заливки), `ghost` (тихое действие без рамки), `danger` (необратимое действие), `icon`/`icon-danger` (квадратные иконочные). Внешний вид вариантов — [style.module.css](src/components/Button/style.module.css); цвета только из токенов темы.

Header ([src/components/Header/](src/components/Header/)): ссылки «Главная»/«Демо» + по ссылке на каждый чертёж («Чертёж {srcUid}») с кнопкой удаления (`removeSrcAtom` + переход на `/`). Footer — [src/components/Footer/](src/components/Footer/) (ссылка на bryzgalov1.github.io).

Стили: микс CSS Modules (`*.module.css`) и обычных `.css`, без Tailwind и styled-components. Глобальная тема («чертёжная бумага»: серо-тёплая бумага, тушь, синька-акцент `#2e5fbf`, красный — только danger) — дизайн-токены light/dark на CSS-переменных в [src/index.css](src/index.css): `--bg-primary/-secondary/-card`, `--text-primary/-secondary`, `--border-color`, `--accent/-hover/-active/-dim/-soft`, `--on-accent`, `--link-color/-hover`, `--danger`, `--on-danger`, `--toast-bg/-color`, `--toast-error-bg/-color`, `--overlay`, `--curtain`, `--shadow/-lg`, `--board-paper`, `--board-bg`, `--grid-weak/-strong`, `--font-mono`. Фон «миллиметровки» (рабочая зона редактора) — градиентная сетка 20px/100px в токене `--board-bg`, без PNG. Шрифты — IBM Plex Sans (интерфейс) + IBM Plex Mono (числа, координаты, размерные надписи), самохостинг woff2 в [public/fonts/](public/fonts/) с `@font-face` в index.css.

Переключение тем — [src/utils/theme.ts](src/utils/theme.ts) (IIFE, выполняется до React): `data-theme` на `<html>`, localStorage `s-c--theme`, `prefers-color-scheme` как фоллбэк при первом посещении; системная тема отслеживается live, но только пока пользователь не выбрал тему вручную. Клики — делегированием на `document` по `id` `themeSetLight`/`themeSetDark` (кнопки — [src/components/ThemeToggle/](src/components/ThemeToggle/)). Компоненты берут цвета только из `var(--…)`; палитра фигур на канвасе — `CSSPropertyColorList` в [src/types/base.ts](src/types/base.ts) (не зависит от темы).

## Конвенции и подводные камни

- `.editorconfig`: табы шириной 4, LF. В коде — отступы табами.
- tsconfig ([tsconfig.app.json](tsconfig.app.json)): включён `verbatimModuleSyntax` — типы импортировать через `import type`; `noUnusedLocals`/`noUnusedParameters` — неиспользуемые переменные ломают сборку; `erasableSyntaxOnly` — enum/namespace запрещены; `noFallthroughCasesInSwitch`; `noEmit` — типы проверяются только через `tscheck`/`build`.
- Алиасов путей нет — все импорты относительные (`../../store/...`).
- tsconfig: референс `tsconfig.json` → `tsconfig.app.json` / `tsconfig.node.json` (последний — для `vite.config.ts` и `vitest.config.ts`).
- GitHub Pages: в [vite.config.ts](vite.config.ts) заданы `build.outDir: 'docs'` и `base: './'` — сборка кладётся в `docs/` и коммитится в репозиторий; ассеты относительные, роутинг — HashRouter (работает с project-пути GH Pages).
- README.md — описание для GitHub (витрина портфолио). Скриншоты в нём ссылаются на `src/pages/Home/hero.png` и `src/pages/Demo/screen1–3.png` напрямую — при пересъёмке скриншотов обновлять эти файлы в src, и README обновится сам.
- Известные TODO/баги в коде — учитывай, но не «чини» молча при посторонних задачах:
  - `removeSrcAtom`/`removeFigureAtom` не сбрасывают `focusedFigureUidAtom` — после удаления фокус может указывать на несуществующую фигуру (ConfigFigure скроется, но значение «залипает»).
  - `removeDataUrlAtom` делает ранний return, если ключа нет в памяти, — запись-сирота в IndexedDB не удалится; `restoreDataUrlsAtom` пропускает записи IDB без метаданных, но не чистит их.
  - `canvasGetBlobAtom` хранит функцию — API Canvas в атоме, а не в данных (осознанное решение, но помнить).
  - `setSrcAndEmptyFiguresAtom` (кадрирование) молча сбрасывает `figures: []`.
  - Селекторы-фабрики в `selectors.ts` без кэша: новый атом на каждый вызов — не вызывать в рендере напрямую, только через хуки (`useMemo` + `selectAtom(…, equal)`).
  - `CanvasBoard`: setState в теле рендера (центрирование) — работает (derive state), но хрупко; `Crop`: рамка кадрирования пересоздаётся на каждый ресайз окна.
  - `getFigureUid`: `+numStr` парсит uid — при ручной порче uid в сторе `maxNum` станет NaN и новые uid сломаются.
  - `createImageElement`: трюк с переустановкой `src` (прозрачный gif между установками) — обход кэша/`complete` в Safari; не «упрощать» без проверки в браузерах.
  - `console.log('error', …)` в catch-ах стора — осознанный вывод, не «чинить» попутно.
  - Мёртвый код (находит `npm run knip` + чтение): закомментированный `addDataUrl` в [db/srcUidStore.ts](src/store/db/srcUidStore.ts).
