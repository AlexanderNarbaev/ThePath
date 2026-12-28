"""Сверка опубликованной сборки с web/dist. Ничего не отправляет через формы."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import os
import re
from urllib.parse import quote, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1] / 'web' / 'dist'
SITE = os.environ.get('SITE_URL', 'https://alexandernarbaev.github.io').rstrip('/')
BASE = os.environ.get('BASE_PATH', '/ThePath').rstrip('/')
ADDRESS = SITE + BASE + '/'


def comparable(data: bytes, path: str) -> bytes:
    if not path.endswith('.html'):
        return data
    # Astro генерирует UID при сборке. Значение поля Web3Forms здесь не выводим.
    data = re.sub(rb'<astro-island uid="[^"]+"', b'<astro-island', data)
    return data


def check(file: Path):
    path = file.relative_to(ROOT).as_posix()
    address = ADDRESS + quote(path.removesuffix('index.html'))
    req = Request(address, headers={'Cache-Control': 'no-cache'})
    try:
        with urlopen(req, timeout=18) as res:
            if res.status != 200 or urlsplit(res.url).netloc != urlsplit(address).netloc:
                return f'{path} → {res.status} или чужой домен'
            data = res.read()
    except OSError as exc:
        return f'{path} → {exc}'
    local = file.read_bytes()
    if path.endswith('/contact/index.html'):
        # В локальной сборке без ключа форма отключена. У релизной должен быть сам компонент.
        if b'web3Key' not in data or b'id="cf-email"' not in data:
            return f'{path} → не подключена форма'
    if not data or comparable(data, path) != comparable(local, path):
        return f'{path} → содержимое отличается от сборки'


if __name__ == '__main__':
    if not (ROOT / 'sitemap.xml').is_file() or (ADDRESS + 'ru/').encode() not in (ROOT / 'sitemap.xml').read_bytes():
        raise SystemExit('Сначала соберите web/dist для адреса ' + ADDRESS)
    files = sorted(f for f in ROOT.rglob('*') if f.is_file())
    for name in ['ru/project/index.html', 'es/index.html', 'en/contact/index.html']:
        result = check(ROOT / name)
        if result:
            raise SystemExit(result)
    with ThreadPoolExecutor(max_workers=4) as pool:
        errors = [err for err in pool.map(check, files) if err]
    print(f'{ADDRESS} · файлов {len(files)}, ошибок {len(errors)}')
    if errors:
        raise SystemExit('\n'.join(errors[:20]))
