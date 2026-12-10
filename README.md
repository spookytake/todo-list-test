<div align="center">

# THE TASKS THAT REMAIN

**A quiet, film-credits-style to-do list.**
**Тихий список задач в духе титров.**

![React](https://img.shields.io/badge/React-18-c0463e?style=flat-square&labelColor=0d0e10)
![TypeScript](https://img.shields.io/badge/TypeScript-5-c0463e?style=flat-square&labelColor=0d0e10)
![Vite](https://img.shields.io/badge/Vite-5-c0463e?style=flat-square&labelColor=0d0e10)
![Dependencies](https://img.shields.io/badge/runtime_deps-2-c0463e?style=flat-square&labelColor=0d0e10)

**[▶ Live demo · Живая версия](https://tasks-that-remain.vercel.app)**

[English](#english) · [Русский](#русский)

<img src="docs/screenshot-desktop.png" alt="The Tasks That Remain: desktop view with five tasks, two of them done" width="720">

</div>

---

## English

### About

A small to-do list built with React, TypeScript and Vite. Plain CSS with variables, no UI libraries, only `react` and `react-dom` at runtime. The look is inspired by the title cards of a late-night anime episode: near-black background, cream text, a single red accent, a condensed serif headline.

### Features

- **Add a task** with the button or the Enter key. Empty or whitespace-only input is rejected with a short message under the field. Maximum length: 200 characters.
- **Mark as done / undo** by clicking the row.
- **Delete** with the × button.
- **Persistence.** The list is saved to `localStorage` and restored on reload. Broken JSON, missing data or a wrong data shape never crash the app: it simply starts with an empty list.
- **Counter** of remaining tasks: `REMAINING: 03`.
- **Empty state** when there are no tasks.

### Look and feel

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0d0e10` | page background |
| `--text` | `#e8e2d4` | cream text |
| `--accent` | `#c0463e` | numbers, strike-through, focus of attention |

- **Typography:** Noto Serif JP, weight 900 for the headline, uppercase, squeezed with `transform: scaleX(.8)`.
- **Film grain** over the page (an inline SVG noise, pure CSS).
- **Done tasks fade out**, sway once like an old tape and get a red strike-through.
- **Delete glitch:** a short red/cream flicker before the task disappears.
- **Reduced motion:** with `prefers-reduced-motion: reduce` all animations are off and deletion is instant.

<table>
  <tr>
    <td align="center"><img src="docs/screenshot-mobile.png" alt="Mobile view, 360 px wide" width="260"></td>
    <td align="center"><img src="docs/screenshot-empty.png" alt="Empty state: NO TASKS REMAIN." width="460"></td>
  </tr>
  <tr>
    <td align="center"><sub>Mobile, 360 px</sub></td>
    <td align="center"><sub>Empty state</sub></td>
  </tr>
</table>

### Accessibility

- Visible keyboard focus on every interactive element.
- Every button has an `aria-label`; the error message uses `role="alert"`; the counter is an `aria-live` region.
- Decorative elements (row numbers, the Japanese caption) are hidden from screen readers.

### Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # http://127.0.0.1:5173
```

Other scripts:

```bash
npm run build    # type-check with tsc, then build to dist/
npm run preview  # serve the production build locally
```

### Project structure

```text
src/
├── components/
│   ├── Header.tsx      # "EPISODE 01" + title
│   ├── TodoInput.tsx   # form, validation, error message
│   └── TodoItem.tsx    # one row: toggle, delete, delete animation
├── lib/
│   └── storage.ts      # safe localStorage read / write
├── App.tsx             # state and all list logic
├── index.css           # variables, layout, effects
├── main.tsx
└── types.ts            # the Todo type
```

### How it works

**State.** `App` keeps the whole list in one `useState<Todo[]>`. Every change creates a new array instead of mutating the old one:

- add: `[...prev, newTodo]`
- toggle: `prev.map(...)`
- delete: `prev.filter(...)`

The remaining counter is not stored. It is calculated on every render: `todos.filter(t => !t.done).length`.

**Persistence.** `useState(loadTodos)` receives the function itself, so React calls it exactly once, on the first render, and uses the result as the initial state. After that a `useEffect` with `[todos]` as its dependency writes the list back with `JSON.stringify` after every change. `loadTodos` is wrapped in `try/catch` and returns `[]` when there is no data, the JSON is broken, or the value is not an array. Items of the wrong shape are filtered out.

**Delete animation.** Clicking × only sets a local `leaving` flag, so the glitch can play. The real removal from state happens 260 ms later, from a `setTimeout` that is cleaned up if the component unmounts first.

### Built with AI

This was a test assignment where using AI was expected, so here is the short version. I wrote a structured prompt (stack, exact feature list, colours, file structure, working rules), asked for a plan before code, ran and reviewed the result myself, and kept the scope strictly to the given list.

- **AI tools:** Claude (claude.ai chat) for the code, review and explanations; headless Chromium + Playwright (run by the assistant, not in this repo) for browser checks; Vercel, connected to Claude via MCP, for the deployment.
- **My part:** the spec and the scope decisions, running and debugging locally, reviewing the code, understanding it well enough to explain it, and the final call on what ships.

The full story, my review checklist and the exact prompt: **[docs/AI-WORKFLOW.md](docs/AI-WORKFLOW.md)**.

### Tech stack

React 18 · TypeScript (strict) · Vite 5 · plain CSS. Font: [Noto Serif JP](https://fonts.google.com/noto/specimen/Noto+Serif+JP) (SIL Open Font License) loaded from Google Fonts.

---

## Русский

### О проекте

Небольшой список задач на React, TypeScript и Vite. Обычный CSS с переменными, без UI-библиотек, в рантайме только `react` и `react-dom`. Оформление вдохновлено титрами аниме-серии: почти чёрный фон, кремовый текст, один красный акцент и сжатый засечный заголовок.

### Возможности

- **Добавление задачи** кнопкой или клавишей Enter. Пустая строка и строка из одних пробелов не добавляются, под полем появляется короткая ошибка. Максимум 200 символов.
- **Отметка выполненной и снятие отметки** кликом по строке.
- **Удаление** кнопкой ×.
- **Сохранение.** Список хранится в `localStorage` и восстанавливается после перезагрузки. Битый JSON, отсутствие данных или неверный формат не роняют приложение: оно просто стартует с пустым списком.
- **Счётчик** оставшихся задач: `REMAINING: 03`.
- **Пустое состояние**, когда задач нет.

### Оформление

| Переменная | Значение | Где используется |
| --- | --- | --- |
| `--bg` | `#0d0e10` | фон страницы |
| `--text` | `#e8e2d4` | кремовый текст |
| `--accent` | `#c0463e` | номера, зачёркивание, акценты |

- **Шрифт:** Noto Serif JP, вес 900 для заголовка, верхний регистр, сжатие через `transform: scaleX(.8)`.
- **Зерно плёнки** поверх страницы (SVG-шум, только CSS).
- **Выполненные задачи** тускнеют, один раз покачиваются, как старая кассета, и зачёркиваются красной линией.
- **Глитч при удалении:** короткое красно-кремовое мерцание перед исчезновением задачи.
- **Reduced motion:** при `prefers-reduced-motion: reduce` анимации отключены, а удаление мгновенное.

### Доступность

- Видимый фокус с клавиатуры на всех интерактивных элементах.
- У всех кнопок есть `aria-label`, ошибка имеет `role="alert"`, счётчик помечен как `aria-live`.
- Декоративные элементы (номера строк, японская подпись) скрыты от скринридеров.

### Запуск

Нужен Node.js 18 или новее.

```bash
npm install
npm run dev      # http://127.0.0.1:5173
```

Остальные команды:

```bash
npm run build    # проверка типов через tsc, затем сборка в dist/
npm run preview  # локальный просмотр production-сборки
```

### Структура проекта

```text
src/
├── components/
│   ├── Header.tsx      # «EPISODE 01» и заголовок
│   ├── TodoInput.tsx   # форма, проверка, сообщение об ошибке
│   └── TodoItem.tsx    # одна строка: отметка, удаление, анимация удаления
├── lib/
│   └── storage.ts      # безопасное чтение и запись localStorage
├── App.tsx             # состояние и вся логика списка
├── index.css           # переменные, раскладка, эффекты
├── main.tsx
└── types.ts            # тип Todo
```

### Как это работает

**Состояние.** `App` хранит весь список в одном `useState<Todo[]>`. Любое изменение создаёт новый массив, а не правит старый:

- добавление: `[...prev, newTodo]`
- отметка: `prev.map(...)`
- удаление: `prev.filter(...)`

Счётчик оставшихся задач не хранится отдельно, он считается при каждом рендере: `todos.filter(t => !t.done).length`.

**Сохранение.** В `useState(loadTodos)` передана сама функция (без скобок), поэтому React вызывает её ровно один раз, при первом рендере, и берёт результат как начальное состояние. Дальше `useEffect` с зависимостью `[todos]` после каждого изменения записывает список обратно через `JSON.stringify`. `loadTodos` обёрнута в `try/catch` и возвращает `[]`, если данных нет, JSON битый или в хранилище лежит не массив. Элементы неправильной формы отфильтровываются.

**Анимация удаления.** Клик по × лишь ставит локальный флаг `leaving`, чтобы успел сыграть глитч. Из state задача удаляется на 260 мс позже, через `setTimeout`, который отменяется, если компонент успели убрать раньше.

### Сделано с помощью ИИ

Это тестовое задание, где использование ИИ было частью условия, поэтому коротко. Я написал структурированный промпт (стек, точный список функций, цвета, структура файлов, правила работы), попросил план до кода, сам запускал и проверял результат и держал объём строго в рамках заданного списка.

- **ИИ-инструменты:** Claude (чат на claude.ai) для кода, ревью и объяснений; headless Chromium + Playwright (запускал ассистент, в репозитории их нет) для проверок в браузере; Vercel, подключённый к Claude через MCP, для деплоя.
- **Моя часть:** ТЗ и решения по объёму, запуск и отладка локально, ревью кода, понимание кода настолько, чтобы объяснить его самому, и окончательное решение, что выкладывать.

Полная история, мой чеклист проверки и точный промпт: **[docs/AI-WORKFLOW.md](docs/AI-WORKFLOW.md)**.

### Технологии

React 18 · TypeScript (strict) · Vite 5 · обычный CSS. Шрифт: [Noto Serif JP](https://fonts.google.com/noto/specimen/Noto+Serif+JP) (SIL Open Font License), подключается с Google Fonts.
