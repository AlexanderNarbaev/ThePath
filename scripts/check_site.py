"""Проверка статической сборки. Запуск из web/ после npm run build."""

import json
import os
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1] / "web" / "dist"
BASE = os.getenv("BASE_PATH", "/ThePath").rstrip("/")
ORIGIN = os.getenv("SITE_URL", "https://alexandernarbaev.github.io").rstrip("/")
LANGS = {"ru", "en", "es", "fr", "de", "pt", "zh", "ar", "hi"}
COUNTER = "thepath-gitverse" if BASE == "/thepath" else "alex-narbaev"
errors = []
pages = {}


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.links = []
        self.alternates = {}
        self.ids = set()
        self.lang = self.canonical = None
        self.h1 = 0
        self.direction = self.original = None
        self.in_note = self.in_reading = False
        self.brief = False
        self.brief_paragraphs = 0
        self.references = []
        self.chapter_sizes = []
        self.old_conclusion = None
        self.form = []
        self.in_pre = False
        self.chapters = []
        self.contents = []
        self.objections = []
        self.objection_links = []
        self.in_objection = False
        self.objection_parts = []
        self.article = []
        self.prose_depth = 0
        markup = file.read_text(encoding="utf-8")
        if file.parent != ROOT:
            origins = set(re.findall(r"https://([a-z0-9-]+)\.goatcounter\.com", markup))
            if origins != {COUNTER} or "pixel.src" not in markup or "VisitorCounter" not in markup:
                errors.append(f"{file.relative_to(ROOT)} → проверьте счётчик GoatCounter для {BASE}")
        self.feed(markup)
        self.close()

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if tag == "div":
            if self.prose_depth:
                self.prose_depth += 1
            elif "prose" in (attrs.get("class") or "").split():
                self.prose_depth = 1
                self.article.append(Counter())
        if self.prose_depth:
            if tag == "h2":
                self.article.append(Counter())
            if tag in {"h3", "h4", "li", "table", "tr", "td", "th", "blockquote", "pre"}:
                self.article[-1][tag] += 1
            if tag == "input" and attrs.get("type") == "checkbox":
                self.article[-1]["checkbox"] += 1
        if tag == "pre" and self.prose_depth:
            self.in_pre = True
        if tag == "html":
            self.lang = attrs.get("lang")
            self.direction = attrs.get("dir")
        if tag == "p" and "translation-note" in (attrs.get("class") or "").split():
            self.in_note = True
        if self.in_note and tag == "a" and attrs.get("hreflang") == "ru":
            self.original = attrs.get("href")
        if tag == "article" and "reading" in (attrs.get("class") or "").split():
            self.in_reading = True
        if self.in_reading:
            if tag == "h2":
                self.chapters.append(attrs.get("id"))
                self.chapter_sizes.append(Counter())
            if tag == "details" and "brief" in (attrs.get("class") or "").split():
                self.brief = True
            if tag == "details" and "objection" in (attrs.get("class") or "").split():
                self.in_objection = True
                self.objections.append((len(self.chapters), attrs.get("id")))
                self.objection_parts.append(Counter())
            if self.in_objection and tag in {"summary", "p"}:
                self.objection_parts[-1][tag] += 1
            if self.brief and tag == "p":
                self.brief_paragraphs += 1
            if tag == "span" and (attrs.get("id") or "").startswith("13-"):
                self.old_conclusion = len(self.chapters)
            if self.chapter_sizes and tag in {"p", "strong", "li", "a"}:
                self.chapter_sizes[-1][tag] += 1
            if tag == "a" and attrs.get("href", "").startswith("https://"):
                self.references.append(attrs["href"])
            if tag == "a" and (attrs.get("href") or "").startswith("#"):
                target = unquote(attrs["href"][1:])
                if target.startswith("objection-"):
                    self.objection_links.append(target)
                else:
                    self.contents.append(target)
        if tag == "h1":
            self.h1 += 1
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "link" and (attrs.get("rel") == "canonical" or "hreflang" in attrs):
            if not attrs["href"].startswith(ORIGIN + BASE + "/"):
                errors.append(f"Неверная площадка в метаданных → {attrs['href']}")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = urlsplit(attrs["href"]).path
        if tag == "link" and "hreflang" in attrs:
            self.alternates[attrs["hreflang"]] = urlsplit(attrs["href"]).path
        if tag in {"a", "img", "script", "link", "audio", "source"}:
            ref = attrs.get("href") or attrs.get("src")
            if ref and not urlsplit(ref).netloc and not urlsplit(ref).scheme:
                self.links.append(ref)

    def handle_data(self, data):
        if self.in_pre:
            self.form.append(data)

    def handle_endtag(self, tag):
        if tag == "details":
            self.brief = False
            self.in_objection = False
        if tag == "pre":
            self.in_pre = False
        if tag == "p":
            self.in_note = False
        if tag == "article":
            self.in_reading = False
        if tag == "div" and self.prose_depth:
            self.prose_depth -= 1


if BASE == "/thepath":
    for file in ROOT.rglob("*"):
        pattern = r"[a-zA-Z0-9][a-zA-Z0-9_-]*" + (r"\.[a-zA-Z0-9]+" if file.is_file() else "")
        if not re.fullmatch(pattern, file.name):
            errors.append(f"Неподходящее имя для GitVerse Pages → {file.relative_to(ROOT)}")

for file in ROOT.rglob("*.html"):
    path = BASE + "/" + file.relative_to(ROOT).as_posix().removesuffix("index.html")
    pages[path] = Page(file)

for path, page in pages.items():
    relative = path[len(BASE) + 1:]
    if relative not in ("", "404.html"):
        lang, _, rest = relative.partition("/")
        if lang not in LANGS or page.lang != lang or page.h1 != 1:
            errors.append(f"{path} lang={page.lang}, h1={page.h1}")
        if page.direction != ("rtl" if lang == "ar" else "ltr"):
            errors.append(f"{path} — неверное направление письма")
        if lang != "ru" and page.original != f"{BASE}/ru/{rest}":
            errors.append(f"{path} — нет пометки перевода со ссылкой на оригинал")
        if rest == "treatise/" and (len(set(page.chapters)) != 18 or page.chapters != page.contents):
            errors.append(f"{path} — оглавление должно вести ко всем 18 главам по порядку")
        if rest == "treatise/":
            original = pages[f"{BASE}/ru/treatise/"]
            expected = [(n, f"objection-{n}") for n in (1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15, 16, 17)]
            if page.objections != expected or page.objection_links != [name for _, name in expected]:
                errors.append(f"{path} — проверьте главы, адреса и порядок 14 возражений")
            if any(parts != Counter(summary=1, p=2) for parts in page.objection_parts):
                errors.append(f"{path} — у каждого возражения должен быть вопрос и два абзаца")
            if page.brief_paragraphs != 3 or page.old_conclusion != 17:
                errors.append(f"{path} — проверьте краткую версию и старую ссылку на заключение")
            if page.chapter_sizes != original.chapter_sizes or any(not c["p"] for c in page.chapter_sizes):
                errors.append(f"{path} — проверьте абзацы, возражения, списки и ссылки внутри глав")
            if len(set(page.references)) < 7 or page.references != original.references:
                errors.append(f"{path} — проверьте ссылки на источники трактата")
        if rest == "modules/5-conflicts/":
            fields = re.findall(r"^([0-9]+)\.", "".join(page.form), re.MULTILINE)
            if fields != list("1234567"):
                errors.append(f"{path} — в бланке соглашения должно быть семь пунктов")
        if page.canonical != path or page.alternates != {
            code: f"{BASE}/{code}/{rest}" for code in LANGS
        }:
            errors.append(f"{path} canonical/hreflang")
    for href in page.links:
        link = urlsplit(urljoin(path, href))
        target = unquote(link.path)
        if not target.startswith(BASE + "/"):
            errors.append(f"{path} → {href} (BASE_PATH)")
            continue
        # На GitVerse переход к каталогу без / ведёт через http://.
        if not target.endswith("/") and target + "/" in pages:
            errors.append(f"{path} → {href} (нет завершающего /)")
            continue
        if target not in pages and not (ROOT / target[len(BASE) + 1:]).is_file():
            errors.append(f"{path} → {href}")
        elif link.fragment and target in pages and unquote(link.fragment) not in pages[target].ids:
            errors.append(f"{path} → {href} (якорь)")

# У переведённых разделов должны сохраниться таблицы, цитаты и пункты опросников.
# В испанском Каноне вопросы FAQ оформлены как h3, в оригинале они выделены жирным.
for path, source in pages.items():
    if not path.startswith(f"{BASE}/ru/modules/"):
        continue
    for lang in sorted(LANGS - {"ru"}):
        target = path.replace(f"{BASE}/ru/", f"{BASE}/{lang}/", 1)
        if target not in pages:
            continue  # Отсутствующие страницы уже отмечены при проверке hreflang.
        translation = pages[target]
        if not source.article or len(source.article) != len(translation.article):
            errors.append(f"{target} — различается число разделов")
            continue
        for number, (original, translated) in enumerate(zip(source.article, translation.article)):
            if lang == "es" and path.endswith("/0-canon/") and number == 11:
                original = original + Counter(h3=7)
            for tag in sorted(original.keys() | translated.keys()):
                if original[tag] != translated[tag]:
                    errors.append(
                        f"{target} — блок {number}, {tag}: {translated[tag]} вместо {original[tag]}"
                    )

sitemap = ElementTree.parse(ROOT / "sitemap.xml")
for node in sitemap.findall(".//{*}loc") + sitemap.findall(".//{*}link"):
    url = node.get("href") or node.text
    if not url.startswith(ORIGIN + BASE + "/"):
        errors.append(f"Неверная площадка в sitemap.xml → {url}")
if f"Sitemap: {ORIGIN}{BASE}/sitemap.xml" not in (ROOT / "robots.txt").read_text().splitlines():
    errors.append("Неверный адрес карты в robots.txt")
listed = {urlsplit(tag.text).path for tag in sitemap.findall(".//{*}loc")}
expected = set(pages) - {BASE + "/", BASE + "/404.html"}
if listed != expected:
    errors.append(f"sitemap.xml {sorted(listed ^ expected)}")
for item in ElementTree.parse(ROOT / "rss.xml").findall(".//item/link"):
    if not item.text.startswith(ORIGIN + BASE + "/") or urlsplit(item.text).path not in pages:
        errors.append(f"rss.xml → {item.text}")

for lang in sorted(LANGS):
    index = json.loads((ROOT / f"search-index-{lang}.json").read_text(encoding="utf-8"))
    articles = {entry["slug"] for entry in index if entry["number"] is None}
    if articles != {"treatise", "map", "manifesto", "project"}:
        errors.append(f"{lang} — нет ключевых статей в поиске")
    if len(index) != 21 or {entry["number"] for entry in index} != {*range(15), 98, 99, None}:
        errors.append(f"{lang} — состав поискового индекса")
    for entry in index:
        prefix = "" if entry["number"] is None else "modules/"
        route = f"{BASE}/{lang}/{prefix}{entry['slug']}/"
        if route not in pages or not entry["text"].strip():
            errors.append(f"{route} — нет страницы или текста в поиске")

print(f"Страниц {len(pages)}, ссылок {sum(len(p.links) for p in pages.values())}, ошибок {len(errors)}")
if errors:
    raise SystemExit("\n".join(errors[:40]))
