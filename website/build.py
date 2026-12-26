"""Build the timco website into website/public/ from website/src/.

Run from the repository root:
    python3 website/build.py          # pages, data, sitemap
    python3 website/build.py --og     # also re-render the share images (needs Node + Playwright)
    python3 website/tools/preview.py  # one self-contained file to try the site without publishing it

Inputs:
  website/src/site-data.json   products and packages (texts, prices, image flags)
  website/src/index.html       home page template
  website/src/product.html     product / package page template
  website/src/partials/*.html  head, header, footer
  data/social-posts.json       Arabic product names, used for search

Outputs (all inside website/public/, the folder that gets deployed):
  index.html, p/{id}.html, 404.html, assets/data.js, sw.js, sitemap.xml, og/*.jpg (with --og)

Hand-written files deployed as they are: assets/site.css, assets/app.js, manifest.webmanifest,
robots.txt, _headers, favicon.ico, icons/, img/.
"""
import datetime
import hashlib
import html
import json
import os
import re
import subprocess
import sys
import urllib.parse

SRC = os.path.dirname(os.path.abspath(__file__))       # website/
REPO = os.path.dirname(SRC)
ROOT = os.path.join(SRC, 'public')                       # deployed folder
OG_STATE = os.path.join(SRC, 'src/og-state.json')
SITE_URL = 'https://timcoiq.com'
PHONE = '+9647746990111'
WA = '9647746990111'

CAT_COLOR = {
    'العناية بالبشرة والحماية من الشمس': '#D79A3B',
    'التفتيح وتوحيد اللون': '#8B6FB3',
    'العناية بالشعر': '#3D9188',
    'العناية بالجسم والعلاجات الخاصة': '#5B7B99',
    'المكملات والرشاقة': '#4FA75A',
}

ICON_WA = ('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.06-1.33A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.6 0-3.1-.42-4.4-1.15l-.31-.18-3.01.79.8-2.93-.2-.3A7.93 7.93 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.4-5.8c-.24-.12-1.43-.7-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.29-.74-1.77-.19-.46-.39-.4-.54-.41-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28z"/></svg>')
ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
TRUST_ICONS = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2l6.8 2.7v4.6c0 4.6-2.9 7.9-6.8 9.3-3.9-1.4-6.8-4.7-6.8-9.3V5.9z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5h11v9H3z"/><path d="M14 9.5h3.6l3.4 3.4v2.6h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h16v10H9l-5 4z"/><path d="M12 8v5M9.5 10.5h5"/></svg>',
]
TRUST_TEXT = [
    ('منتجات أصلية', 'من شركات عالمية موثوقة'),
    ('توصيل لكل المحافظات', 'أينما كنت في العراق'),
    ('الدفع عند الاستلام', 'ادفع عند وصول طلبك'),
    ('استشارة صيدلانية', 'اسأل الصيدلاني قبل الطلب'),
]

esc = html.escape


def read(rel):
    base = SRC if rel.startswith('src/') else ROOT
    return open(os.path.join(base, rel), encoding='utf-8').read()


def write(rel, text):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8', newline='\n').write(text)


def short_hash(text):
    return hashlib.md5(text.encode('utf-8')).hexdigest()[:8]


def file_hash(path):
    return hashlib.md5(open(path, 'rb').read()).hexdigest()[:8]


def srcset(it):
    """Image URL and srcset; ?v= changes with the file, so browsers never keep an old photo."""
    base, v, w = f'/img/p/{it["id"]}', it['iv'], min(it['img_w'], 800)
    small, large = f'{base}-400.webp?v={v}', f'{base}-800.webp?v={v}'
    return large, f'{small} 400w, {large} {w}w'


def fill(tpl, values):
    out = re.sub(r'\{\{(\w+)\}\}', lambda m: values.get(m.group(1), m.group(0)), tpl)
    left = re.findall(r'\{\{\w+\}\}', out)
    if left:
        raise SystemExit(f'unfilled placeholders: {sorted(set(left))}')
    return out


def fmt(n):
    return f'{n:,}'


def clip(text, n=150):
    text = re.sub(r'\s+', ' ', text).strip()
    return text if len(text) <= n else text[:n].rsplit(' ', 1)[0] + '…'


def strip_tags(s):
    return re.sub(r'<[^>]+>', ' ', s)


def og_image(key):
    rel = f'og/{key}.jpg'
    return f'{SITE_URL}/{rel}' if os.path.exists(os.path.join(ROOT, rel)) else f'{SITE_URL}/og/home.jpg'


def load_data():
    data = json.load(open(os.path.join(SRC, 'src/site-data.json'), encoding='utf-8'))
    posts = json.load(open(os.path.join(REPO, 'data/social-posts.json'), encoding='utf-8'))['products']
    for p in data['products']:
        p['name_ar_search'] = posts.get(str(p['id']), {}).get('ar', '')
    for it in data['products'] + data['packages']:
        if it['image']:
            it['iv'] = file_hash(os.path.join(ROOT, f'img/p/{it["id"]}-800.webp'))
    return data


def page_file(pid):
    """Cloudflare Pages shows any file called 404.html for unknown addresses, so product 404 needs
    another file name; public/_redirects keeps its address /p/404."""
    return 'p/item-404.html' if int(pid) == 404 else f'p/{pid}.html'


CARD_ICONS = (f'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-wa" {ICON_WA[5:-6]}</symbol></svg>')


def card_html(it, items):
    """The full Arabic card, the same as cardHTML() in app.js, so the shop is complete even if the script never runs."""
    pid, name = it['id'], it['name']
    img, sizes = srcset(it) if it.get('image') else ('', '')
    visual = (f'<a class="card-link card-visual has-photo" href="/p/{pid}"><img src="{img.replace("-800.webp", "-400.webp")}" '
              f'srcset="{sizes if it["img_w"] > 400 else sizes.split(", ")[0]}" sizes="(max-width:560px) 92vw, 280px" alt="{esc(name)}" '
              'loading="lazy" decoding="async" width="400" height="400"></a>' if img else
              f'<a class="card-link card-visual" href="/p/{pid}"><span class="ph-note">الصورة قريباً</span></a>')
    how = f'<div class="detail-block"><b>طريقة الاستخدام</b>{it["how_ar"]}</div>'
    if it['kind'] == 'package':
        names = '، '.join(items[x]['name'] for x in it['product_ids'] if x in items)
        extra = (f'<div class="pkg-includes"><b>يحتوي على:</b> {esc(names)}</div><details><summary>طريقة الاستخدام</summary>'
                 f'<div class="detail-block">{it["how_ar"].replace(chr(10), "<br>")}</div></details>')
    else:
        extra = ('<details><summary>التفاصيل</summary>'
                 f'<div class="detail-block"><b>سبب الاستخدام</b>{it["why_ar"]}</div>{how}</details>')
    was, off = '', ''
    if it.get('price_before'):
        was = f'<del>{fmt(it["price_before"])}</del>'
        off = f'<span class="off">خصم {fmt(it["price_before"] - it["price"])} د.ع</span>'
    return (f'<div class="card" style="--cat-color:{CAT_COLOR.get(it["category_ar"], "#1F5C8B")}">{visual}<div class="card-body">'
            f'<div class="card-top"><span class="badge">{esc(it["category_ar"])}</span><div class="company-group">'
            f'<span class="company">{esc(it["company"])}</span><span class="prod-id"><bdi dir="ltr">#{pid}</bdi></span></div></div>'
            f'<h3><a href="/p/{pid}">{esc(name)}</a></h3><p class="tagline">{esc(it["mkt_ar"])}</p>{extra}'
            f'<div class="price-row"><div class="price">{fmt(it["price"])}<small>د.ع</small>{was}</div>{off}</div>'
            f'<div class="card-actions"><button class="add-btn" type="button" data-add="{pid}"><span>أضف إلى السلة</span></button>'
            f'<a class="wa-icon-btn" target="_blank" rel="noopener" aria-label="اطلب عبر واتساب" title="اطلب عبر واتساب" href="{wa_order(it)}">'
            '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="#i-wa"/></svg><b>اطلب عبر واتساب</b></a></div></div></div>')


def wa_order(it):
    return f'https://wa.me/{WA}?text=' + urllib.parse.quote(f'مرحباً تيمكو، أريد طلب: {it["name"]} (#{it["id"]})', safe="!'()*")


def related(it, items):
    """The same choice as renderProductPage() in app.js."""
    if it['kind'] == 'package':
        return [items[x] for x in it['product_ids'] if x in items]
    packs = [k for k in items.values() if k['kind'] == 'package' and it['id'] in k['product_ids']]
    same = [p for p in items.values() if p['kind'] == 'product' and p['category_ar'] == it['category_ar'] and p['id'] != it['id']]
    return packs + sorted(same, key=lambda p: p['company'] != it['company'])[:8]


def share_key(it):
    """What a share image shows. When it changes, the image must be rendered again."""
    name = it['name_ar'] if it['kind'] == 'package' else it['name']
    return short_hash('|'.join([name, str(it['price']), it['category_ar'], it['company'], it.get('iv', '')]))


def main(render_og=False):
    data = load_data()
    data_js = 'window.DATA=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
    write('assets/data.js', data_js)
    versions = {
        'V_CSS': short_hash(read('assets/site.css')),
        'V_JS': short_hash(read('assets/app.js')),
        'V_DATA': short_hash(data_js),
    }
    versions['V_SW'] = short_hash(''.join(versions.values()) + read('src/sw.js'))
    versions['SCRIPTS'] = fill(read('src/partials/scripts.html'), versions)
    header = fill(read('src/partials/header.html'), {'WA_ICON': ICON_WA})
    footer = read('src/partials/footer.html')
    head_tpl = read('src/partials/head.html')

    def head(title, desc, url, og, og_type='website'):
        return fill(head_tpl, {'TITLE': esc(title), 'DESC': esc(desc), 'URL': url, 'OG_IMAGE': og,
                               'OG_TYPE': og_type, **versions})

    items = {p['id']: dict(p, kind='product') for p in data['products']}
    items.update({k['id']: dict(k, kind='package', name=k['name_ar']) for k in data['packages']})

    if render_og:
        render_share_images(items)
        json.dump({str(i): share_key(it) for i, it in items.items()}, open(OG_STATE, 'w'), indent=1)
    state = json.load(open(OG_STATE)) if os.path.exists(OG_STATE) else {}
    stale = [str(i) for i, it in items.items() if state.get(str(i)) != share_key(it)]
    if stale:
        print(f'WARNING: share images out of date for {", ".join(stale)}. Run: python3 website/build.py --og')

    # ---------- home ----------
    trust = '<section class="trust">' + ''.join(
        f'<div class="trust-item"><div class="ti-icon">{TRUST_ICONS[i]}</div><div>'
        f'<b data-k="trust{i + 1}_t">{esc(a)}</b><span data-k="trust{i + 1}_s">{esc(b)}</span></div></div>'
        for i, (a, b) in enumerate(TRUST_TEXT)) + '</section>'
    store = {
        '@context': 'https://schema.org',
        '@graph': [
            {'@type': 'WebSite', 'name': 'timco | تيمكو', 'url': SITE_URL + '/', 'inLanguage': ['ar', 'en']},
            {'@type': 'Store', 'name': 'timco | تيمكو', 'url': SITE_URL + '/',
             'logo': SITE_URL + '/icons/icon-512.png', 'image': SITE_URL + '/og/home.jpg',
             'telephone': PHONE, 'email': 'iqtimco@gmail.com', 'priceRange': 'IQD',
             'currenciesAccepted': 'IQD', 'paymentAccepted': 'Cash on delivery',
             'address': {'@type': 'PostalAddress', 'addressCountry': 'IQ'}, 'areaServed': 'IQ',
             'sameAs': ['https://www.instagram.com/timcoiq', 'https://www.tiktok.com/@timcoiq',
                        'https://www.facebook.com/share/1E6rN7bcDy/']},
        ],
    }
    cards = lambda lst: ''.join(card_html(x, items) for x in lst)
    home_desc = ('تيمكو: متجر عراقي لمنتجات العناية بالبشرة والشعر والمكملات من ACM وISISPHARMA وNoreva. '
                 'منتجات أصلية، توصيل لكل المحافظات، والدفع عند الاستلام. اطلب عبر واتساب.')
    write('index.html', fill(read('src/index.html'), {
        'HEAD': head('timco | تيمكو: العناية بالبشرة والمكملات', home_desc, SITE_URL + '/', og_image('home')),
        'JSONLD': json.dumps(store, ensure_ascii=False).replace('</', '<\\/'),
        'HEADER': header, 'FOOTER': footer, 'TRUST': trust,
        'PRODUCT_CARDS': CARD_ICONS + cards(x for x in items.values() if x['kind'] == 'product'),
        'PACKAGE_CARDS': cards(x for x in items.values() if x['kind'] == 'package'),
        **versions,
    }))

    # ---------- product and package pages ----------
    tpl = read('src/product.html')
    for pid, it in items.items():
        is_pkg = it['kind'] == 'package'
        name = it['name_ar'] if is_pkg else it['name']
        url = f'{SITE_URL}/p/{pid}'
        visual, img = ('<div class="pdp-soon"><img src="/icons/icon-512.png" alt="" width="512" height="512">'
                       '<span data-k="photo_pending">الصورة قريباً</span></div>'), ''
        if it.get('image'):
            img, sizes = srcset(it)
            visual = (f'<img src="{img}" srcset="{sizes}" sizes="(max-width:820px) 90vw, 540px" alt="{esc(name)}" '
                      f'width="{it["img_w"]}" height="{it["img_h"]}" fetchpriority="high">')
        if is_pkg:
            inc = ''.join(f'<li><a href="/p/{x}">{esc(items[x]["name"])}</a></li>' for x in it['product_ids'] if x in items)
            details = (f'<div class="pdp-box"><h2 data-k="includes_label">يحتوي على</h2><ul class="pts">{inc}</ul></div>'
                       f'<div class="pdp-box"><h2 data-k="how_label">طريقة الاستخدام</h2>'
                       f'<div id="pdHow"><p>{esc(it["how_ar"]).replace(chr(10), "<br>")}</p></div></div>')
        else:
            details = (f'<div class="pdp-box"><h2 data-k="why_label">سبب الاستخدام</h2><div id="pdWhy">{it["why_ar"]}</div></div>'
                       f'<div class="pdp-box"><h2 data-k="how_label">طريقة الاستخدام</h2><div id="pdHow">{it["how_ar"]}</div></div>')
        desc = clip(f'{it["mkt_ar"]} السعر {fmt(it["price"])} د.ع. منتجات أصلية، توصيل لكل المحافظات، الدفع عند الاستلام.', 200)
        ld = {
            '@context': 'https://schema.org', '@type': 'Product', 'name': name, 'sku': str(pid),
            'description': clip(strip_tags(it['mkt_ar'] + ' ' + (it.get('why_ar') or '')), 300),
            'category': it['category_ar'], 'url': url,
            'offers': {'@type': 'Offer', 'price': it['price'], 'priceCurrency': 'IQD', 'url': url,
                       'availability': 'https://schema.org/InStock', 'itemCondition': 'https://schema.org/NewCondition',
                       'seller': {'@type': 'Organization', 'name': 'timco | تيمكو'}},
        }
        if img:
            ld['image'] = [SITE_URL + img]
        if it['company'] != 'Supplements':  # a section name, not a brand
            ld['brand'] = {'@type': 'Brand', 'name': it['company']}
        breadcrumb = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'الرئيسية', 'item': SITE_URL + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': 'البكجات' if is_pkg else 'المنتجات',
             'item': SITE_URL + ('/#packages' if is_pkg else '/#products')},
            {'@type': 'ListItem', 'position': 3, 'name': name, 'item': url}]}
        write(page_file(pid), fill(tpl, {
            'HEAD': head(f'{name} | تيمكو', desc, url, og_image(str(pid)), 'product'),
            'JSONLD': json.dumps([ld, breadcrumb], ensure_ascii=False).replace('</', '<\\/'),
            'HEADER': header, 'FOOTER': footer, 'ID': str(pid),
            'SECTION': 'packages' if is_pkg else 'products',
            'SECTION_K': 'nav_packages' if is_pkg else 'nav_products',
            'SECTION_LABEL': 'البكجات' if is_pkg else 'المنتجات',
            'NAME': esc(name), 'COLOR': CAT_COLOR.get(it['category_ar'], '#1F5C8B'), 'VISUAL': visual,
            'CATEGORY': esc(it['category_ar']), 'COMPANY': esc(it['company']), 'MKT': esc(it['mkt_ar']),
            'PRICE': fmt(it['price']),
            'OFF': (f'<del>{fmt(it["price_before"])}</del><span class="off">خصم {fmt(it["price_before"] - it["price"])} د.ع</span>'
                    if it.get('price_before') else ''),
            'WA': wa_order(it), 'RELATED': CARD_ICONS + cards(related(it, items)),
            'WA_ICON': ICON_WA, 'I_CHECK': ICON_CHECK, 'DETAILS': details,
            'RELATED_TITLE': 'منتجات البكج' if is_pkg else 'قد يهمك أيضاً',
            **versions,
        }))

    # ---------- 404 ----------
    # Without this file Cloudflare Pages would answer unknown addresses with the home page.
    page_head = re.sub(r'<link rel="canonical"[^>]*>', '<meta name="robots" content="noindex">',
                       head('الصفحة غير موجودة | تيمكو', home_desc, SITE_URL + '/', og_image('home')))
    write('404.html', fill(read('src/404.html'), {'HEAD': page_head, 'HEADER': header, 'FOOTER': footer, **versions}))

    # ---------- service worker ----------
    write('sw.js', fill(read('src/sw.js'), {'VERSION': versions['V_SW'], **versions}))

    # ---------- sitemap ----------
    today = datetime.date.today().isoformat()
    urls = [SITE_URL + '/'] + [f'{SITE_URL}/p/{pid}' for pid in items]
    write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + ''.join(f'  <url><loc>{u}</loc><lastmod>{today}</lastmod></url>\n' for u in urls) + '</urlset>\n')

    print(f'built: index.html, {len(items)} item pages, 404.html, sitemap.xml ({len(urls)} urls), assets/data.js')


def render_share_images(items):
    """Render 1200x630 share images (og/{id}.jpg and og/home.jpg) with Playwright."""
    os.makedirs(os.path.join(ROOT, 'og'), exist_ok=True)
    font = os.path.join(REPO, 'video/social/public/fonts/Cairo-Variable.ttf')
    inter = os.path.join(REPO, 'video/social/public/fonts/Inter-Variable.ttf')
    cut = os.path.join(REPO, 'video/social/public/products')
    row = ''.join(f'<img src="file://{cut}/{i}.png" style="height:{h}px">' for i, h in ((101, 330), (201, 430), (401, 400), (106, 345)))
    checks = ''.join(f'<li>{ICON_CHECK}{esc(a)}</li>' for a, _ in TRUST_TEXT)
    jobs = [{'out': os.path.join(ROOT, 'og/home.jpg'), 'html': f'''<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:Cairo;src:url(file://{font})}} @font-face{{font-family:Inter;src:url(file://{inter})}}
*{{box-sizing:border-box;margin:0}} body{{width:1200px;height:630px;font-family:Cairo,Inter;display:flex;background:linear-gradient(180deg,#fff,#E9F0F4);overflow:hidden}}
.panel{{width:560px;background:linear-gradient(160deg,#1F5C8B,#123A5A);color:#fff;padding:46px 56px 44px;display:flex;flex-direction:column;border-bottom-left-radius:120px}}
.logo{{height:74px;align-self:flex-start}} h1{{margin-top:34px;font-size:46px;line-height:1.35;font-weight:800;white-space:nowrap}}
.bar{{width:90px;height:6px;background:#4FA75A;border-radius:6px;margin-top:20px}}
ul{{list-style:none;padding:0;margin-top:22px;display:grid;gap:4px;font-size:24px;font-weight:600}} li{{display:flex;gap:12px;align-items:center}}
li svg{{width:26px;height:26px;color:#7FD08A}} .foot{{margin-top:auto;font:700 27px Inter;direction:ltr;text-align:right}}
.side{{flex:1;display:flex;align-items:flex-end;justify-content:center;gap:20px;padding:0 24px 78px}} .side img{{filter:drop-shadow(0 16px 16px rgba(20,50,80,.22))}}
</style></head><body><div class="panel"><img class="logo" src="file://{ROOT}/img/site/logo-white.webp">
<h1>العناية بالبشرة<br>والشعر والمكملات</h1><div class="bar"></div><ul>{checks}</ul><div class="foot">timcoiq.com</div></div>
<div class="side">{row}</div></body></html>'''}]
    for pid, it in items.items():
        name = it['name_ar'] if it['kind'] == 'package' else it['name']
        pic = (f'<img class="pic" src="file://{ROOT}/img/p/{pid}-800.webp">' if it.get('image') else
               f'<img class="pic" style="max-height:300px" src="file://{ROOT}/icons/icon-512.png">')
        jobs.append({'out': os.path.join(ROOT, f'og/{pid}.jpg'), 'html': f'''<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:Cairo;src:url(file://{font})}} @font-face{{font-family:Inter;src:url(file://{inter})}}
*{{box-sizing:border-box;margin:0}} body{{width:1200px;height:630px;font-family:Cairo,Inter;display:flex;background:#fff;overflow:hidden}}
.panel{{width:640px;height:630px;background:linear-gradient(160deg,#1F5C8B,#123A5A);color:#fff;padding:56px 60px;display:flex;flex-direction:column;
border-bottom-left-radius:120px}}
.logo{{height:58px;align-self:flex-start;filter:brightness(0) invert(1)}}
.cat{{margin-top:34px;align-self:flex-start;background:rgba(255,255,255,.14);border-radius:999px;padding:6px 18px;font-size:22px;font-weight:700}}
.name{{margin-top:18px;font-family:Inter,Cairo;font-size:{44 if len(name) < 34 else 36}px;font-weight:800;line-height:1.2;direction:{'rtl' if it['kind'] == 'package' else 'ltr'};text-align:right}}
.bar{{width:90px;height:6px;background:#4FA75A;border-radius:6px;margin-top:18px}}
.price{{margin-top:auto;font-size:56px;font-weight:800;font-family:Inter,Cairo}} .price small{{font-family:Cairo;font-size:26px;margin-right:10px}}
.foot{{margin-top:8px;font-size:22px;opacity:.85;font-family:Inter,Cairo;direction:ltr;text-align:right}}
.side{{flex:1;display:flex;align-items:center;justify-content:center;padding:40px}} .pic{{max-width:100%;max-height:540px;object-fit:contain}}
.brand{{position:absolute;left:40px;top:34px;font:800 26px Inter;color:#1F5C8B}}
</style></head><body><div class="panel"><img class="logo" src="file://{ROOT}/img/site/logo-white.webp">
<div class="cat">{esc(it['category_ar'])}</div><div class="name">{esc(name)}</div><div class="bar"></div>
<div class="price">{fmt(it['price'])}<small>د.ع</small></div><div class="foot">timcoiq.com · WhatsApp 0774 699 0111</div></div>
<div class="side">{'' if it['company'] == 'Supplements' else '<div class="brand">' + esc(it['company']) + '</div>'}{pic}</div></body></html>'''})
    jobfile = os.path.join(SRC, '.og-jobs.json')
    json.dump(jobs, open(jobfile, 'w', encoding='utf-8'), ensure_ascii=False)
    try:
        subprocess.run(['node', os.path.join(SRC, 'tools/og.mjs'), jobfile], check=True)
    finally:
        os.remove(jobfile)


if __name__ == '__main__':
    main(render_og='--og' in sys.argv)
