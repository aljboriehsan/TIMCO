"""Refresh the data embedded in website/index.html (const DATA = {...}).

- Product texts (Arabic and English): marketing line, reasons to use and
  usage steps, from data/marketing-content.json and
  data/marketing-content-en.json. Reasons become a bullet list, steps a
  numbered list.
- Images: the best available source (images/products-hq/{id}.*, else
  images/products/{id}.jpg), when wider than 600 px, re-encoded as WebP at
  800 px wide. Smaller sources keep the image already in the page.
- Package categories: the same names as data/packages.json.

Run from the repository root:  python3 website/update_data.py
"""
import base64
import glob
import html
import io
import json
import os
import re

from PIL import Image

SITE = 'website/index.html'
SKIP_IMAGES = {'202'}  # its source photo shows another product (K Concentrate)
MAX_W = 800


def as_list(items, tag, cls):
    li = ''.join(f'<li>{html.escape(x)}</li>' for x in items)
    return f'<{tag} class="{cls}">{li}</{tag}>'


def best_image(pid):
    hq = sorted(glob.glob(f'images/products-hq/{pid}.*'))
    src = hq[0] if hq else f'images/products/{pid}.jpg'
    return src if os.path.exists(src) else None


def webp_data_uri(path):
    im = Image.open(path)
    im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=82, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()


def main():
    page = open(SITE, encoding='utf-8').read()
    m = re.search(r'(const DATA\s*=\s*)(\{.*?\})(;\s*\n)', page, re.S)
    data = json.loads(m.group(2))

    ar = {str(x['id']): x for x in json.load(open('data/marketing-content.json', encoding='utf-8'))['products']}
    en = {str(x['id']): x for x in json.load(open('data/marketing-content-en.json', encoding='utf-8'))['products']}
    pkgs = {str(x['id']): x for x in json.load(open('data/packages.json', encoding='utf-8'))}

    images = 0
    for p in data['products']:
        pid = str(p['id'])
        if pid in ar:
            p['mkt_ar'] = ar[pid]['mkt']
            p['why_ar'] = as_list(ar[pid]['why'], 'ul', 'pts')
            p['how_ar'] = as_list(ar[pid]['how'], 'ol', 'steps')
        if pid in en:
            p['mkt_en'] = en[pid]['mkt']
            p['why_en'] = as_list(en[pid]['why'], 'ul', 'pts')
            p['how_en'] = as_list(en[pid]['how'], 'ol', 'steps')
    for item in data['products'] + data['packages']:
        pid = str(item['id'])
        src = best_image(pid)
        if pid in SKIP_IMAGES or not src or Image.open(src).width <= 600:
            continue
        item['image'] = webp_data_uri(src)
        images += 1
    for k in data['packages']:
        src = pkgs.get(str(k['id']))
        if src:
            k['category_ar'], k['category_en'] = src['category_ar'], src['category_en']

    blob = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    page = page[: m.start(2)] + blob + page[m.end(2):]
    open(SITE, 'w', encoding='utf-8').write(page)
    print(f'texts: {len(ar)} products, images replaced: {images}, size: {len(page) / 1e6:.2f} MB')


if __name__ == '__main__':
    main()
