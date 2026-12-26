"""Pack the built site into one file, website/preview.html, to try it without publishing.

Run after website/build.py, from the repository root:  python3 website/tools/preview.py
Everything is embedded (pages, images, fonts); links between pages work inside the file.
The file is for review only and is git-ignored.
"""
import base64
import glob
import io
import json
import os
import re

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


images = {'/' + os.path.relpath(p, PUB): uri(p)
          for p in glob.glob(f'{PUB}/img/p/*-800.webp') + glob.glob(f'{PUB}/img/site/*.webp') + [f'{PUB}/icons/icon-512.png']
          if not re.search(r'hero-\d-1200', p)}

pages = {}
for path in ['index.html', '404.html'] + sorted(os.path.relpath(p, PUB) for p in glob.glob(f'{PUB}/p/*.html')):
    h = text(path)
    title = re.search(r'<title>(.*?)</title>', h).group(1)
    attrs = re.search(r'<body([^>]*)>', h).group(1)
    body = re.search(r'<body[^>]*>(.*?)<script src=', h, re.S).group(1)
    pages['/' if path == 'index.html' else '/' + path[:-5]] = [title, attrs, body]

latin = [(0x20, 0x17F), (0x391, 0x3C9), (0x2010, 0x2030), (0xD7, 0xD7), (0x2212, 0x2212)]
css = (font('Cairo', 'Cairo-Variable.ttf', latin + [(0x600, 0x6FF), (0xFB50, 0xFDFF), (0xFE70, 0xFEFF)])
       + font('Inter', 'Inter-Variable.ttf', latin) + text('assets/site.css')
       + '.pv-note{background:#1B2430;color:#fff;text-align:center;font-size:.76rem;padding:6px 10px}')
js = lambda s: s.replace('</', '<\\/')
packed = {'css': css, 'data': text('assets/data.js'), 'app': text('assets/app.js'), 'pages': pages, 'images': images}

shell = """<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>timco preview</title></head><body><script>
window.PV = %s;
window.pvShow = function (path, hash) {
  var P = window.PV, key = P.pages[path] ? path : '/404', pg = P.pages[key];
  var img = function (html) {
    return html.replace(/ (?:srcset|sizes|imagesrcset)="[^"]*"/g, '')
      .replace(/(src=")(\\/[^"?]+)(\\?[^"]*)?"/g, function (m, a, u) { u = u.replace('-400.webp', '-800.webp'); return a + (P.images[u] || u) + '"'; });
  };
  var close = '<' + '/script>';
  document.open();
  document.write('<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' + pg[0] +
    '</title><style>' + P.css + '</style></head><body' + pg[1] + '><div class="pv-note">معاينة فقط: هذه النسخة غير منشورة على الموقع</div>' + img(pg[2]) +
    '<script>window.eval(window.PV.data);window.eval(window.PV.app);window.pvBind(' + JSON.stringify(hash || '') + ');' + close + '</body></html>');
  document.close();
};
window.pvFix = function () {
  document.querySelectorAll('img').forEach(function (i) {
    var s = i.getAttribute('src') || '';
    if (s[0] === '/') { i.removeAttribute('srcset'); var u = s.split('?')[0].replace('-400.webp', '-800.webp'); if (window.PV.images[u]) i.src = window.PV.images[u]; }
  });
};
window.pvBind = function (hash) {
  window.pvFix();
  new MutationObserver(window.pvFix).observe(document.body, {childList: true, subtree: true});
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href');
    if (h[0] === '#') { e.preventDefault(); var t = h.length > 1 && document.querySelector(h); if (t) t.scrollIntoView({behavior: 'smooth'}); return; }
    if (h[0] !== '/') return;
    e.preventDefault();
    var parts = h.split('#'), home = document.body.dataset.page === 'home';
    if (parts[0] === '/' && home) { var el = parts[1] && document.getElementById(parts[1]); if (el) el.scrollIntoView({behavior: 'smooth'}); else window.scrollTo(0, 0); return; }
    window.pvShow(parts[0], parts[1]);
  });
  window.scrollTo(0, 0);
  if (hash) { var x = document.getElementById(hash); if (x) x.scrollIntoView(); }
};
window.pvShow('/');
</script></body></html>
""" % js(json.dumps(packed, ensure_ascii=False))
out = os.path.join(SITE, 'preview.html')
open(out, 'w', encoding='utf-8').write(shell)
print(f'{out}: {len(shell.encode()) / 1e6:.1f} MB, {len(pages)} pages')
