# Спираль Сознания / Spiral of Consciousness

**Моральный компас для человека, гражданина и власти.**
Здесь собраны практики для повседневной жизни, способы договариваться и предложения о том, как устроить общину и ограничить власть. Начните с [Манифеста](docs/Manifesto.md) или выберите вопрос на [Карте](docs/Map.md).

[Ради чего идти вперёд](web/src/content/pages/ru/treatise.md) — трактат в восемнадцати главах. Как поступить, если можно спасти только один берег? Сколько стоит согласие, когда за отказ грозит потеря дома? Кто вправе простить обидчика? В начале [веб-издания](https://alexandernarbaev.github.io/ThePath/ru/treatise/) можно раскрыть «Главное за минуту» или выбрать одно из 14 возражений. [А если угнетатели прекрасно сотрудничают?](https://alexandernarbaev.github.io/ThePath/ru/treatise/#objection-4)

В [симуляторе](https://alexandernarbaev.github.io/ThePath/ru/simulator/) выберите, как поступить в шести спорных ситуациях. Измените один ответ и посмотрите, что поменялось. Какие обстоятельства могли бы заставить вас передумать? Для первой встречи на сайте есть [лист договорённости](https://alexandernarbaev.github.io/ThePath/ru/project/#worksheet). Можно сохранить его пустым или заполнить вместе.

## Три запрета

**Не убивай умышленно. Не пытай. Не порабощай.** Единственное исключение из первого запрета касается прямой, неминуемой и доказанной угрозы своей или чужой жизни. Применение смертельной силы требует последующего публичного разбора. Точные формулировки приведены в [Каноне](docs/Module_0.md).

[Как применять Канон](docs/Module_0.md#canon-reading) — десять уточнений о том, что мы берём на себя. В [указателе спорных случаев](docs/INDEX.md#если-два-места-кажутся-несовместимыми) можно найти нужный модуль по вопросу, от отказа вступать в общину до пределов власти большинства.

## Четыре принципа

**Развивай себя. Твори и помогай. Думай на долгосрочное будущее. Сохраняй и умножай сознание.**

## Структура репозитория

```
├── docs/                    # 15 модулей, Манифест, Карта-путеводитель
│   ├── INDEX.md             # Карта знаний
│   ├── Manifesto.md         # Манифест Спирали Сознания
│   ├── Map.md               # Карта-путеводитель
│   ├── Module_0.md  - Module_14.md  # Модули системы
│   ├── Prompts.md           # AI-промпты регенерации документов
│   └── Archive/             # Предыдущие версии документов
├── web/                     # Astro-сайт
│   ├── src/
│   │   ├── content/         # Markdown на девяти языках
│   │   ├── components/      # Astro + Preact компоненты
│   │   ├── layouts/         # Шаблоны страниц
│   │   ├── pages/           # Маршруты
│   │   ├── i18n/            # Локализация
│   │   └── styles/          # Tailwind CSS
│   ├── public/              # Статические файлы
│   └── astro.config.mjs
├── infra/                   # Docker Compose, WireMock
├── wal/                     # Write-Ahead Log сессий
├── .github/workflows/       # CI/CD (GitHub Pages)
└── .gitverse/workflows/     # CI/CD (GitVerse Pages)
```

## Сайт

[Русский](https://alexandernarbaev.github.io/ThePath/ru/) · [English](https://alexandernarbaev.github.io/ThePath/en/) · [Español](https://alexandernarbaev.github.io/ThePath/es/) · [Français](https://alexandernarbaev.github.io/ThePath/fr/) · [Deutsch](https://alexandernarbaev.github.io/ThePath/de/) · [Português](https://alexandernarbaev.github.io/ThePath/pt/) · [中文](https://alexandernarbaev.github.io/ThePath/zh/) · [العربية](https://alexandernarbaev.github.io/ThePath/ar/) · [हिन्दी](https://alexandernarbaev.github.io/ThePath/hi/)

[Зеркало на GitVerse](https://alexandrnarbaev.gitverse.site/thepath/ru/). Восемь переводов сверены с русским текстом с помощью ИИ. До вычитки носителями языка они остаются предварительными. Исправления можно предложить через форму на странице «Контакты».

## Разработка

```bash
cd web
npm ci
npm test             # состав изданий, Слова выбора, HTML и SVG
npm audit            # включая зависимости разработки
npm run dev          # dev-сервер на http://localhost:4321
npm run build        # astro check и статическая сборка в dist/
python3 ../scripts/check_site.py  # страницы, ссылки, якоря, поиск и ленты
```

В `web/package.json` поле `overrides` точечно обновляет зависимости `svgo@4.1.0` и `vite-prerender-plugin@0.5.15`. При обновлении этих сборщиков проверьте, нужны ли ещё замены. Сверьте версии через `npm ls node-html-parser css-select css-what domutils`, повторите чистую установку, тесты и аудит.

## Публикация и проверка

| Площадка | SITE_URL | BASE_PATH |
| --- | --- | --- |
| GitHub Pages | `https://alexandernarbaev.github.io` | `/ThePath` |
| GitVerse Pages | `https://alexandrnarbaev.gitverse.site` | `/thepath` |

У площадок разные репозитории и рабочие процессы. Публикацию GitVerse запускает обновление ветки main именно на GitVerse. Для каждой проверки задайте переменные площадки до сборки и оставьте их на время проверки. При сборке релиза нужен тот же публичный PUBLIC_WEB3FORMS_KEY, что в CI. Без ключа доступна только ссылка на почту.

После сборки из каталога web выполните `python3 ../scripts/check_site.py`. После деплоя `python3 ../scripts/check_release.py` сравнит файлы, полученные по HTTP, с этой сборкой. Подмена отсутствующей страницы ответом 200 с текстом ошибки тоже выявляется. Скрипт не отправляет писем и комментариев.

Ссылка на итог симулятора содержит три суммы во фрагменте `#s=`. Прежний формат `?s=` тоже работает. GitVerse иногда возвращает страницу ошибки для каталогов с параметрами. Для известного пути из карты сайта страница ошибки в таком случае открывает явный `index.html`, сохраняя параметры и якорь.

У каждой площадки свой счётчик GoatCounter. По одному регистру букв в путях `/ThePath/` и `/thepath/` сервис не различает площадки. Для GitHub Pages используется `alex-narbaev`, для GitVerse Pages — `thepath-gitverse`. Оба адреса заданы в `web/src/constants.ts`. Открыт только показ числа посещений страницы, для просмотра отчётов нужен вход в аккаунт. Если статистика недоступна, число скрыто. Ноль показывается только при явном ответе сервиса.

Для giscus ключом обсуждения служит прежний путь статьи на GitHub Pages. У страниц сообщества ключи зависят от языка.

## Лицензия

[CC BY-SA 4.0](LICENSE)
