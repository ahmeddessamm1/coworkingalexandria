#!/usr/bin/env python3
"""Tell IndexNow (Bing, Yandex and others; Copilot answers draw on Bing) which pages changed.

Run by .github/workflows/indexnow.yml after a push to main. Changed guide files map to their
EN/AR URLs; any other site change (layout, data, pages) submits every URL in the sitemap.
"""
import json, os, re, subprocess, sys, time, urllib.request, xml.etree.ElementTree as ET

HOST = os.environ['SITE_HOST']
KEY = os.environ['INDEXNOW_KEY']
BASE = f'https://{HOST}'
NS = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'indexnow-ping'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.read()

def sitemap_urls():
    urls = []
    _, idx = get(f'{BASE}/sitemap-index.xml')
    for loc in ET.fromstring(idx).findall('s:sitemap/s:loc', NS):
        _, sm = get(loc.text)
        urls += [u.text for u in ET.fromstring(sm).findall('s:url/s:loc', NS)]
    return urls

def changed_files():
    before = os.environ.get('BEFORE', '')
    if not before or set(before) == {'0'}:
        return None
    out = subprocess.run(['git', 'diff', '--name-only', before, 'HEAD'], capture_output=True, text=True)
    return [f for f in out.stdout.split() if f] if out.returncode == 0 else None

def guide_url(path):
    m = re.match(r'src/content/guides/(en|ar)/.+\.md$', path)
    if not m or not os.path.exists(path):
        return None
    slug = re.search(r'^urlSlug:\s*(\S+)', open(path, encoding='utf-8').read(), re.M)
    return f'{BASE}/{m.group(1)}/guides/{slug.group(1)}/' if slug else None

files = changed_files()
site_files = None if files is None else [f for f in files if f.startswith(('src/', 'public/', 'astro.config'))]
if site_files == []:
    print('No site files changed; nothing to submit.'); sys.exit(0)
guides = [] if site_files is None else [guide_url(f) for f in site_files]
if site_files is not None and all(guides):
    urls = sorted(set(guides) | {f'{BASE}/en/', f'{BASE}/ar/', f'{BASE}/en/guides/', f'{BASE}/ar/guides/'})
else:
    urls = sitemap_urls()

# Wait for the Cloudflare deploy: the first changed page must be live (max ~10 min).
probe = urls[0]
for _ in range(40):
    try:
        if get(probe)[0] == 200:
            break
    except Exception:
        pass
    time.sleep(15)

body = json.dumps({'host': HOST, 'key': KEY, 'keyLocation': f'{BASE}/{KEY}.txt', 'urlList': urls[:10000]}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, method='POST',
                             headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print(f'IndexNow HTTP {r.status}: submitted {len(urls)} URLs')
except urllib.error.HTTPError as e:
    print(f'IndexNow HTTP {e.code}: {e.read()[:300]!r}'); sys.exit(1 if e.code not in (200, 202) else 0)
for u in urls[:20]:
    print(' ', u)
