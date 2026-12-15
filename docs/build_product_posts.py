"""Build docs/product-posts.txt: one ready-to-paste post per product.

Run from the repo root:  python3 docs/build_product_posts.py

Sources:
  data/products.json          name, company, category, price
  data/marketing-content.json benefits (why)
  data/social-posts.json      hook, body, usage line, caution, hashtags
"""
import json
import re

PHONE = '07746990111'
HANDLE = '@timcoiq'
OUT = 'docs/product-posts.txt'

CAT_TAG = {
    'العناية بالبشرة والحماية من الشمس': '#العناية_بالبشرة',
    'التفتيح وتوحيد اللون': '#تفتيح_البشرة',
    'العناية بالشعر': '#العناية_بالشعر',
    'العناية بالجسم والعلاجات الخاصة': '#العناية_بالجسم',
    'المكملات والرشاقة': '#مكملات_غذائية',
}
NO_BRAND_LINE = {'Parkville', 'Supplements'}  # brand already in the name, or none
ARABIC = re.compile(r'[؀-ۿ]')

products = json.load(open('data/products.json', encoding='utf-8'))
why = {str(x['id']): x['why'] for x in json.load(open('data/marketing-content.json', encoding='utf-8'))['products']}
posts = json.load(open('data/social-posts.json', encoding='utf-8'))['products']


def arabic_body(body, name, company):
    """Drop the leading Latin product name so each line starts in Arabic.

    Facebook, Instagram and TikTok set a line's direction from its first
    letter; a line that starts in Latin would be laid out left to right.
    """
    m = ARABIC.search(body)
    rest = body[m.start():] if m else ''
    if rest.startswith('من ' + company):
        rest = rest[len('من ' + company):].lstrip()
    if not ARABIC.match(rest):
        raise SystemExit(f'body does not start in Arabic: {name}: {rest[:40]}')
    return rest


def price(p):
    return f'{p:,} د.ع'


blocks = []
index = []
for p in sorted(products, key=lambda x: x['id']):
    pid = str(p['id'])
    s = posts[pid]
    company = p['company']
    brand = '' if company in NO_BRAND_LINE else company
    title = p['name'] + (f' | {brand}' if brand else '')

    tags = ['#تيمكو', '#timco', CAT_TAG.get(p['category_ar'], ''), *s['tags'], '#العراق']
    seen, uniq = set(), []
    for t in tags:
        if t and t not in seen:
            seen.add(t)
            uniq.append(t)

    lines = [
        s['hook'],
        '',
        title,
        arabic_body(s['body'], p['name'], company),
        '',
        *[f'✅ {w}' for w in why[pid]],
        '',
        f'طريقة الاستخدام: {s["use"]}',
    ]
    if s.get('warn'):
        lines.append(f'تنبيه: {s["warn"]}')
    lines += [
        '',
        f'💰 السعر: {price(p["price"])}',
        '',
        'للطلب من تيمكو:',
        f'📞 واتساب: {PHONE}',
        f'📲 فيسبوك وإنستغرام وتيك توك: {HANDLE}',
        '',
        ' '.join(uniq),
    ]

    search = f'#{pid} | {p["name"]} | {s["ar"]} | {company} | {p["category_ar"]}'
    blocks.append('\n'.join([
        '=' * 60,
        search,
        '=' * 60,
        *lines,
        '-' * 20 + f' نهاية #{pid} ' + '-' * 20,
    ]))
    index.append(f'#{pid}  {p["name"]}  ({s["ar"]})')

head = [
    'نصوص منشورات منتجات تيمكو',
    f'عدد المنتجات: {len(blocks)}',
    '',
    'طريقة الاستخدام:',
    '1- ابحث داخل الملف (Ctrl+F) برقم المنتج مثل #100، أو باسمه بالإنجليزية أو بالعربية، أو باسم الشركة.',
    '2- انسخ النص الواقع بين سطر "=====" الثاني وسطر "نهاية".',
    '3- سطر البحث الذي يبدأ بالرقم لا يُنسخ.',
    '',
    'الفهرس:',
    *index,
    '',
]
text = '\n'.join(head) + '\n' + '\n\n'.join(blocks) + '\n'

# Copy-paste safety checks
bad = re.findall(r'[\t​-‏‪-‮⁦-⁩﻿ ]', text)
if bad:
    raise SystemExit(f'hidden characters found: {set(map(hex, map(ord, bad)))}')
assert text.count(PHONE) == len(products), 'phone number missing in some posts'
assert not re.search(r'0774\s+699|0774-699', text), 'phone number split'

open(OUT, 'w', encoding='utf-8', newline='\n').write(text)
print(f'wrote {OUT}: {len(blocks)} posts, {len(text)} chars')
