(function () {
  'use strict';
  var D = window.BELLA, S = D.store;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var lang = root.lang === 'en' ? 'en' : 'ar';
  var IMG = 'assets/img/';

  /* ---------- text ---------- */
  var T = {
    ar: { skip: 'تخطي', heroTitle: 'أهلاً بيك في بيلا', heroLead: 'ديزرت وقهوة على كورنيش النيل في أسيوط. اطلب من هنا، والطلب يوصل لبيلا على واتساب.',
      search: 'دوّر في المنيو', open: 'مفتوح 24 ساعة', delivery: 'توصيل واستلام', newBadge: 'جديد', season: 'الموسم', from: 'من', egp: 'ج', 
      items: 'صنف', home: 'الرئيسية', menu: 'المنيو', cart: 'السلة', contact: 'تواصل', add: 'أضف', addToCart: 'أضف للسلة', choose: 'اختار', sauce: 'الصوص',
      extras: 'إضافات', note: 'ملاحظة على الصنف', notePh: 'مثلاً: من غير مكسرات', qty: 'الكمية', added: 'اتضاف للسلة', emptyCart: 'السلة فاضية لسه',
      browse: 'شوف المنيو', subtotal: 'المجموع', deliveryFee: 'التوصيل', feeNote: 'بتتأكد على واتساب', total: 'الإجمالي', checkout: 'كمّل الطلب',
      yourOrder: 'طلبك', checkoutTitle: 'بيانات الطلب', deliver: 'توصيل', pickup: 'استلام من الفرع', name: 'الاسم', phone: 'رقم الموبايل', address: 'العنوان بالتفصيل',
      addressPh: 'الشارع، أقرب علامة، الدور', orderNote: 'ملاحظات للطلب', pay: 'طريقة الدفع', cod: 'كاش عند الاستلام', instapay: 'إنستاباي', vf: 'فودافون كاش',
      results: 'نتايج البحث', maybe: 'مالقيناش "%s" بالظبط، يمكن تقصد:', noMatch: 'مالقيناش "%s". دي أصناف ممكن تعجبك:', exSauce: 'نوع الصوص الإضافي', needExSauce: 'اختار نوع الصوص الإضافي', sent: 'الطلب اتبعت', backCart: 'ارجع للسلة', keepNote: 'السلة محفوظة لحد ما تدوس «الطلب اتبعت».', needName: 'اكتب الاسم', needPhone: 'اكتب رقم موبايل من 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015', waHello: 'السلام عليكم، ممكن أطلب من بيلا؟',
      payHint: 'بعد ما تبعت الطلب، بيلا هتبعتلك بيانات التحويل على واتساب، وانت تبعت صورة التحويل.', payTo: 'حوّل على', send: 'ابعت الطلب على واتساب',
      need: 'محتاجين الاسم ورقم الموبايل', needAddr: 'محتاجين العنوان للتوصيل', thanks: 'طلبك اتجهز', thanksP: 'لو واتساب ما فتحش، دوس على الزرار تاني أو كلّم بيلا.',
      orderNo: 'رقم الطلب', waAgain: 'افتح واتساب تاني', callNow: 'اتصل ببيلا', copy: 'انسخ الطلب', copied: 'اتنسخ', backMenu: 'رجوع للمنيو', orderWa: 'اطلب على واتساب',
      askWa: 'اسأل على واتساب', branch: 'بيلا · كورنيش النيل', map: 'افتح الخريطة', noResults: 'مفيش نتيجة، جرّب كلمة تانية', remove: 'شيل', close: 'اقفل',
      footer: 'نسخة تجريبية من متجر بيلا. الأسعار من منيو بيلا الحالي، وبتتأكد مع بيلا عند الطلب.', theme: 'الوضع', priceNote: 'الأسعار من منيو بيلا الحالي',
      pickHint: 'هتستلم من بيلا، كورنيش النيل أمام قصر ألكسان' },
    en: { skip: 'Skip', heroTitle: 'Welcome to Bella', heroLead: 'Desserts and coffee on the Nile Corniche in Assiut. Order here and your order reaches Bella on WhatsApp.',
      search: 'Search the menu', open: 'Open 24 hours', delivery: 'Delivery & pickup', newBadge: 'New', season: 'Seasonal', from: 'from', egp: 'EGP', 
      items: 'items', home: 'Home', menu: 'Menu', cart: 'Cart', contact: 'Contact', add: 'Add', addToCart: 'Add to cart', choose: 'Choose', sauce: 'Sauce',
      extras: 'Extras', note: 'Note for this item', notePh: 'e.g. no nuts', qty: 'Quantity', added: 'Added to cart', emptyCart: 'Your cart is empty',
      browse: 'Browse the menu', subtotal: 'Subtotal', deliveryFee: 'Delivery', feeNote: 'confirmed on WhatsApp', total: 'Total', checkout: 'Checkout',
      yourOrder: 'Your order', checkoutTitle: 'Order details', deliver: 'Delivery', pickup: 'Pickup', name: 'Name', phone: 'Mobile number', address: 'Full address',
      addressPh: 'Street, landmark, floor', orderNote: 'Order notes', pay: 'Payment', cod: 'Cash on delivery', instapay: 'InstaPay', vf: 'Vodafone Cash',
      results: 'Search results', maybe: 'We couldn’t find "%s" exactly. Did you mean:', noMatch: 'No match for "%s". You might like these:', exSauce: 'Extra sauce type', needExSauce: 'Choose the extra sauce type', sent: 'Order sent', backCart: 'Back to cart', keepNote: 'Your cart stays saved until you tap “Order sent”.', needName: 'Please add your name', needPhone: 'Enter an 11-digit mobile number starting with 010, 011, 012 or 015', waHello: 'Hi Bella, can I place an order?',
      payHint: 'After you send the order, Bella will send you the transfer details on WhatsApp, and you send back a screenshot of the transfer.', payTo: 'Transfer to', send: 'Send order on WhatsApp',
      need: 'Please add your name and mobile number', needAddr: 'Please add your address for delivery', thanks: 'Your order is ready', thanksP: "If WhatsApp didn't open, tap the button again or call Bella.",
      orderNo: 'Order no.', waAgain: 'Open WhatsApp again', callNow: 'Call Bella', copy: 'Copy order', copied: 'Copied', backMenu: 'Back to menu', orderWa: 'Order on WhatsApp',
      askWa: 'Ask on WhatsApp', branch: 'Bella · Nile Corniche', map: 'Open map', noResults: 'No results, try another word', remove: 'Remove', close: 'Close',
      footer: "Bella store demo. Prices are from Bella's current menu and are confirmed with Bella when you order.", theme: 'Theme', priceNote: "Prices from Bella's current menu",
      pickHint: 'Pick up from Bella, Nile Corniche, facing Alexan Palace' }
  };
  var t = function (k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; };
  var L = function (o) { return o ? (o[lang] || o.ar || '') : ''; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var money = function (n) { return lang === 'en' ? n + ' EGP' : n + ' ج'; };

  /* ---------- icons ---------- */
  var I = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 6a2 2 0 0 1 2-2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9.5 9.5c0 3 2 5 5 5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".8" fill="currentColor"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.5 2.5 2.3 4 5 4"/></svg>'
  };
  var mono = function () { return '<span class="mono" aria-hidden="true"><svg viewBox="12 23 788 877"><use href="#logo"/></svg></span>'; };

  /* ---------- data helpers ---------- */
  // Items with no price stay in data.js but are hidden; add price or options and they show up.
  D.categories.forEach(function (c) { c.items = c.items.filter(function (p) { return p.price != null || p.options; }); });
  // "New" needs at least 3 items to be its own section; until then they lead the desserts.
  D.categories = D.categories.filter(function (c) {
    if (c.id !== 'new' || c.items.length > 2) return c.items.length > 0;
    var d = D.categories.filter(function (x) { return x.id === 'desserts'; })[0]; d.items = c.items.concat(d.items); return false;
  });
  var ALL = []; D.categories.forEach(function (c) { c.items.forEach(function (p) { p.cat = c.id; ALL.push(p); }); });
  var byId = {}; ALL.forEach(function (p) { byId[p.id] = p; });
  var catById = {}; D.categories.forEach(function (c) { catById[c.id] = c; });
  var SYNONYMS = [['فستق','بستاشيو','pistachio'],['مانجو','مانجا','mango'],
    ['شوكولاته','شوكليت','شيكولاته','شوكلاته','chocolate'],
    ['كيك','كيكه','تورته','جاتوه','cake'],['قهوه','كوفي','coffee'],
    ['ايس كريم','جيلاتي','بوظه'],['سخن','سخنه','هوت'],
    ['ساقع','ساقعه','مثلج','ايس'],['فراوله','ستروبري']];
  var search = SmartSearch(ALL.map(function (p) {
    var c = catById[p.cat];
    return { item: p, title: [p.name.ar, p.name.en],
      more: [p.desc.ar, p.desc.en, c.name.ar, c.name.en].concat((p.options || []).reduce(function (a, o) { return a.concat([o.ar, o.en]); }, [])) };
  }), SYNONYMS);
  var minPrice = function (p) { return p.options ? Math.min.apply(null, p.options.map(function (o) { return o.price; })) : p.price; };
  var priceHtml = function (p) {
    if (p.options) {
      var ps = p.options.map(function (o) { return o.price; }); var mn = Math.min.apply(null, ps), mx = Math.max.apply(null, ps);
      return '<span class="price">' + (mn === mx ? '' : '<small>' + t('from') + ' </small>') + money(mn) + '</span>';
    }
    return '<span class="price">' + money(p.price) + '</span>';
  };
  var isDrink = function (p) { return ['hot-coffee', 'iced-coffee', 'shakes', 'cold', 'winter'].indexOf(p.cat) > -1 && /هوت|قهوة|لاتيه|موكا|فرابيه|ماتشا|ميلك|موهيتو|أيس|سموزي|ريد|كابتشينو|إسبريسو|كورتادو|أمريكانو|نسكافيه|سيدر|فلات/.test(p.name.ar); };
  var NO_CREAM = /^(turkish|espresso|iced-espresso|orange-cider|apple-cider|mj-|it-|rb-)/;
  var BOBA_OK = function (p) { return p.cat === 'iced-coffee' || /^sm-/.test(p.id); };
  var extrasFor = function (p) {
    if (['desserts', 'waffle', 'winter', 'icecream', 'new'].indexOf(p.cat) > -1 && !isDrink(p)) return D.extras.filter(function (e) { return ['آيس كريم', 'كريمة', 'مكسرات', 'أي صوص', 'فستق'].indexOf(e.ar) > -1; });
    if (isDrink(p)) return D.extras.filter(function (e) {
      if (e.ar === 'بوبا') return BOBA_OK(p);
      if (e.ar === 'كريمة') return !NO_CREAM.test(p.id);
      return false;
    });
    return [];
  };
  var EX_SAUCE = D.extras.map(function (e) { return e.ar; }).indexOf('أي صوص');

  /* ---------- cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('bella-cart') || '[]').filter(function (l) { return byId[l.id]; }); } catch (e) { cart = []; }
  var saveCart = function () { try { localStorage.setItem('bella-cart', JSON.stringify(cart)); } catch (e) {} updateCounts(); };
  var lineUnit = function (l) { var p = byId[l.id]; var base = p.options ? p.options[l.opt || 0].price : p.price; return base + (l.extras || []).reduce(function (s, i) { return s + D.extras[i].price; }, 0); };
  var cartCount = function () { return cart.reduce(function (s, l) { return s + l.qty; }, 0); };
  var cartTotal = function () { return cart.reduce(function (s, l) { return s + lineUnit(l) * l.qty; }, 0); };
  var lineDesc = function (l) {
    var p = byId[l.id], bits = [];
    if (p.options) bits.push(L(p.options[l.opt || 0]));
    if (l.sauce != null) bits.push(L(D.sauces[l.sauce]));
    (l.extras || []).forEach(function (i) { bits.push('+ ' + L(D.extras[i]) + (i === EX_SAUCE && l.exSauce != null ? ': ' + L(D.sauces[l.exSauce]) : '')); });
    if (l.note) bits.push('«' + l.note + '»');
    return bits.join(' · ');
  };
  var addLine = function (l) {
    var key = JSON.stringify([l.id, l.opt || 0, l.sauce, (l.extras || []).slice().sort(), l.exSauce, l.note || '']);
    var ex = cart.filter(function (c) { return JSON.stringify([c.id, c.opt || 0, c.sauce, (c.extras || []).slice().sort(), c.exSauce, c.note || '']) === key; })[0];
    if (ex) ex.qty += l.qty; else cart.push(l);
    saveCart(); toast(t('added')); bump();
  };
  var bump = function () { $$('.count').forEach(function (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }); };
  var updateCounts = function () {
    var n = cartCount();
    $$('[data-count]').forEach(function (el) { el.innerHTML = n ? '<span class="count">' + n + '</span>' : ''; });
  };

  /* ---------- render ---------- */
  var waLink = function (text) { return 'https://wa.me/' + S.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); };
  var telLink = 'tel:' + S.call;
  var featured = function (p, small) {
    return '<div class="feature glass"><img src="' + IMG + p.img + '" alt="" loading="lazy"><div class="t"><small>' + t('newBadge') + '</small><b>' + esc(L(p.name)) + '</b>' +
      '<span class="pr">' + money(minPrice(p)) + '</span>' + '</div>' +
      '<button class="add" data-open="' + p.id + '" aria-label="' + esc(t('addToCart') + ': ' + L(p.name)) + '">' + I.plus + '</button></div>';
  };
  function renderStatic() {
    document.title = lang === 'en' ? 'Bella Assiut | Desserts & coffee' : 'Bella · بيلا أسيوط | ديزرت وقهوة';
    $$('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    $('#q').placeholder = t('search'); $('#qIcon').innerHTML = I.search;
    $('#langBtn').textContent = lang === 'en' ? 'ع' : 'EN';
    $('#langBtn').setAttribute('aria-label', lang === 'en' ? 'العربية' : 'English');
    $('#themeBtn').innerHTML = root.dataset.theme === 'dark' ? I.sun : I.moon; $('#themeBtn').setAttribute('aria-label', t('theme'));
    $('#cartTop').innerHTML = I.bag + '<span data-count></span>'; $('#cartTop').setAttribute('aria-label', t('cart'));
    $('#heroGrid').innerHTML =
      '<div class="hero-card rv"><img src="' + IMG + 'hero-pink.webp" alt="' + esc(lang === 'en' ? 'Bella drinks, croissant, waffle and tiramisu' : 'مشروبات وحلويات بيلا') + '" fetchpriority="high">' +
      '<div class="hero-pills"><span class="pill glass"><span class="dot"></span>' + t('open') + '</span><span class="pill glass">' + t('delivery') + '</span></div>' + featured(byId['london-cake']) + '</div>' +
      '<div class="hero-side"><div class="side-card rv"><img src="' + IMG + 'volcano.webp" alt="" loading="lazy">' + featured(byId['volcano']).replace(t('newBadge'), L({ ar: 'حبيبة الملايين', en: 'Fan favourite' })) + '</div>' +
      '<div class="side-card rv"><img src="' + IMG + 'hot-chocolate-7.webp" alt="" loading="lazy">' + featured(byId['hc-bella']).replace(t('newBadge'), L({ ar: 'الشتا', en: 'Winter' })) + '</div></div>';
    $('#chips').innerHTML = D.categories.map(function (c, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-go="' + c.id + '">' + esc(L(c.name)) + '</button>'; }).join('');
    $('#chips').setAttribute('aria-label', t('menu'));
    $('#tabs').innerHTML = [['home', I.home], ['menu', I.menu], ['cart', I.bag + '<span data-count></span>'], ['contact', I.phone]].map(function (x, i) {
      return '<button class="tab' + (i === 0 ? ' on' : '') + '" data-tab="' + x[0] + '">' + x[1] + '<span>' + t(x[0]) + '</span></button>'; }).join('');
    $('#contact').innerHTML =
      '<div class="c-photo rv"><img src="' + IMG + 'storefront.webp" alt="' + esc(lang === 'en' ? 'Bella storefront on the Corniche' : 'واجهة بيلا على الكورنيش') + '" loading="lazy"></div>' +
      '<div class="c-card rv"><h2>' + t('branch') + '</h2><p>' + esc(L(S.address)) + '<br>' + esc(L(S.hours)) + ' · ' + t('delivery') + '</p>' +
      '<div class="btns"><a class="btn btn-wa" href="' + waLink(t('waHello')) + '" target="_blank" rel="noopener">' + I.wa + t('orderWa') + '</a>' +
      '<a class="btn btn-call" href="' + telLink + '">' + I.phone + t('callNow') + '</a></div>' +
      '<div class="btns" style="margin-top:10px"><a class="btn btn-ghost" href="' + S.maps + '" target="_blank" rel="noopener">' + I.pin + t('map') + '</a><button class="btn btn-ghost" data-install-row hidden>' + (lang === 'en' ? 'Install app' : 'ثبّت التطبيق') + '</button></div>' +
      '<div class="socials"><a href="' + S.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a><a href="' + S.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + I.ig + '</a><a href="' + S.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok">' + I.tt + '</a></div></div>';
    $('#foot').innerHTML = '<svg viewBox="12 23 788 877" style="height:38px;color:var(--acc);margin:0 auto 8px" aria-hidden="true"><use href="#logo"/></svg>' + esc(t('footer'));
    updateCounts();
  }
  function cardHtml(p) {
    var tag = p.tag === 'new' ? '<span class="tag glass">' + t('newBadge') + '</span>' : p.tag === 'season' ? '<span class="tag glass">' + t('season') + '</span>' : '';
    return '<button class="card rv" data-open="' + p.id + '" aria-label="' + esc(L(p.name)) + '"><span class="ph">' + (p.img ? '<img src="' + IMG + p.img + '" alt="" loading="lazy">' : mono()) + tag + '</span>' +
      '<span class="bd"><span class="nm">' + esc(L(p.name)) + '</span><span class="ds">' + esc(L(p.desc) || (p.options ? p.options.map(L).join('، ') : '')) + '</span>' +
      '<span class="ft">' + priceHtml(p) + '<span class="add" aria-hidden="true">' + I.plus + '</span>' + '</span></span></button>';
  }
  function rowHtml(p) {
    return '<button class="row" data-open="' + p.id + '"><span class="nm">' + esc(L(p.name)) + (p.options ? ' <small style="color:var(--mute)">(' + p.options.map(function (o) { return L(o) + ' ' + o.price; }).join(' / ') + ')</small>' : '') + '</span>' +
      priceHtml(p) + '<span class="add" aria-hidden="true">' + I.plus + '</span>' + '</button>';
  }
  function gridHtml(items) {
    var withImg = items.filter(function (p) { return p.img; }), noImg = items.filter(function (p) { return !p.img; });
    return (withImg.length ? '<div class="grid">' + withImg.map(cardHtml).join('') + '</div>' : '') +
      (noImg.length ? '<div class="list rv">' + noImg.map(rowHtml).join('') + '</div>' : '');
  }
  function renderSearch(query) {
    var r = search(query), q = esc(query.trim()), html;
    if (r.items.length) {
      html = '<section class="sec" id="c-results"><div class="sec-h"><h2>' + t('results') + '</h2><span>' + r.items.length + ' ' + t('items') + '</span></div>' +
        (r.exact ? '' : '<p class="sec-note">' + t('maybe').replace('%s', q) + '</p>') +
        '<div class="list rv">' + r.items.map(rowHtml).join('') + '</div></section>';
    } else {
      var pop = ALL.filter(function (p) { return p.img; }).slice(0, 6);
      html = '<section class="sec" id="c-results"><p class="sec-note" style="margin-top:4px">' + t('noMatch').replace('%s', q) + '</p><div class="grid">' + pop.map(cardHtml).join('') + '</div></section>';
    }
    $('#sections').innerHTML = html;
    observeReveal(); observeSections();
  }
  function renderMenu(query) {
    if ((query || '').trim()) return renderSearch(query);
    var q = '', html = '', any = false;
    D.categories.forEach(function (c) {
      var items = c.items.filter(function (p) { return !q || (p.name.ar + ' ' + p.name.en + ' ' + (p.desc.ar || '') + ' ' + (p.desc.en || '')).toLowerCase().indexOf(q) > -1; });
      if (!items.length) return; any = true;
      html += '<section class="sec" id="c-' + c.id + '"><div class="sec-h"><h2>' + esc(L(c.name)) + '</h2><span>' + items.length + ' ' + t('items') + '</span></div>' +
        (L(c.note) ? '<p class="sec-note">' + esc(L(c.note)) + '</p>' : '') +
        (c.banner && !q ? '<div class="banner rv"><img src="' + IMG + c.banner + '" alt="" loading="lazy"></div>' : '') +
        (c.layout === 'list' ? '<div class="list rv">' + items.map(rowHtml).join('') + '</div>' : gridHtml(items)) + '</section>';
    });
    $('#sections').innerHTML = any ? html : '<p class="empty">' + t('noResults') + '</p>';
    observeReveal(); observeSections();
  }

  /* ---------- sheets ---------- */
  var layer = $('#layer'), lastFocus = null;
  function openSheet(title, body, foot, onReady) {
    closeSheet(true); lastFocus = document.activeElement;
    layer.innerHTML = '<div class="scrim" data-close></div><div class="sheet" tabindex="-1" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="grab"></div>' +
      '<div class="sh-h"><h3>' + esc(title) + '</h3><button class="x" data-close aria-label="' + t('close') + '">' + I.x + '</button></div><div class="sh-b">' + body + '</div>' + (foot ? '<div class="sh-f">' + foot + '</div>' : '') + '</div>';
    requestAnimationFrame(function () { $('.scrim', layer).classList.add('show'); $('.sheet', layer).classList.add('show'); var f = $('.sheet', layer); if (f) f.focus({ preventScroll: true }); });
    document.body.style.overflow = 'hidden';
    // The phone's Back button closes the sheet instead of leaving the app.
    if (!(history.state && history.state.sheet)) history.pushState({ sheet: 1 }, '');
    dragToClose($('.sheet', layer));
    if (onReady) onReady($('.sheet', layer));
  }
  function closeSheet(instant) {
    var sh = $('.sheet', layer), sc = $('.scrim', layer);
    document.body.style.overflow = '';
    if (!sh) return;
    if (instant) { layer.innerHTML = ''; return; }
    if (history.state && history.state.sheet) history.back();
    sh.classList.remove('show'); sc.classList.remove('show');
    setTimeout(function () { if (!$('.sheet.show', layer)) layer.innerHTML = ''; }, 420);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    setTab(currentTab());
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (history.state && history.state.sheet) history.replaceState(null, '');
  window.addEventListener('popstate', function () { if ($('.sheet.show', layer) && !(history.state && history.state.sheet)) closeSheet(); });
  function dragToClose(sh) {
    var y0 = 0, dy = 0, t0 = 0, on = false;
    ['.grab', '.sh-h'].forEach(function (s) {
      var h = $(s, sh);
      h.addEventListener('touchstart', function (e) { if (window.innerWidth > 899 || e.target.closest('.x')) return; on = true; y0 = e.touches[0].clientY; dy = 0; t0 = e.timeStamp; sh.classList.add('drag'); }, { passive: true });
      h.addEventListener('touchmove', function (e) { if (!on) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = 'translate(-50%,' + dy + 'px)'; }, { passive: true });
      ['touchend', 'touchcancel'].forEach(function (n) { h.addEventListener(n, function (e) {
        if (!on) return; on = false; sh.classList.remove('drag'); void sh.offsetWidth; sh.style.transform = '';
        if (n === 'touchend' && (dy > 110 || (dy > 30 && dy / (e.timeStamp - t0) > 0.5))) closeSheet();
      }); });
    });
  }
  function optGroup(name, list, checkedIdx, type) {
    return '<div class="opts">' + list.map(function (o, i) {
      return '<label class="opt"><input type="' + (type || 'radio') + '" name="' + name + '" value="' + i + '"' + (i === checkedIdx ? ' checked' : '') + '><span>' + esc(L(o)) + (o.price != null ? ' <em>' + (type === 'checkbox' ? '+' : '') + money(o.price) + '</em>' : '') + '</span></label>';
    }).join('') + '</div>';
  }
  function openProduct(id) {
    var p = byId[id]; if (!p) return;
    var img = p.img ? '<div class="p-img"><img src="' + IMG + p.img + '" alt="' + esc(L(p.name)) + '"></div>' : '';
    var body = img + (L(p.desc) ? '<p class="p-desc">' + esc(L(p.desc)) + '</p>' : '');
    if (p.options) body += '<div class="grp"><h4>' + t('choose') + '</h4>' + optGroup('opt', p.options, 0) + '</div>';
    if (p.sauce) body += '<div class="grp"><h4>' + t('sauce') + '</h4>' + optGroup('sauce', D.sauces, 0) + '</div>';
    var ex = extrasFor(p);
    if (ex.length) body += '<div class="grp"><h4>' + t('extras') + '</h4><div class="opts">' + ex.map(function (e) { var i = D.extras.indexOf(e); return '<label class="opt"><input type="checkbox" name="ex" value="' + i + '"><span>' + esc(L(e)) + ' <em>+' + money(e.price) + '</em></span></label>'; }).join('') + '</div>' +
      (ex.indexOf(D.extras[EX_SAUCE]) > -1 ? '<div class="exsauce" id="exs" hidden><h4>' + t('exSauce') + '</h4>' + optGroup('exsauce', D.sauces, -1) + '<span class="err" id="exsErr"></span></div>' : '') + '</div>';
    body += '<div class="grp"><h4>' + t('qty') + '</h4><div class="qty"><button type="button" data-q="-1" aria-label="-">−</button><output id="pq">1</output><button type="button" data-q="1" aria-label="+">+</button></div></div>' +
      '<div class="field"><label for="pn">' + t('note') + '</label><input id="pn" maxlength="80" placeholder="' + esc(t('notePh')) + '"></div>';
    var foot2 = '<button class="btn btn-acc" id="padd" style="width:100%">' + I.bag + '<span id="ptot"></span></button>';
    openSheet(L(p.name), body, foot2, function (sh) {
      var qty = 1;
      var sel = function () {
        var o = $('input[name=opt]:checked', sh), s = $('input[name=sauce]:checked', sh);
        var opt = o ? +o.value : 0;
        var sauceOk = !!p.sauce && (!p.options || /أي صوص|any sauce/i.test(p.options[opt].ar + ' ' + p.options[opt].en));
        var sg = $('input[name=sauce]', sh); if (sg) sg.closest('.grp').style.display = sauceOk ? '' : 'none';
        var extras = $$('input[name=ex]:checked', sh).map(function (x) { return +x.value; });
        var exs = $('#exs', sh), es = $('input[name=exsauce]:checked', sh), wantEx = extras.indexOf(EX_SAUCE) > -1;
        if (exs) { exs.hidden = !wantEx; if (!wantEx) $('#exsErr', sh).textContent = ''; }
        return { id: p.id, opt: opt, sauce: sauceOk && s ? +s.value : null, extras: extras, exSauce: wantEx && es ? +es.value : null, note: ($('#pn', sh).value || '').trim(), qty: qty };
      };
      var upd = function () { var l = sel(); $('#ptot', sh).textContent = t('addToCart') + ' · ' + money(lineUnit(l) * qty); };
      sh.addEventListener('change', upd);
      $$('[data-q]', sh).forEach(function (b) { b.addEventListener('click', function () { qty = Math.max(1, Math.min(20, qty + +b.getAttribute('data-q'))); $('#pq', sh).textContent = qty; upd(); }); });
      $('#padd', sh).addEventListener('click', function () {
        var l = sel();
        if (l.extras.indexOf(EX_SAUCE) > -1 && l.exSauce == null) { $('#exsErr', sh).textContent = t('needExSauce'); $('#exs', sh).scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        addLine(l); closeSheet();
      });
      upd();
    });
  }
  function openCart() {
    setTab('cart');
    if (!cart.length) {
      return openSheet(t('yourOrder'), '<div class="done"><div class="ok">' + I.bag + '</div><p class="p-desc">' + t('emptyCart') + '</p></div>', '<button class="btn btn-acc" data-close style="width:100%" data-gomenu>' + t('browse') + '</button>');
    }
    var body = cart.map(function (l, i) {
      var p = byId[l.id];
      return '<div class="cl">' + (p.img ? '<img src="' + IMG + p.img + '" alt="">' : '<span class="ci">' + '<svg viewBox="12 23 788 877" aria-hidden="true"><use href="#logo"/></svg></span>') +
        '<div class="t"><b>' + esc(L(p.name)) + '</b><small>' + esc(lineDesc(l)) + '</small><small>' + money(lineUnit(l) * l.qty) + '</small></div>' +
        '<div class="qty"><button type="button" data-cq="' + i + '" data-d="-1" aria-label="' + (l.qty === 1 ? t('remove') : '-') + '">' + (l.qty === 1 ? '×' : '−') + '</button><output>' + l.qty + '</output><button type="button" data-cq="' + i + '" data-d="1" aria-label="+">+</button></div></div>';
    }).join('') +
      '<div style="margin-top:12px"><div class="sum"><span>' + t('subtotal') + '</span><b>' + money(cartTotal()) + '</b></div><div class="sum"><span>' + t('deliveryFee') + '</span><span style="color:var(--mute)">' + t('feeNote') + '</span></div></div>';
    openSheet(t('yourOrder'), body, '<button class="btn btn-acc" id="goCheckout" style="width:100%">' + t('checkout') + ' · ' + money(cartTotal()) + '</button>', function (sh) {
      $$('[data-cq]', sh).forEach(function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-cq'); cart[i].qty += +b.getAttribute('data-d'); if (cart[i].qty <= 0) cart.splice(i, 1); saveCart(); openCart(); }); });
      $('#goCheckout', sh).addEventListener('click', openCheckout);
    });
  }
  var form = { mode: 'deliver', name: '', phone: '', address: '', note: '', pay: 0 };
  try { var sv = JSON.parse(localStorage.getItem('bella-form') || 'null'); if (sv) { form.name = sv.name || ''; form.phone = sv.phone || ''; form.address = sv.address || ''; } } catch (e) {}
  function openCheckout() {
    var pays = [{ ar: t('cod'), en: t('cod') }, { ar: t('instapay'), en: t('instapay') }, { ar: t('vf'), en: t('vf') }];
    var body = '<div class="seg" id="mode"><button type="button" data-m="deliver">' + t('deliver') + '</button><button type="button" data-m="pickup">' + t('pickup') + '</button></div>' +
      '<p class="hint" id="pickHint">' + t('pickHint') + '</p>' +
      '<div class="field" id="fnF"><label for="fn">' + t('name') + '</label><input id="fn" autocomplete="name" value="' + esc(form.name) + '"><span class="err" id="fnE"></span></div>' +
      '<div class="field" id="fpF"><label for="fp">' + t('phone') + '</label><input id="fp" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" value="' + esc(form.phone) + '"><span class="err" id="fpE"></span></div>' +
      '<div class="field" id="addrF"><label for="fa">' + t('address') + '</label><textarea id="fa" rows="2" autocomplete="street-address" placeholder="' + esc(t('addressPh')) + '">' + esc(form.address) + '</textarea><span class="err" id="faE"></span></div>' +
      '<div class="field"><label for="fo">' + t('orderNote') + '</label><input id="fo" maxlength="140" value="' + esc(form.note) + '"></div>' +
      '<div class="grp"><h4>' + t('pay') + '</h4><div class="pay">' + optGroup('pay', pays, form.pay).replace('<div class="opts">', '').replace(/<\/div>$/, '') + '</div><p class="hint" id="payHint"></p></div>' +
      '<div style="margin-top:12px"><div class="sum total"><span>' + t('total') + '</span><span>' + money(cartTotal()) + '</span></div><p class="hint">' + t('deliveryFee') + ': ' + t('feeNote') + '</p></div>';
    openSheet(t('checkoutTitle'), body, '<button class="btn btn-wa" id="send" style="width:100%">' + I.wa + t('send') + '</button>', function (sh) {
      var setMode = function (m) { form.mode = m; $$('[data-m]', sh).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === m); }); $('#addrF', sh).style.display = m === 'deliver' ? '' : 'none'; $('#pickHint', sh).style.display = m === 'pickup' ? '' : 'none'; };
      var setPay = function () {
        var v = +($('input[name=pay]:checked', sh) || { value: 0 }).value; form.pay = v;
        var acct = v === 1 ? S.instapay : v === 2 ? S.vodafoneCash : '';
        $('#payHint', sh).textContent = v === 0 ? '' : (acct ? t('payTo') + ': ' + acct + '. ' : '') + t('payHint');
      };
      $$('[data-m]', sh).forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-m')); }); });
      sh.addEventListener('change', setPay); setMode(form.mode); setPay();
      $('#send', sh).addEventListener('click', function () {
        form.name = $('#fn', sh).value.trim(); form.address = $('#fa', sh).value.trim(); form.note = $('#fo', sh).value.trim();
        form.phone = normPhone($('#fp', sh).value); $('#fp', sh).value = form.phone;
        var errs = {};
        if (!form.name) errs.fn = t('needName');
        if (!/^01[0125]\d{8}$/.test(form.phone)) errs.fp = t('needPhone');
        if (form.mode === 'deliver' && !form.address) errs.fa = t('needAddr');
        ['fn', 'fp', 'fa'].forEach(function (k) { $('#' + k + 'E', sh).textContent = errs[k] || ''; $('#' + k, sh).closest('.field').classList.toggle('bad', !!errs[k]); });
        var first = ['fn', 'fp', 'fa'].filter(function (k) { return errs[k]; })[0];
        if (first) { $('#' + first, sh).focus(); return; }
        if (window.BellaUI.online === false) return;
        try { localStorage.setItem('bella-form', JSON.stringify({ name: form.name, phone: form.phone, address: form.address })); } catch (e) {}
        var no = orderNo();
        var msg = buildMsg(no);
        window.open(waLink(msg), '_blank', 'noopener');
        // Keep the cart until the customer confirms the order was sent.
        openDone(no, msg);
      });
    });
  }
  function normPhone(v) {
    return String(v || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[\s\-()]/g, '').replace(/^(\+?20)(?=1)/, '0');
  }
  // Same unchanged cart keeps its order number; a changed cart gets a new one.
  function orderNo() {
    var sig = JSON.stringify(cart.map(function (l) { return [l.id, l.opt || 0, l.sauce, l.extras || [], l.exSauce, l.note || '', l.qty]; }));
    var prev = null; try { prev = JSON.parse(localStorage.getItem('bella-order') || 'null'); } catch (e) {}
    var no = prev && prev.sig === sig ? prev.no : 'BL-' + Date.now().toString(36).toUpperCase().slice(-6);
    try { localStorage.setItem('bella-order', JSON.stringify({ sig: sig, no: no })); } catch (e) {}
    return no;
  }
  function buildMsg(no) {
    var ar = lang !== 'en', pays = [t('cod'), t('instapay'), t('vf')];
    var lines = [ar ? 'السلام عليكم، طلب جديد من موقع بيلا' : 'Hello Bella, new order from the website', (ar ? 'رقم الطلب: ' : 'Order no.: ') + no,
      (ar ? 'الاسم: ' : 'Name: ') + form.name + ' - ' + form.phone,
      form.mode === 'deliver' ? (ar ? 'توصيل: ' : 'Delivery: ') + form.address : (ar ? 'استلام من الفرع' : 'Pickup from the branch'), ar ? 'الطلب:' : 'Order:'];
    cart.forEach(function (l) { var p = byId[l.id]; var d = lineDesc(l); lines.push('- ' + l.qty + ' × ' + L(p.name) + (d ? ' (' + d + ')' : '') + ' = ' + money(lineUnit(l) * l.qty)); });
    lines.push((ar ? 'الإجمالي: ' : 'Total: ') + money(cartTotal()) + (form.mode === 'deliver' ? (ar ? ' + التوصيل' : ' + delivery') : ''));
    lines.push((ar ? 'الدفع: ' : 'Payment: ') + pays[form.pay]);
    if (form.note) lines.push((ar ? 'ملاحظات: ' : 'Notes: ') + form.note);
    return lines.join('\n');
  }
  function openDone(no, msg) {
    var body = '<div class="done"><div class="ok">' + I.check + '</div><h4 class="p-name">' + t('thanks') + '</h4><p class="p-desc">' + t('orderNo') + ': <b dir="ltr" class="selectable">' + no + '</b></p><p class="p-desc">' + t('thanksP') + '</p></div>';
    var foot = '<div class="btns"><a class="btn btn-wa" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + I.wa + t('waAgain') + '</a><a class="btn btn-call" href="' + telLink + '">' + I.phone + t('callNow') + '</a></div>' +
      '<div class="btns" style="margin-top:10px"><button class="btn btn-acc" id="sentO">' + t('sent') + '</button><button class="btn btn-ghost" id="backO">' + t('backCart') + '</button></div>' +
      '<div class="btns" style="margin-top:10px"><button class="btn btn-ghost" id="copyO">' + t('copy') + '</button></div><p class="hint" style="text-align:center">' + t('keepNote') + '</p>';
    openSheet(t('yourOrder'), body, foot, function (sh) {
      $('#sentO', sh).addEventListener('click', function () { cart = []; saveCart(); try { localStorage.removeItem('bella-order'); } catch (e) {} closeSheet(); toast(t('sent')); });
      $('#backO', sh).addEventListener('click', openCart);
      $('#copyO', sh).addEventListener('click', function () { (navigator.clipboard ? navigator.clipboard.writeText(msg) : Promise.reject()).then(function () { toast(t('copied')); }, function () {}); });
    });
  }

  /* ---------- toast ---------- */
  var tt;
  function toast(m) { var el = $('#toast'); el.textContent = m; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('show'); }, 1600); }

  /* ---------- dock (liquid glass) ---------- */
  var tabs = ['home', 'menu', 'cart', 'contact'];
  var activeTab = 'home';
  function currentTab() { return activeTab === 'cart' ? scrollTab() : activeTab; }
  function setTab(name) {
    activeTab = name;
    var idx = tabs.indexOf(name); var btns = $$('.tab'); if (!btns.length) return;
    btns.forEach(function (b, i) { b.classList.toggle('on', i === idx); });
    var lens = $('#lens');
    lens.style.transform = 'translate3d(' + (root.dir === 'ltr' ? 1 : -1) * idx * 100 + '%,0,0)';
  }
  function scrollTab() {
    var y = window.scrollY, h = window.innerHeight;
    var c = $('#contact'), m = $('#sections');
    if (c && c.getBoundingClientRect().top < h * 0.55) return 'contact';
    if (m && m.getBoundingClientRect().top < h * 0.6) return 'menu';
    return 'home';
  }
  // While a tab tap is scrolling the page, the lens stays on the tapped tab.
  var navLock = false, lockT;
  function unlockSoon() { clearTimeout(lockT); lockT = setTimeout(function () { navLock = false; }, 140); }
  function lockNav() { navLock = true; unlockSoon(); }
  ['touchstart', 'wheel'].forEach(function (n) { window.addEventListener(n, function () { navLock = false; }, { passive: true }); });
  var lastY = 0, ticking = false;
  function onScroll() {
    if (navLock) unlockSoon();
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, dock = $('#dock');
      $('#top').classList.toggle('scrolled', y > 10);
      if (y > lastY + 8 && y > 220) dock.classList.add('compact'); else if (y < lastY - 8) dock.classList.remove('compact');
      lastY = y;
      if (!navLock && !$('.sheet.show', layer)) { var s = scrollTab(); if (s !== activeTab) setTab(s); }
      ticking = false;
    });
  }
  function observeSections() {
    if (!('IntersectionObserver' in window)) return;
    if (window._secObs) window._secObs.disconnect();
    window._secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; var id = e.target.id.slice(2);
        $$('.chip').forEach(function (c) { var on = c.getAttribute('data-go') === id; c.classList.toggle('on', on); if (on) { var bar = $('#chips'); var cl = c.offsetLeft - bar.clientWidth / 2 + c.clientWidth / 2; bar.scrollTo({ left: cl, behavior: reduce.matches ? 'auto' : 'smooth' }); } });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    $$('.sec').forEach(function (s) { window._secObs.observe(s); });
  }
  function observeReveal() {
    if (reduce.matches || !('IntersectionObserver' in window)) { $$('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
    if (window._rvObs) window._rvObs.disconnect();
    window._rvObs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); window._rvObs.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv:not(.in)').forEach(function (e) { window._rvObs.observe(e); });
  }

  /* ---------- intro ---------- */
  function runIntro() {
    var intro = $('#intro');
    var seen = false; try { seen = sessionStorage.getItem('bella-intro') === '1'; } catch (e) {}
    if (reduce.matches || seen) { intro.remove(); return; }
    try { sessionStorage.setItem('bella-intro', '1'); } catch (e) {}
    document.body.style.overflow = 'hidden';
    var W = 2100, Dl = 850;
    $$('#strokes path').forEach(function (p) {
      var Ln = p.getTotalLength(), s = parseFloat(p.getAttribute('data-s')), d = parseFloat(p.getAttribute('data-d'));
      p.style.strokeDasharray = Ln + ' ' + (Ln + 20);
      if (p.animate) p.animate([{ strokeDashoffset: Ln, opacity: 0 }, { strokeDashoffset: Ln, opacity: 1, offset: 0.02 }, { strokeDashoffset: 0, opacity: 1 }], { delay: Dl + s * W, duration: Math.max(50, d * W), fill: 'both', easing: 'linear' });
    });
    var done = false;
    var finish = function () { if (done) return; done = true; intro.classList.add('out'); document.body.style.overflow = ''; setTimeout(function () { intro.remove(); }, 900); observeReveal(); };
    $('#skip').addEventListener('click', finish);
    setTimeout(finish, 3900);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-open],[data-close],[data-go],[data-tab],#cartTop,#langBtn,#themeBtn');
    if (!el) return;
    if (el.hasAttribute('data-open')) { openProduct(el.getAttribute('data-open')); return; }
    if (el.hasAttribute('data-close')) { closeSheet(); if (el.hasAttribute('data-gomenu')) setTimeout(function () { $('#menu').scrollIntoView(); }, 50); return; }
    if (el.hasAttribute('data-go')) { var s = $('#c-' + el.getAttribute('data-go')); if (s) s.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); return; }
    if (el.hasAttribute('data-tab')) {
      var tb = el.getAttribute('data-tab'); setTab(tb); if (tb !== 'cart') lockNav();
      if (tb === 'home') window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
      if (tb === 'menu') $('#menu').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
      if (tb === 'contact') $('#contact').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
      if (tb === 'cart') openCart();
      return;
    }
    if (el.id === 'cartTop') { openCart(); return; }
    if (el.id === 'langBtn') { lang = lang === 'en' ? 'ar' : 'en'; root.lang = lang; root.dir = lang === 'en' ? 'ltr' : 'rtl'; try { localStorage.setItem('bella-lang', lang); } catch (e2) {} renderStatic(); renderMenu($('#q').value); setTab('home'); return; }
    if (el.id === 'themeBtn') { var d = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = d; try { localStorage.setItem('bella-theme', d); } catch (e3) {} $('#themeBtn').innerHTML = d === 'dark' ? I.sun : I.moon; $('meta[name=theme-color]').content = d === 'dark' ? '#1C1113' : '#C88A93'; }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('.sheet', layer)) closeSheet(); });
  $('#q').addEventListener('input', function () { renderMenu(this.value); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { setTab(activeTab); });

  if (!root.dataset.theme && window.matchMedia('(prefers-color-scheme: dark)').matches) root.dataset.theme = 'dark';
  $('meta[name=theme-color]').content = root.dataset.theme === 'dark' ? '#1C1113' : '#C88A93';
  // Long press on a photo must not open the browser menu.
  document.addEventListener('contextmenu', function (e) { if (window.matchMedia('(pointer:coarse)').matches && !e.target.closest('input,textarea,.selectable')) e.preventDefault(); });
  renderStatic(); renderMenu(''); setTab('home'); runIntro();
  window.BellaUI = { openSheet: openSheet, toast: toast, online: true };
})();
