"""Pack the built site so it can be tried without publishing it to timcoiq.com.

Run after website/build.py, from the repository root:  python3 website/tools/preview.py
- website/preview.html   one self-contained file (images and fonts inside), to open on a computer
- website/preview-web/   the same page with its images as separate files, to host as a private page
Pages open by address (#p-101), so the back button works. Both outputs are git-ignored.
"""
import base64
import glob
import io
import json
import os
import re
import shutil

from fontTools import subset
from fontTools.ttLib import TTFont

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(SITE, 'public')
FONTS = os.path.join(os.path.dirname(SITE), 'video/social/public/fonts')
MIME = {'webp': 'image/webp', 'png': 'image/png'}


def text(rel):
    return open(os.path.join(PUB, rel), encoding='utf-8').read()


def uri(path):
    return f'data:{MIME[path.rsplit(".", 1)[1]]};base64,' + base64.b64encode(open(path, 'rb').read()).decode()


def font(name, file, ranges):
    f = TTFont(os.path.join(FONTS, file))
    opt = subset.Options()
    opt.flavor, opt.layout_features = 'woff2', ['*']
    sub = subset.Subsetter(opt)
    sub.populate(unicodes=[c for a, b in ranges for c in range(a, b + 1)])
    sub.subset(f)
    f.flavor = 'woff2'
    buf = io.BytesIO()
    f.save(buf)
    return (f'@font-face{{font-family:{name};font-weight:200 900;src:url(data:font/woff2;base64,'
            f'{base64.b64encode(buf.getvalue()).decode()}) format("woff2")}}')


NOTE = 'معاينة فقط: هذه النسخة غير منشورة على الموقع'


def links(h):
    h = re.sub(r'href="/p/(\d+)"', r'href="#p-\1"', h)
    return re.sub(r'href="/(?:#([\w-]*))?"', lambda m: f'href="#{m.group(1) or "home"}"', h)


pages = {}
for path in ['index.html', '404.html'] + sorted(os.path.relpath(p, PUB) for p in glob.glob(f'{PUB}/p/*.html')):
    h = text(path)
    title = re.search(r'<title>(.*?)</title>', h).group(1)
    attrs = dict(re.findall(r'data-(\w+)="([^"]*)"', re.search(r'<body([^>]*)>', h).group(1)))
    body = links(re.search(r'<body[^>]*>(.*?)<script src=', h, re.S).group(1))
    body = re.sub(r' (?:srcset|sizes|imagesrcset)="[^"]*"', '', body)
    body = re.sub(r'src="(/[^"?]+)[^"]*"', r'src="{{\1}}"', body)
    key = {'index.html': 'home', '404.html': '404'}.get(path) or 'p-' + path[2:-5].replace('item-', '')
    pages[key] = {'title': title, 'attrs': attrs, 'body': body}


def once(code, old, new):
    assert code.count(old) >= 1, f'app.js changed, preview.py must follow: {old}'
    return code.replace(old, new)


app = text('assets/app.js')
app = once(app, 'href="/p/${', 'href="#p-${')
app = once(app, '`/img/p/${it.id}-${w}.webp?v=${it.iv}`', 'window.pvImage(`/img/p/${it.id}-800.webp`)')
app = once(app, ' srcset="${srcSet(it)}"', '')
app = once(app, "location.origin + location.pathname", "'https://timcoiq.com/p/' + it.id")
app = once(app, "'serviceWorker' in navigator", 'false')

latin = [(0x20, 0x17F), (0x391, 0x3C9), (0x2010, 0x2030), (0xD7, 0xD7), (0x2212, 0x2212)]
css = (font('Cairo', 'Cairo-Variable.ttf', latin + [(0x600, 0x6FF), (0xFB50, 0xFDFF), (0xFE70, 0xFEFF)])
       + font('Inter', 'Inter-Variable.ttf', latin) + text('assets/site.css')
       + '.pv-note{background:#1B2430;color:#fff;text-align:center;font-size:.76rem;padding:6px 10px}')
images = sorted(glob.glob(f'{PUB}/img/p/*-800.webp') + glob.glob(f'{PUB}/img/site/logo*.webp')
                + glob.glob(f'{PUB}/img/site/hero-*-800.webp') + [f'{PUB}/icons/icon-512.png'])

SHELL = """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>معاينة موقع تيمكو</title>
<meta name="claude:search" content="Preview of the timco online store: skin care, hair care and supplement products with prices in Iraqi dinar, search and filters, product pages, and a cart that prepares a WhatsApp order. Arabic and English, white with blue and green.">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>%(css)s</style>
</head>
<body>
<script>%(data)s</script>
<script>
const PV_IMAGES = %(images)s;
const PV_PAGES = %(pages)s;
window.pvImage = path => PV_IMAGES[path] || '';
function runApp() {
%(app)s
}
{
  let current = null, homeY = 0, clicked = false, undo = [];
  const watch = target => {
    const add = target.addEventListener;
    target.addEventListener = (...a) => { add.apply(target, a); undo.push(() => target.removeEventListener(...a)); };
    return () => { delete target.addEventListener; };
  };
  const nativeInterval = window.setInterval;
  window.setInterval = (...a) => { const id = nativeInterval(...a); undo.push(() => clearInterval(id)); return id; };

  // Show the page named in the address: #p-101 is a product, anything else is a place on the home page
  const show = () => {
    const name = location.hash.slice(1), isItem = /^p-/.test(name);
    const key = isItem ? (PV_PAGES[name] ? name : '404') : 'home';
    if (key !== current) {
      if (current === 'home') homeY = lastY;
      undo.forEach(f => f()); undo = [];
      const page = PV_PAGES[key], body = document.body;
      current = key;
      document.title = page.title;
      body.className = '';
      delete body.dataset.id;
      Object.assign(body.dataset, page.attrs);
      body.innerHTML = '<div class="pv-note">%(note)s</div>' + page.body.replace(/\\{\\{(.*?)\\}\\}/g, (m, p) => PV_IMAGES[p] || '');
      const stop = [watch(window), watch(document)];
      runApp();
      stop.forEach(f => f());
      const place = !isItem && clicked && document.getElementById(name);
      if (place) place.scrollIntoView(); else window.scrollTo(0, isItem || clicked ? 0 : homeY);
    } else if (!isItem && clicked && !document.getElementById(name)) window.scrollTo(0, 0);
    clicked = false; lastY = window.scrollY;
  };
  let lastY = 0;
  window.addEventListener('scroll', () => { if (current === 'home' && !/^#p-/.test(location.hash)) lastY = window.scrollY; }, {passive: true});
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    clicked = true;
    if (a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); show(); }
  });
  window.addEventListener('hashchange', show);
  show();
}
</script>
</body>
</html>
"""
js = lambda s: s.replace('</', '<\\/')


def build(sources):
    return SHELL % {'css': css, 'data': js(text('assets/data.js')), 'app': js(app), 'note': NOTE,
                    'images': js(json.dumps(sources)), 'pages': js(json.dumps(pages, ensure_ascii=False))}


out = os.path.join(SITE, 'preview.html')
open(out, 'w', encoding='utf-8').write(build({'/' + os.path.relpath(p, PUB): uri(p) for p in images}))
print(f'{out}: {os.path.getsize(out) / 1e6:.1f} MB, {len(pages)} pages')

web = os.path.join(SITE, 'preview-web')
shutil.rmtree(web, ignore_errors=True)
os.makedirs(os.path.join(web, 'img'))
for p in images:
    shutil.copy(p, os.path.join(web, 'img'))
open(os.path.join(web, 'index.html'), 'w', encoding='utf-8').write(
    build({'/' + os.path.relpath(p, PUB): 'img/' + os.path.basename(p) for p in images}))
print(f'{web}: {len(images)} images')
