/* timco site script: language, product grids, cart and WhatsApp ordering.
   Shared by the home page and the product pages. DATA comes from assets/data.js. */
(function () {
'use strict';

const WA_NUMBER = '9647746990111';
const CART_KEY = 'timco_cart';
const LANG_KEY = 'timco_lang';
const PAGE = document.body.dataset.page;          // "home" or "product"
const ITEM_ID = Number(document.body.dataset.id || 0);

const ICON = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.06-1.33A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.6 0-3.1-.42-4.4-1.15l-.31-.18-3.01.79.8-2.93-.2-.3A7.93 7.93 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.4-5.8c-.24-.12-1.43-.7-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.29-.74-1.77-.19-.46-.39-.4-.54-.41-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.3"/><path d="M12 2.5v3M12 18.5v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7z"/><path d="M18.5 14.5l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z"/></svg>',
  hair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 5c4 0 4 4 8 4s4-4 8-4"/><path d="M4 11c4 0 4 4 8 4s4-4 8-4"/><path d="M4 17c4 0 4 4 8 4s4-4 8-4"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3.2l6.8 2.7v4.6c0 4.6-2.9 7.9-6.8 9.3-3.9-1.4-6.8-4.7-6.8-9.3V5.9z"/><path d="M12 9v6M9 12h6"/></svg>',
  capsule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="9" width="19" height="6" rx="3"/><line x1="12" y1="9" x2="12" y2="15"/></svg>',
};

const CAT_VISUAL = {
  'العناية بالبشرة والحماية من الشمس': {color: '#D79A3B', icon: 'sun'},
  'التفتيح وتوحيد اللون': {color: '#8B6FB3', icon: 'sparkle'},
  'العناية بالشعر': {color: '#3D9188', icon: 'hair'},
  'العناية بالجسم والعلاجات الخاصة': {color: '#5B7B99', icon: 'shield'},
  'المكملات والرشاقة': {color: '#4FA75A', icon: 'capsule'},
};
const catVisual = c => CAT_VISUAL[c] || {color: '#1F5C8B', icon: 'capsule'};

const PROVINCES = [
  ['بغداد', 'Baghdad'], ['البصرة', 'Basra'], ['نينوى', 'Nineveh'], ['أربيل', 'Erbil'], ['السليمانية', 'Sulaymaniyah'],
  ['دهوك', 'Duhok'], ['حلبجة', 'Halabja'], ['كركوك', 'Kirkuk'], ['الأنبار', 'Anbar'], ['ديالى', 'Diyala'],
  ['صلاح الدين', 'Salah al-Din'], ['بابل', 'Babil'], ['كربلاء', 'Karbala'], ['النجف', 'Najaf'], ['واسط', 'Wasit'],
  ['القادسية', 'Al-Qadisiyah'], ['ذي قار', 'Dhi Qar'], ['ميسان', 'Maysan'], ['المثنى', 'Muthanna'],
];

const UI = {
  ar: {
    nav_products: 'المنتجات', nav_packages: 'البكجات', nav_contact: 'تواصل معنا', nav_home: 'الرئيسية',
    hdr_order: 'اطلب الآن',
    hero_h1_pre: 'دليلك الكامل للعناية بالبشرة ', hero_h1_hi: 'والمكملات',
    hero_p: 'منتجات أصلية من شركات عالمية موثوقة، مع شرح واضح لكل منتج: سبب الاستخدام، وطريقة الاستخدام، والسعر. أضف ما تحتاجه إلى السلة، وأرسل طلبك عبر واتساب، وادفع عند الاستلام.',
    hero_wa: 'تصفح البكجات', hero_browse: 'تصفح المنتجات',
    trust1_t: 'منتجات أصلية', trust1_s: 'من شركات عالمية موثوقة',
    trust2_t: 'توصيل لكل المحافظات', trust2_s: 'أينما كنت في العراق',
    trust3_t: 'الدفع عند الاستلام', trust3_s: 'ادفع عند وصول طلبك',
    trust4_t: 'استشارة صيدلانية', trust4_s: 'اسأل الصيدلاني قبل الطلب',
    products_h2: 'المنتجات', products_p: 'تصفّح حسب القسم أو الشركة، أو ابحث بالاسم بالعربية أو الإنجليزية أو برقم المنتج.',
    packages_h2: 'البكجات', packages_p: 'مجموعات عناية متكاملة مصممة حسب الاستخدام، بسعر أفضل من شراء كل منتج على حدة.',
    search_ph: 'ابحث عن منتج...', all_cats: 'كل الأقسام', all_brands: 'كل الشركات',
    why_label: 'سبب الاستخدام', how_label: 'طريقة الاستخدام', details_label: 'التفاصيل',
    order_btn: 'اطلب عبر واتساب', add_btn: 'أضف إلى السلة', added_btn: 'في السلة', price_unit: 'د.ع', off: n => `خصم ${n} د.ع`,
    includes_label: 'يحتوي على', photo_pending: 'الصورة قريباً', no_results: 'لا توجد نتائج مطابقة.',
    footer_about: 'تيمكو لمستلزمات العناية بالبشرة والمكملات: منتجات أصلية مختارة بعناية من شركات عالمية موثوقة، مع توصيل لكل المحافظات والدفع عند الاستلام.',
    footer_contact_h: 'تواصل معنا', footer_links_h: 'روابط',
    disclaimer: '* الطلب يتم عبر واتساب، والدفع عند الاستلام. المعلومات المذكورة إرشادية ولا تغني عن استشارة الصيدلاني أو الطبيب المختص.',
    cart_title: 'سلة الطلب', cart_fab: 'السلة', cart_empty: 'السلة فارغة. أضف المنتجات التي تحتاجها، ثم أرسل الطلب عبر واتساب.',
    cart_total: 'المجموع', cart_clear: 'إفراغ السلة', cart_send: 'أرسل الطلب عبر واتساب',
    f_name: 'الاسم', f_phone: 'رقم الهاتف', f_prov: 'المحافظة', f_prov_ph: 'اختر المحافظة', f_addr: 'العنوان أو ملاحظات',
    f_optional: '(اختياري)', cart_note: 'تُفتح محادثة واتساب وفيها طلبك جاهزاً. الدفع عند الاستلام.',
    toast_added: 'أُضيف إلى السلة', toast_view: 'عرض السلة', toast_copied: 'نُسخ الرابط',
    remove: 'حذف', each: 'للقطعة',
    wa_general: 'مرحباً، أريد الاستفسار عن منتجات تيمكو',
    wa_one: (name, id) => `مرحباً تيمكو، أريد طلب: ${name} (#${id})`,
    wa_head: 'مرحباً تيمكو، أريد طلب:', wa_total: 'المجموع', wa_name: 'الاسم', wa_phone: 'الهاتف',
    wa_prov: 'المحافظة', wa_addr: 'العنوان', wa_cod: 'الدفع عند الاستلام.',
    pdp_included_in: 'متوفر أيضاً ضمن', pdp_related: 'منتجات من القسم نفسه', pdp_more: 'قد يهمك أيضاً', pdp_pkg_items: 'منتجات البكج',
    nf_h1: 'الصفحة غير موجودة', nf_p: 'ربما تغيّر رابط المنتج. تصفّح كل المنتجات من الصفحة الرئيسية.', nf_btn: 'الصفحة الرئيسية',
    share: 'مشاركة', copy_link: 'نسخ الرابط', code: 'رقم المنتج',
  },
  en: {
    nav_products: 'Products', nav_packages: 'Packages', nav_contact: 'Contact', nav_home: 'Home',
    hdr_order: 'Order now',
    hero_h1_pre: 'Your complete guide to skincare ', hero_h1_hi: '& supplements',
    hero_p: 'Original products from trusted international brands, with a clear explanation for every item: why it is used, how to use it, and the price. Add what you need to the cart, send your order on WhatsApp, and pay on delivery.',
    hero_wa: 'Browse packages', hero_browse: 'Browse products',
    trust1_t: 'Original products', trust1_s: 'From trusted international brands',
    trust2_t: 'Delivery to every province', trust2_s: 'Wherever you are in Iraq',
    trust3_t: 'Cash on delivery', trust3_s: 'Pay when your order arrives',
    trust4_t: 'Pharmacist advice', trust4_s: 'Ask a pharmacist before you order',
    products_h2: 'Products', products_p: 'Browse by category or brand, or search by name or product number.',
    packages_h2: 'Packages', packages_p: 'Complete care routines bundled by need, priced better than buying each product separately.',
    search_ph: 'Search for a product...', all_cats: 'All categories', all_brands: 'All brands',
    why_label: "Why it's used", how_label: 'How to use', details_label: 'Details',
    order_btn: 'Order on WhatsApp', add_btn: 'Add to cart', added_btn: 'In cart', price_unit: 'IQD', off: n => `${n} IQD off`,
    includes_label: 'Includes', photo_pending: 'Photo coming soon', no_results: 'No matching results.',
    footer_about: 'Timco skincare & supplements: original products carefully curated from trusted international brands, with delivery to every province and cash on delivery.',
    footer_contact_h: 'Contact', footer_links_h: 'Links',
    disclaimer: '* Orders are placed on WhatsApp and paid on delivery. Information shown is for guidance only and does not replace advice from a pharmacist or physician.',
    cart_title: 'Your order', cart_fab: 'Cart', cart_empty: 'Your cart is empty. Add the products you need, then send your order on WhatsApp.',
    cart_total: 'Total', cart_clear: 'Empty cart', cart_send: 'Send order on WhatsApp',
    f_name: 'Name', f_phone: 'Phone', f_prov: 'Province', f_prov_ph: 'Choose a province', f_addr: 'Address or notes',
    f_optional: '(optional)', cart_note: 'A WhatsApp chat opens with your order ready. Cash on delivery.',
    toast_added: 'Added to cart', toast_view: 'View cart', toast_copied: 'Link copied',
    remove: 'Remove', each: 'each',
    wa_general: "Hello, I'd like to ask about timco products",
    wa_one: (name, id) => `Hello timco, I'd like to order: ${name} (#${id})`,
    wa_head: "Hello timco, I'd like to order:", wa_total: 'Total', wa_name: 'Name', wa_phone: 'Phone',
    wa_prov: 'Province', wa_addr: 'Address', wa_cod: 'Cash on delivery.',
    pdp_included_in: 'Also available in', pdp_related: 'More from this category', pdp_more: 'You may also like', pdp_pkg_items: 'Products in this package',
    nf_h1: 'Page not found', nf_p: 'The product link may have changed. Browse all products from the home page.', nf_btn: 'Home page',
    share: 'Share', copy_link: 'Copy link', code: 'Product no.',
  },
};

/* ---------- helpers ---------- */
// localStorage can throw (private mode, blocked cookies): fall back to memory
const memory = window.__timcoStore = window.__timcoStore || {};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return k in memory ? memory[k] : null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { memory[k] = v; } },
  json(k) { try { return JSON.parse(store.get(k) || '{}') || {}; } catch (e) { return {}; } },
};
let LANG = store.get(LANG_KEY) === 'en' ? 'en' : 'ar';
const t = () => UI[LANG];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const waLink = msg => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const ITEMS = {};
DATA.products.forEach(p => { ITEMS[p.id] = Object.assign({kind: 'product'}, p); });
DATA.packages.forEach(p => { ITEMS[p.id] = Object.assign({kind: 'package', name: p.name_en}, p); });
window.TIMCO_READY = true;                        // tells the page not to load the scripts again
const nameOf = it => it.kind === 'package' ? (LANG === 'ar' ? it.name_ar : it.name_en) : it.name;
const imgSrc = (it, w) => `/img/p/${it.id}-${w}.webp?v=${it.iv}`;
const srcSet = it => it.img_w > 400 ? `${imgSrc(it, 400)} 400w, ${imgSrc(it, 800)} ${Math.min(it.img_w, 800)}w` : `${imgSrc(it, 400)} 400w`;
const code = id => `<bdi dir="ltr">#${id}</bdi>`;

/* ---------- cart ---------- */
function loadCart() {
  const c = store.json(CART_KEY);
  Object.keys(c).forEach(k => { if (!ITEMS[k] || !(c[k] > 0)) delete c[k]; });
  return c;
}
let CART = loadCart();
function saveCart() { store.set(CART_KEY, JSON.stringify(CART)); updateCartUI(); }
// Another tab, or the page the visitor came back to, may hold an older cart: always start from the stored one
function addToCart(id) {
  CART = loadCart();
  if (CART[id] > 0) { updateCartUI(); openCart(); return; }
  CART[id] = 1;
  saveCart();
  toast(t().toast_added, t().toast_view, openCart);
}
function setQty(id, q) { CART = loadCart(); if (q <= 0) delete CART[id]; else CART[id] = Math.min(q, 99); saveCart(); renderCart(); }
function clearCart() { CART = {}; saveCart(); renderCart(); }
function syncCart() { CART = loadCart(); updateCartUI(); if (document.body.classList.contains('cart-open')) renderCart(); }
const cartCount = () => Object.values(CART).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.keys(CART).reduce((s, id) => s + ITEMS[id].price * CART[id], 0);

function buildCartUI() {
  document.body.insertAdjacentHTML('beforeend', `
    <button class="cart-fab" type="button" id="cartFab" hidden>${ICON.cart}<span data-k="cart_fab"></span><span class="cart-count" id="fabCount">0</span></button>
    <div class="cart-overlay" id="cartOverlay"></div>
    <aside class="cart-drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle" inert>
      <div class="cd-head"><h3 id="cartTitle" data-k="cart_title"></h3><button class="cd-close" type="button" id="cartClose" aria-label="close">×</button></div>
      <div class="cd-body" id="cartBody"></div>
      <div class="cd-foot" id="cartFoot"></div>
    </aside>
    <div class="toast" id="toast" role="status"><span></span><button type="button"></button></div>`);
  $('#cartFab').onclick = openCart;
  $('#cartOverlay').onclick = closeCart;
  $('#cartClose').onclick = closeCart;
  document.querySelectorAll('[data-open-cart]').forEach(b => { b.onclick = openCart; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
}
let opener;
function openCart() {
  opener = document.activeElement;
  $('#toast').classList.remove('show');
  CART = loadCart(); renderCart();
  document.body.classList.add('cart-open'); $('#cartDrawer').inert = false; $('#cartClose').focus();
}
function closeCart() {
  if (!document.body.classList.contains('cart-open')) return;
  document.body.classList.remove('cart-open'); $('#cartDrawer').inert = true;
  if (opener && opener.focus) opener.focus();
}

function addLabel(b) {
  const on = CART[b.dataset.add] > 0;
  b.classList.toggle('added', on);
  b.innerHTML = (on ? ICON.check : ICON.plus) + `<span>${on ? t().added_btn : t().add_btn}</span>`;
}
function updateCartUI() {
  const n = cartCount();
  document.querySelectorAll('[data-add]').forEach(addLabel);
  document.querySelectorAll('.cart-count').forEach(el => { el.textContent = n; });
  const hc = $('#hdrCount'); if (hc) hc.hidden = n === 0;
  $('#cartFab').hidden = n === 0 || PAGE !== 'home';
  document.body.classList.toggle('has-fab', !$('#cartFab').hidden);
}

const FORM_KEY = 'timco_order_form';
function renderCart() {
  const T = t();
  const body = $('#cartBody'), foot = $('#cartFoot');
  const ids = Object.keys(CART);
  if (!ids.length) {
    body.innerHTML = `<div class="cd-empty">${T.cart_empty}</div>`;
    foot.innerHTML = '';
    return;
  }
  const saved = store.json(FORM_KEY);
  body.innerHTML = ids.map(id => {
    const it = ITEMS[id];
    const pic = it.image ? `<img src="${imgSrc(it, 400)}" alt="" loading="lazy">` : '<div class="cd-ph"></div>';
    return `<div class="cd-item">
      <a href="/p/${id}">${pic}</a>
      <div class="cd-info"><b>${esc(nameOf(it))}</b><small>${fmt(it.price)} ${T.price_unit} ${T.each} · ${code(id)}</small></div>
      <div class="qty"><button type="button" data-q="${id}" data-d="1" aria-label="+">+</button><span>${CART[id]}</span><button type="button" data-q="${id}" data-d="-1" aria-label="${CART[id] > 1 ? '-' : T.remove}">−</button></div>
    </div>`;
  }).join('') + `
    <button type="button" class="cd-clear" id="cartClear">${T.cart_clear}</button>
    <div class="cd-form">
      <label><span>${T.f_name} <small>${T.f_optional}</small></span><input id="fName" autocomplete="name" value="${esc(saved.name || '')}"></label>
      <label><span>${T.f_phone} <small>${T.f_optional}</small></span><input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(saved.phone || '')}"></label>
      <label><span>${T.f_prov} <small>${T.f_optional}</small></span><select id="fProv"><option value="">${T.f_prov_ph}</option>${
        PROVINCES.map(p => `<option value="${p[0]}"${saved.prov === p[0] ? ' selected' : ''}>${LANG === 'ar' ? p[0] : p[1]}</option>`).join('')}</select></label>
      <label><span>${T.f_addr} <small>${T.f_optional}</small></span><textarea id="fAddr">${esc(saved.addr || '')}</textarea></label>
      <p class="cd-note">${T.cart_note}</p>
    </div>`;
  foot.innerHTML = `
    <div class="cd-total"><span>${T.cart_total}</span><span class="price">${fmt(cartTotal())}<small>${T.price_unit}</small></span></div>
    <a class="cd-send" id="cartSend" target="_blank" rel="noopener">${ICON.wa}<span>${T.cart_send}</span></a>`;
  body.querySelectorAll('[data-q]').forEach(b => {
    b.onclick = () => setQty(b.dataset.q, (CART[b.dataset.q] || 0) + Number(b.dataset.d));
  });
  $('#cartClear').onclick = clearCart;
  const send = $('#cartSend');
  const refresh = () => {
    const f = {name: $('#fName').value.trim(), phone: $('#fPhone').value.trim(), prov: $('#fProv').value, addr: $('#fAddr').value.trim()};
    store.set(FORM_KEY, JSON.stringify(f));
    send.href = waLink(orderMessage(f));
  };
  body.querySelectorAll('input,select,textarea').forEach(el => { el.oninput = refresh; el.onchange = refresh; });
  refresh();
}

function orderMessage(f) {
  const T = t();
  const lines = [T.wa_head];
  Object.keys(CART).forEach((id, i) => {
    const it = ITEMS[id], q = CART[id];
    lines.push(`${i + 1}- ${nameOf(it)} (#${id}) × ${q} = ${fmt(it.price * q)} ${T.price_unit}`);
  });
  lines.push('', `${T.wa_total}: ${fmt(cartTotal())} ${T.price_unit}`);
  if (f.name) lines.push(`${T.wa_name}: ${f.name}`);
  if (f.phone) lines.push(`${T.wa_phone}: ${f.phone}`);
  if (f.prov) lines.push(`${T.wa_prov}: ${LANG === 'ar' ? f.prov : (PROVINCES.find(p => p[0] === f.prov) || [, f.prov])[1]}`);
  if (f.addr) lines.push(`${T.wa_addr}: ${f.addr}`);
  lines.push(T.wa_cod);
  return lines.join('\n');
}

let toastTimer;
function toast(msg, action, fn) {
  const el = $('#toast');
  el.querySelector('span').textContent = msg;
  const b = el.querySelector('button');
  b.textContent = action || ''; b.hidden = !action; b.onclick = () => { el.classList.remove('show'); fn && fn(); };
  el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------- cards ---------- */
const wasHTML = it => it.price_before ? `<del>${fmt(it.price_before)}</del>` : '';
const offHTML = it => it.price_before ? `<span class="off">${t().off(fmt(it.price_before - it.price))}</span>` : '';
function cardHTML(it) {
  const T = t(), vis = catVisual(it.category_ar), name = nameOf(it);
  const cat = LANG === 'ar' ? it.category_ar : it.category_en;
  const mkt = LANG === 'ar' ? it.mkt_ar : it.mkt_en;
  const visual = it.image
    ? `<a class="card-link card-visual has-photo" href="/p/${it.id}"><img src="${imgSrc(it, 400)}" srcset="${srcSet(it)}" sizes="(max-width:560px) 92vw, 280px" alt="${esc(name)}" loading="lazy" decoding="async" width="400" height="400"></a>`
    : `<a class="card-link card-visual" href="/p/${it.id}">${ICON[vis.icon]}<span class="ph-note">${T.photo_pending}</span></a>`;
  let extra;
  if (it.kind === 'package') {
    const names = it.product_ids.map(pid => ITEMS[pid] ? ITEMS[pid].name : pid).join(LANG === 'ar' ? '، ' : ', ');
    const how = (LANG === 'ar' ? it.how_ar : it.how_en).replace(/\n/g, '<br>');
    extra = `<div class="pkg-includes"><b>${T.includes_label}:</b> ${esc(names)}</div>
      <details><summary>${T.how_label}</summary><div class="detail-block">${how}</div></details>`;
  } else {
    extra = `<details><summary>${T.details_label}</summary>
      <div class="detail-block"><b>${T.why_label}</b>${LANG === 'ar' ? it.why_ar : it.why_en}</div>
      <div class="detail-block"><b>${T.how_label}</b>${LANG === 'ar' ? it.how_ar : it.how_en}</div></details>`;
  }
  return `<div class="card" style="--cat-color:${vis.color}">
    ${visual}
    <div class="card-body">
      <div class="card-top"><span class="badge">${esc(cat)}</span>
        <div class="company-group"><span class="company">${esc(it.company)}</span><span class="prod-id">${code(it.id)}</span></div></div>
      <h3><a href="/p/${it.id}">${esc(name)}</a></h3>
      <p class="tagline">${esc(mkt)}</p>
      ${extra}
      <div class="price-row"><div class="price">${fmt(it.price)}<small>${T.price_unit}</small>${wasHTML(it)}</div>${offHTML(it)}</div>
      <div class="card-actions">
        <button class="add-btn" type="button" data-add="${it.id}"></button>
        <a class="wa-icon-btn" target="_blank" rel="noopener" aria-label="${T.order_btn}" title="${T.order_btn}" href="${waLink(T.wa_one(name, it.id))}">${ICON.wa}</a>
      </div>
    </div></div>`;
}
function bindAdd(root) {
  root.querySelectorAll('[data-add]').forEach(b => { addLabel(b); b.onclick = () => addToCart(Number(b.dataset.add)); });
}
function renderGrid(el, items) {
  el.innerHTML = items.length ? items.map(cardHTML).join('') : `<div class="empty-state">${t().no_results}</div>`;
  bindAdd(el);
}

/* ---------- home page ---------- */
const norm = s => String(s || '').toLowerCase()
  .replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[\u064B-\u0652\u0640]/g, '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function populateFilters() {
  const T = t();
  const label = {};
  [...DATA.products, ...DATA.packages].forEach(p => { label[p.category_en] = LANG === 'ar' ? p.category_ar : p.category_en; });
  const fill = (sel, values, all) => {
    const cur = sel.value;
    sel.innerHTML = `<option value="">${all}</option>` + values.map(v => `<option value="${esc(v)}">${esc(label[v] || v)}</option>`).join('');
    sel.value = cur;
  };
  const uniq = (arr, k) => [...new Set(arr.map(p => p[k]))].sort();
  fill($('#prodCat'), uniq(DATA.products, 'category_en'), T.all_cats);
  fill($('#prodBrand'), uniq(DATA.products, 'company'), T.all_brands);
  fill($('#pkgCat'), uniq(DATA.packages, 'category_en'), T.all_cats);
  fill($('#pkgBrand'), uniq(DATA.packages, 'company'), T.all_brands);
}
function renderProducts() {
  const q = norm($('#prodSearch').value.trim()), cat = $('#prodCat').value, brand = $('#prodBrand').value;
  const items = DATA.products.filter(p => (!cat || p.category_en === cat) && (!brand || p.company === brand) &&
    (!q || norm([p.name, p.name_ar_search, p.id, p.company, p.category_ar, p.category_en].join(' ')).includes(q)))
    .map(p => ITEMS[p.id]);
  renderGrid($('#productsGrid'), items);
}
function renderPackages() {
  const cat = $('#pkgCat').value, brand = $('#pkgBrand').value;
  renderGrid($('#packagesGrid'), DATA.packages.filter(p => (!cat || p.category_en === cat) && (!brand || p.company === brand)).map(p => ITEMS[p.id]));
}
function initHome() {
  $('#prodSearch').oninput = renderProducts;
  ['#prodCat', '#prodBrand'].forEach(s => { $(s).onchange = renderProducts; });
  ['#pkgCat', '#pkgBrand'].forEach(s => { $(s).onchange = renderPackages; });
  // carousel
  const track = $('#carouselTrack');
  if (track) {
    const n = track.children.length; let i = 0, timer;
    const go = k => {
      i = (k + n) % n; track.style.transform = `translateX(-${i * 100}%)`;
      document.querySelectorAll('#carouselDots button').forEach((b, j) => b.classList.toggle('active', j === i));
      clearInterval(timer); timer = setInterval(() => go(i + 1), 5000);
    };
    document.querySelectorAll('#carouselDots button').forEach((b, j) => { b.onclick = () => go(j); });
    $('#carPrev').onclick = () => go(i - 1); $('#carNext').onclick = () => go(i + 1);
    go(0);
  }
}

/* ---------- product page ---------- */
function renderProductPage() {
  const T = t(), it = ITEMS[ITEM_ID];
  if (!it) return;
  const name = nameOf(it);
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  set('#pdName', esc(name));
  set('#pdCat', esc(LANG === 'ar' ? it.category_ar : it.category_en));
  set('#pdMkt', esc(LANG === 'ar' ? it.mkt_ar : it.mkt_en));
  if (it.kind === 'product') {
    set('#pdWhy', LANG === 'ar' ? it.why_ar : it.why_en);
    set('#pdHow', LANG === 'ar' ? it.how_ar : it.how_en);
  } else {
    set('#pdHow', `<p>${(LANG === 'ar' ? it.how_ar : it.how_en).replace(/\n/g, '<br>')}</p>`);
  }
  set('#crumbName', esc(name));
  set('#pdOff', wasHTML(it) + offHTML(it));
  const order = $('#pdOrder'); if (order) order.href = waLink(T.wa_one(name, it.id));
  const add = $('#pdAdd'); if (add) bindAdd(add.parentNode);
  // related: items of a package, packages containing the product, same category
  const rel = $('#related');
  if (rel) {
    let list, title;
    if (it.kind === 'package') {
      list = it.product_ids.map(id => ITEMS[id]).filter(Boolean); title = T.pdp_pkg_items;
    } else {
      const pk = DATA.packages.filter(k => k.product_ids.includes(it.id)).map(k => ITEMS[k.id]);
      const same = DATA.products.filter(p => p.category_en === it.category_en && p.id !== it.id)
        .sort((a, b) => (b.company === it.company) - (a.company === it.company)).slice(0, 8).map(p => ITEMS[p.id]);
      list = [...pk, ...same]; title = pk.length ? T.pdp_more : T.pdp_related;
    }
    set('#relatedTitle', esc(title));
    renderGrid(rel, list);
  }
  const share = $('#pdShare');
  if (share) {
    share.onclick = async () => {
      const url = location.origin + location.pathname;
      if (navigator.share) { try { await navigator.share({title: name, url}); } catch (e) { /* cancelled */ } }
      else { try { await navigator.clipboard.writeText(url); toast(T.toast_copied); } catch (e) { prompt('', url); } }
    };
  }
}

/* ---------- language ---------- */
function applyLang() {
  const T = t();
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-k]').forEach(el => { if (T[el.dataset.k] !== undefined) el.textContent = T[el.dataset.k]; });
  document.querySelectorAll('[data-k-ph]').forEach(el => { if (T[el.dataset.kPh] !== undefined) el.placeholder = T[el.dataset.kPh]; });
  const h1 = $('[data-k="hero_h1"]'); if (h1) h1.innerHTML = esc(T.hero_h1_pre) + '<span>' + esc(T.hero_h1_hi) + '</span>';
  const lt = $('#langToggle'); if (lt) lt.textContent = LANG === 'ar' ? 'EN' : 'AR';
  const hw = $('#headerWaBtn'); if (hw) hw.href = waLink(T.wa_general);
  if (PAGE === 'home') { populateFilters(); renderProducts(); renderPackages(); }
  if (PAGE === 'product') renderProductPage();
  if (document.body.classList.contains('cart-open')) renderCart();
}
function toggleLang() { LANG = LANG === 'ar' ? 'en' : 'ar'; store.set(LANG_KEY, LANG); applyLang(); }

/* ---------- start ---------- */
buildCartUI();
const lt = $('#langToggle'); if (lt) lt.onclick = toggleLang;
if (PAGE === 'home') initHome();
applyLang();
updateCartUI();
const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
document.documentElement.classList.remove('nojs');
if (location.hash === '#cart') openCart();
window.addEventListener('pageshow', e => { if (e.persisted) syncCart(); });
window.addEventListener('storage', e => { if (e.key === CART_KEY) syncCart(); });

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js?v=' + (document.body.dataset.v || '')).catch(() => {}));
}
})();
