/* Install, offline state and updates. Uses window.BellaUI from app.js. */
(function () {
  'use strict';
  var UI = window.BellaUI, root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var T = {
    ar: { off: 'مفيش نت. المنيو شغال، والطلب لما النت يرجع.', back: 'النت رجع', needNet: 'الطلب محتاج نت', send: 'ابعت الطلب على واتساب',
      title: 'ثبّت بيلا على موبايلك', sub: 'تفتح أسرع، والمنيو يشتغل من غير نت.', install: 'ثبّت التطبيق', later: 'مش دلوقتي', upd: 'يوجد تحديث جديد', updBtn: 'تحديث',
      safari: ['دوس على زرار المشاركة في Safari', 'اختار «إضافة إلى الشاشة الرئيسية»', 'دوس «إضافة»'], other: ['افتح اللينك ده في Safari', 'دوس على زرار المشاركة', 'اختار «إضافة إلى الشاشة الرئيسية»'],
      manual: ['افتح قايمة المتصفح ⋮', 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»'], copy: 'انسخ اللينك', copied: 'اتنسخ',
      iTitle: 'نزّل بيلا كتطبيق على موبايلك', iSub: 'من غير متجر تطبيقات: بتفتح أسرع، والمنيو يشتغل من غير نت.', iIos: 'آيفون', iAnd: 'أندرويد', iHide: 'إخفاء',
      iOr: 'أو ثبّته بنفسك:', iSafariFirst: 'التثبيت على الآيفون بيتم من Safari بس. انسخ اللينك وافتحه في Safari، وبعدين:',
      iosSteps: ['دوس على زرار المشاركة تحت في Safari', 'انزل واختار «إضافة إلى الشاشة الرئيسية»', 'دوس «إضافة»، وافتح بيلا من الأيقونة الجديدة'],
      andSteps: ['افتح قايمة المتصفح (التلات نقط فوق)', 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»', 'أكّد، وافتح بيلا من الأيقونة الجديدة'] },
    en: { off: 'No internet. Browse the menu; order when you are back online.', back: 'Back online', needNet: 'Ordering needs internet', send: 'Send order on WhatsApp',
      title: 'Install Bella on your phone', sub: 'Opens faster, and the menu works offline.', install: 'Install app', later: 'Not now', upd: 'A new version is ready', updBtn: 'Update',
      safari: ['Tap the Share button in Safari', 'Choose “Add to Home Screen”', 'Tap “Add”'], other: ['Open this link in Safari', 'Tap the Share button', 'Choose “Add to Home Screen”'],
      manual: ['Open the browser menu ⋮', 'Choose “Install app” or “Add to Home screen”'], copy: 'Copy link', copied: 'Copied',
      iTitle: 'Get Bella as an app on your phone', iSub: 'No app store needed: opens faster, and the menu works offline.', iIos: 'iPhone', iAnd: 'Android', iHide: 'Hide',
      iOr: 'Or install it yourself:', iSafariFirst: 'On iPhone you can only install from Safari. Copy the link, open it in Safari, then:',
      iosSteps: ['Tap the Share button at the bottom of Safari', 'Scroll and choose “Add to Home Screen”', 'Tap “Add”, then open Bella from the new icon'],
      andSteps: ['Open the browser menu (three dots at the top)', 'Choose “Install app” or “Add to Home screen”', 'Confirm, then open Bella from the new icon'] }
  };
  var t = function (k) { return T[root.lang === 'en' ? 'en' : 'ar'][k]; };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- online / offline ---------- */
  var online = true, timer, run = 0;
  function probe() {
    // HEAD is never answered by the service worker, so this is the real network.
    var c = new AbortController(), to = setTimeout(function () { c.abort(); }, 6000);
    return fetch('manifest.webmanifest?ping=' + Date.now(), { method: 'HEAD', cache: 'no-store', signal: c.signal })
      .then(function (r) { return r.ok; }, function () { return false; }).then(function (ok) { clearTimeout(to); return ok; });
  }
  function check() {
    var me = ++run; clearTimeout(timer);
    if (!navigator.onLine) { setOnline(false); return; }
    probe().then(function (ok) { return ok || new Promise(function (r) { setTimeout(r, 1500); }).then(probe); })
      .then(function (ok) { if (me === run) setOnline(ok); });
  }
  function setOnline(v) {
    var was = online; online = v; UI.online = v;
    root.classList.toggle('offline', !v); paint();
    if (v && !was) UI.toast(t('back'));
    if (!v) timer = setTimeout(check, 10000);
  }
  function paint() {
    $('#offbar').textContent = online ? '' : t('off');
    var s = $('#send'); if (!s || s.disabled === !online) return;
    s.disabled = !online; s.lastChild.textContent = online ? t('send') : t('needNet');
  }
  window.addEventListener('online', check); window.addEventListener('offline', check);
  new MutationObserver(paint).observe($('#layer'), { childList: true });

  /* ---------- install ---------- */
  var ua = navigator.userAgent, deferred = null, ready = false, KEY = 'bella-install-no', DAYS14 = 12096e5;
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var iosOther = ios && /CriOS|FxiOS|EdgiOS|OPiOS|FBAN|FBAV|Instagram|Line\//i.test(ua);
  var installed = function () { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; };
  function steps() {
    var list = t(iosOther ? 'other' : ios ? 'safari' : 'manual');
    UI.openSheet(t('title'), '<ol class="steps">' + list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>',
      iosOther ? '<button class="btn btn-acc" id="copyL" style="width:100%">' + t('copy') + '</button>' : '', function (sh) {
        var b = sh.querySelector('#copyL'); if (b) b.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { UI.toast(t('copied')); }, function () {}); });
      });
  }
  function install() {
    if (!deferred) { card(false); steps(); return; }
    var e = deferred; deferred = null; e.prompt(); e.userChoice.then(function () { refresh(); inst(); });
    card(false);
  }
  function card(on) { $('#icard').classList.toggle('show', on); $('#icard').inert = !on; }
  function refresh() {
    var done = installed(), no = +get(KEY);
    [].forEach.call(document.querySelectorAll('[data-install-row]'), function (b) { b.hidden = done; });
    card(ready && !done && !instOn() && (!!deferred || ios) && !(no && Date.now() - no < DAYS14));
  }
  /* ---------- install section on the home screen ---------- */
  var IKEY = 'bella-inst-no', itab = ios ? 'ios' : 'android';
  var ICO = {
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>',
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1"/></svg>'
  };
  function instOn() { var no = +get(IKEY); return !installed() && !(no && Date.now() - no < DAYS14); }
  function inst() {
    var el = $('#inst'); if (!el) return;
    el.hidden = !instOn(); if (el.hidden) { el.innerHTML = ''; return; }
    var isI = itab === 'ios', list = t(isI ? 'iosSteps' : 'andSteps'), icons = isI ? [ICO.share, ICO.add, ICO.ok] : [ICO.dots, ICO.add, ICO.ok];
    var top = '';
    if (isI && iosOther) top = '<p class="inst-note">' + t('iSafariFirst') + '</p><button class="btn btn-ghost inst-go" id="instCopy">' + t('copy') + '</button>';
    if (!isI && deferred) top = '<button class="btn btn-acc inst-go" id="instGo">' + ICO.dl + t('install') + '</button><p class="inst-note">' + t('iOr') + '</p>';
    el.innerHTML = '<div class="inst-card"><div class="inst-h"><span class="inst-ic">' + ICO.dl + '</span><div class="inst-t"><h2 id="instT">' + t('iTitle') + '</h2><p>' + t('iSub') + '</p></div>' +
      '<button class="x" id="instX" aria-label="' + t('iHide') + '">' + ICO.x + '</button></div>' +
      '<div class="seg" role="tablist"><button role="tab" data-inst-tab="ios" aria-selected="' + isI + '"' + (isI ? ' class="on"' : '') + '>' + t('iIos') + '</button>' +
      '<button role="tab" data-inst-tab="android" aria-selected="' + !isI + '"' + (!isI ? ' class="on"' : '') + '>' + t('iAnd') + '</button></div>' +
      top + '<ol class="inst-steps">' + list.map(function (x, i) { return '<li><span class="inst-n">' + icons[i] + '</span><span>' + x + '</span></li>'; }).join('') + '</ol></div>';
  }
  function text() {
    $('#icT').textContent = t('title'); $('#icS').textContent = t('sub'); $('#icY').textContent = t('install'); $('#icN').textContent = t('later');
    $('#updT').textContent = t('upd'); $('#updB').textContent = t('updBtn');
    paint(); refresh(); inst();
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; refresh(); inst(); });
  window.addEventListener('appinstalled', function () { deferred = null; card(false); setTimeout(function () { refresh(); inst(); }, 500); });
  // The card waits 10 seconds so it never covers the first look at the page.
  setTimeout(function () { ready = true; refresh(); }, 10000);
  new MutationObserver(text).observe(root, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- service worker and updates ---------- */
  var reg = null, reload = false;
  function photos() {
    var c = navigator.connection; if (c && c.saveData) return;
    var list = {}; window.BELLA.categories.forEach(function (x) { if (x.banner) list[x.banner] = 1; x.items.forEach(function (p) { if (p.img) list[p.img] = 1; }); });
    ['hero-pink.webp', 'storefront.webp'].forEach(function (f) { list[f] = 1; });
    navigator.serviceWorker.ready.then(function (r) { r.active.postMessage({ type: 'PHOTOS', list: Object.keys(list).map(function (f) { return 'assets/img/' + f; }) }); });
  }
  function offer() {
    // Pages load from the network first, so a page opened just now is already the new version.
    if (performance.now() < 15000) { reg.waiting.postMessage({ type: 'SKIP_WAITING' }); return; }
    $('#upd').classList.add('show'); $('#upd').inert = false;
  }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (reload) location.reload(); });
    navigator.serviceWorker.register('sw.js').then(function (r) {
      reg = r; if (r.waiting && navigator.serviceWorker.controller) offer();
      r.addEventListener('updatefound', function () {
        var w = r.installing; if (!w) return;
        w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(); if (w.state === 'activated') photos(); });
      });
      setTimeout(photos, 4000);
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) return; check(); if (reg) reg.update().catch(function () {}); });
  document.addEventListener('click', function (e) {
    var it = e.target.closest('[data-inst-tab],#instGo,#instX,#instCopy');
    if (it) {
      if (it.hasAttribute('data-inst-tab')) { itab = it.getAttribute('data-inst-tab'); inst(); }
      else if (it.id === 'instGo') install();
      else if (it.id === 'instX') { set(IKEY, String(Date.now())); inst(); refresh(); }
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href.split('#')[0]).then(function () { UI.toast(t('copied')); }, function () {});
      return;
    }
    var b = e.target.closest('[data-install-row],#icY,#icN,#updB'); if (!b) return;
    if (b.id === 'icN') { set(KEY, String(Date.now())); refresh(); }
    else if (b.id === 'updB') { reload = true; if (reg && reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' }); else location.reload(); }
    else install();
  });
  text(); check();
})();
