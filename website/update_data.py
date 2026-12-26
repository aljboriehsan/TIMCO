"""Refresh the site data (website/src/site-data.json) and product images, then rebuild.

- Product texts (Arabic and English): marketing line, reasons to use and
  usage steps, from data/marketing-content.json and
  data/marketing-content-en.json. Reasons become a bullet list, steps a
  numbered list.
- Prices and categories: from data/products.json and data/packages.json. A
  package with "price_before" shows its discount; delete that key to end it.
- Images: the best available source (images/products-hq/{id}.*, else
  images/products/{id}.jpg), written to website/public/img/p/{id}-400.webp and
  {id}-800.webp (never enlarged).

Run from the repository root:  python3 website/update_data.py
Then re-render the share images if a price, name or image changed:  python3 website/build.py --og
"""
import glob
import html
import json
import os
import subprocess
import sys

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, 'src/site-data.json')
IMG = os.path.join(HERE, 'public/img/p')
SKIP_IMAGES = {'202'}  # its source photo shows another product (K Concentrate)


def as_list(items, tag, cls):
    li = ''.join(f'<li>{html.escape(x)}</li>' for x in items)
    return f'<{tag} class="{cls}">{li}</{tag}>'


def best_image(pid):
    hq = sorted(glob.glob(f'images/products-hq/{pid}.*'))
    src = hq[0] if hq else f'images/products/{pid}.jpg'
    return src if os.path.exists(src) else None


def write_images(src, pid):
    im = Image.open(src)
    im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
    for w in (400, 800):
        x = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        x.save(os.path.join(IMG, f'{pid}-{w}.webp'), 'WEBP', quality=84, method=6)
    return im.size


def main():
    data = json.load(open(DATA, encoding='utf-8'))
    ar = {str(x['id']): x for x in json.load(open('data/marketing-content.json', encoding='utf-8'))['products']}
    en = {str(x['id']): x for x in json.load(open('data/marketing-content-en.json', encoding='utf-8'))['products']}
    prods = {str(x['id']): x for x in json.load(open('data/products.json', encoding='utf-8'))}
    pkgs = {str(x['id']): x for x in json.load(open('data/packages.json', encoding='utf-8'))}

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
        if pid in prods:
            p['price'] = int(prods[pid]['price'])
            p['category_ar'], p['category_en'] = prods[pid]['category_ar'], prods[pid]['category_en']
    for k in data['packages']:
        src = pkgs.get(str(k['id']))
        if src:
            k['price'] = int(src.get('price', k['price']))
            k.pop('price_before', None)
            if int(src.get('price_before') or 0) > k['price']:  # shown crossed out, with the discount
                k['price_before'] = int(src['price_before'])
            k['category_ar'], k['category_en'] = src['category_ar'], src['category_en']

    images = 0
    for item in data['products'] + data['packages']:
        pid = str(item['id'])
        src = best_image(pid)
        if pid in SKIP_IMAGES or not src:
            continue
        item['image'] = True
        item['img_w'], item['img_h'] = write_images(src, pid)
        images += 1

    json.dump(data, open(DATA, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'texts: {len(ar)} products, images written: {images}')
    subprocess.run([sys.executable, os.path.join(HERE, 'build.py')], check=True)


if __name__ == '__main__':
    main()
