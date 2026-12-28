# Спираль Сознания / Spiral of Consciousness

**Моральный компас для человека, гражданина и власти.**
Здесь собраны практики для повседневной жизни, способы договариваться и предложения о том, как устроить общину и ограничить власть. Начните с [Манифеста](docs/Manifesto.md) или выберите вопрос на [Карте](docs/Map.md).

[Как возникла Спираль](web/src/content/pages/ru/project.md) объясняет замысел, роль ИИ в подготовке текстов и статус предложений. Для первой встречи на сайте есть [лист договорённости](https://alexandernarbaev.github.io/ThePath/ru/project/#worksheet). Можно сохранить его пустым или заполнить вместе.

## Три запрета

**Не убивай умышленно. Не пытай. Не порабощай.** Единственное исключение из первого запрета касается прямой, неминуемой и доказанной угрозы своей или чужой жизни. Применение смертельной силы требует последующего публичного разбора. Точные формулировки приведены в [Каноне](docs/Module_0.md).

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
│   │   ├── content/         # Markdown-контент (RU, EN, ES)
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

[Русский](https://alexandernarbaev.github.io/ThePath/ru/) · [English](https://alexandernarbaev.github.io/ThePath/en/) · [Español](https://alexandernarbaev.github.io/ThePath/es/)

## Разработка

```bash
cd web
npm ci
npm run dev          # dev-сервер на http://localhost:4321
npm run build        # astro check и статическая сборка в dist/
python3 ../scripts/check_site.py  # страницы, ссылки, якоря, поиск и ленты
```

## Публикация и проверка

| Площадка | SITE_URL | BASE_PATH |
| --- | --- | --- |
| GitHub Pages | `https://alexandernarbaev.github.io` | `/ThePath` |
| GitVerse Pages | `https://alexandrnarbaev.gitverse.site` | `/thepath` |

У площадок разные репозитории и рабочие процессы. Публикацию GitVerse запускает обновление ветки main именно на GitVerse. Для каждой проверки задайте переменные площадки до сборки и оставьте их на время проверки. При сборке релиза нужен тот же публичный PUBLIC_WEB3FORMS_KEY, что в CI. Без ключа доступна только ссылка на почту.

После сборки из каталога web выполните `python3 ../scripts/check_site.py`. После деплоя `python3 ../scripts/check_release.py` сравнит файлы, полученные по HTTP, с этой сборкой. Подмена отсутствующей страницы ответом 200 с текстом ошибки тоже выявляется. Скрипт не отправляет писем и комментариев.

GoatCounter считает пути отдельно для каждой площадки. Показ числа посещений требует включить в кабинете сайта опцию «Allow adding visitor counts on your website». Публиковать весь кабинет для этого не требуется. Для giscus ключом обсуждения служит прежний путь статьи на GitHub Pages. У страниц сообщества ключи зависят от языка.

## Лицензия

[CC BY-SA 4.0](LICENSE)
