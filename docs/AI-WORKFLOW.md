# How this project was built with AI

[English](#english) · [Русский](#русский)

---

## English

This project was built as a test assignment where using AI was part of the task. Below is what I used, what I asked for, and how I checked the result.

### Tools

| Tool | What for |
| --- | --- |
| **Claude** (Anthropic, chat in claude.ai) | Planning, writing the code from my spec, explaining it, reviewing it, preparing the README |
| **Headless Chromium + Playwright** (run by the assistant in its sandbox, not part of this repo) | Automated browser check of every requirement |
| **Vercel**, connected to Claude through an MCP connector | Production deployment |
| **Git / GitHub** | Version control and the code hosting |

### The process

1. **Wrote a structured prompt** instead of "make me a to-do app": stack, exact feature list, visual style with hex colours, file structure, and rules for how the assistant should work (plan first, no extra features, explain the code afterwards). The full prompt is at the bottom of this page.
2. **Asked for a plan before code**, to catch wrong assumptions early.
3. **Ran the result myself.** The dev server was unreachable (`ERR_CONNECTION_REFUSED`). The cause was `localhost` resolving to IPv6 (`::1`). I confirmed that `127.0.0.1` works, and the fix went into `vite.config.ts` (`server.host`).
4. **Decided the scope.** I wanted more decoration. The assistant pointed out that the assignment says "no extra functions", so I limited the extras to pure styling: film grain, fade-out of done tasks, a short glitch on delete. I rejected ideas that would change behaviour or break the given spec (a full-screen title card on every add, another counter format, another colour palette).
5. **Reviewed and verified** the code (checklist below), including a headless-browser run of the whole requirements list. The review found one real issue: low text contrast on done tasks, which was fixed.
6. **Made it explainable.** I asked for a plain-language explanation of how `localStorage` saving and adding a task work, so that I can explain every line myself. It is in the README.
7. **Shipped.** Commit history split into logical steps with the assistant's help, README with screenshots, deployment to Vercel.

### How I check AI-generated code

- Read every file, and make sure I can explain what it does and why.
- Build with `tsc` in strict mode (`noUnusedLocals`, `noUnusedParameters`); the build must pass with no warnings.
- Run the app and go through the requirements list by hand: Enter and button, empty input, whitespace only, 200-character limit, toggle, delete, reload, broken JSON in `localStorage` (`{{{`), a wrong data shape, a 360 px viewport.
- Check keyboard navigation, focus visibility and `aria-label`s.
- Test `prefers-reduced-motion`.
- Look for things the AI added that I did not ask for, and remove them.
- Make sure the dependency list stays minimal (`react`, `react-dom` at runtime).

### What is not covered

- No automated tests are committed to this repository. The browser checks were run once, outside the repo.
- The app stores data only in the browser (`localStorage`), so tasks are per device and per browser.

### The original prompt

<details>
<summary>Show the prompt (in Russian, exactly as I sent it)</summary>

```text
# Задача
Сделай небольшое веб-приложение «Список задач» (To-Do List) на React + TypeScript + Vite. Только то, что описано ниже, без лишних функций и зависимостей. Стили обычным CSS с переменными, без UI-библиотек.

## Функции
1. Добавить задачу: кнопкой и клавишей Enter. Пустая строка и строка из одних пробелов не добавляются, под полем показывается короткая ошибка. Максимум 200 символов.
2. Отметить задачу выполненной и снять отметку (клик по строке).
3. Удалить задачу (кнопка ×).
4. Список сохраняется в localStorage и восстанавливается после перезагрузки. Чтение оберни в try/catch: если JSON битый или данных нет, приложение стартует с пустым списком и не падает.
5. Счётчик оставшихся задач: REMAINING: 03.
6. Если задач нет, показать пустое состояние (короткий текст).

## Стиль «тихий титр»
- Фон почти чёрный (#0d0e10), текст кремовый (#e8e2d4), акцент красный (#c0463e).
- Засечный шрифт (Noto Serif JP, вес 900 для заголовка), заголовок крупный, сжатый по горизонтали (transform: scaleX(.8)), верхний регистр.
- Шапка: мелкая надпись EPISODE 01, заголовок THE TASKS THAT REMAIN.
- Строки списка с нумерацией 01., 02., тонкие разделители, без скруглений.
- Выполненная задача тускнеет и зачёркивается красной линией.
- Корректно выглядит на телефоне (ширина 360px) и на десктопе.
- Фокус с клавиатуры виден, у кнопок есть aria-label.

## Структура
src/components/ (Header, TodoInput, TodoItem), src/lib/storage.ts (чтение и запись localStorage), src/types.ts, App.tsx, index.css.

## Как работать
- Сначала коротко скажи план, потом пиши код.
- После кода объясни простыми словами, как работает сохранение в localStorage и как добавляется задача в state. Я должен суметь это объяснить.
- Не добавляй функции, которых нет в списке.
- Коммиты делай от моего имени, без строки Co-Authored-By.
```

</details>

---

## Русский

Этот проект сделан как тестовое задание, где использование ИИ было частью условия. Ниже: чем я пользовался, что просил и как проверял результат.

### Инструменты

| Инструмент | Для чего |
| --- | --- |
| **Claude** (Anthropic, чат на claude.ai) | План, код по моему ТЗ, объяснения, ревью, подготовка README |
| **Headless Chromium + Playwright** (запускал ассистент в своей песочнице, в репозиторий не входит) | Автоматическая проверка в браузере всех требований |
| **Vercel**, подключён к Claude через MCP-коннектор | Деплой в production |
| **Git / GitHub** | Версии и хранение кода |

### Как шла работа

1. **Написал структурированный промпт**, а не «сделай туду-лист»: стек, точный список функций, стиль с hex-цветами, структура файлов и правила работы ассистента (сначала план, никаких лишних функций, потом объяснение кода). Полный текст промпта внизу страницы.
2. **Попросил план до кода**, чтобы заранее поймать неверные предположения.
3. **Запустил результат сам.** Dev-сервер не открывался (`ERR_CONNECTION_REFUSED`). Причина: `localhost` превращался в IPv6 (`::1`). Я проверил, что через `127.0.0.1` всё работает, и исправление попало в `vite.config.ts` (`server.host`).
4. **Сам определил объём работы.** Хотелось больше декора. Ассистент напомнил, что в задании «без лишних функций», поэтому я оставил только чистое оформление: зерно плёнки, выцветание выполненных задач и короткий глитч при удалении. Идеи, которые меняют поведение или ломают заданный формат (титр на весь экран при каждом добавлении, другой формат счётчика, другая палитра), я отклонил.
5. **Проверил код** (чеклист ниже), включая прогон всего списка требований в headless-браузере. Нашлась одна реальная проблема: низкий контраст у выполненных задач. Её исправили.
6. **Сделал код объяснимым.** Попросил простыми словами объяснить, как работают сохранение в `localStorage` и добавление задачи, чтобы я мог объяснить каждую строку сам. Объяснение есть в README.
7. **Довёл до результата.** Разбил историю коммитов на логичные шаги (с помощью ассистента), оформил README со скриншотами, выложил на Vercel.

### Как я проверяю код, написанный ИИ

- Читаю каждый файл и убеждаюсь, что могу объяснить, что он делает и зачем.
- Собираю проект через `tsc` в strict-режиме (`noUnusedLocals`, `noUnusedParameters`). Сборка должна проходить без предупреждений.
- Запускаю и руками прохожу список требований: Enter и кнопка, пустая строка, только пробелы, лимит 200 символов, отметка, удаление, перезагрузка, битый JSON в `localStorage` (`{{{`), неверный формат данных, окно 360 px.
- Проверяю навигацию с клавиатуры, видимость фокуса и `aria-label`.
- Проверяю `prefers-reduced-motion`.
- Ищу то, что ИИ добавил без моей просьбы, и убираю.
- Слежу, чтобы зависимостей оставалось минимум (в рантайме только `react` и `react-dom`).

### Чего здесь нет

- Автотестов в репозитории нет. Проверки в браузере прогонялись один раз вне репозитория.
- Данные хранятся только в браузере (`localStorage`), поэтому задачи привязаны к устройству и браузеру.

### Исходный промпт

Промпт приведён выше, в разделе на английском, в оригинале (на русском), в точности как я его отправил.
