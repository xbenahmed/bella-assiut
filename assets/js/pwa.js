/* Install, offline state and updates. Uses window.BellaUI from app.js. */
(function () {
  'use strict';
  var UI = window.BellaUI, root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var T = {
    ar: { off: 'مفيش نت. المنيو شغال، والطلب لما النت يرجع.', back: 'النت رجع', needNet: 'الطلب محتاج نت', send: 'ابعت الطلب على واتساب',
      title: 'ثبّت بيلا على موبايلك', sub: 'تفتح أسرع، والمنيو يشتغل من غير نت.', install: 'ثبّت التطبيق', later: 'مش دلوقتي', upd: 'يوجد تحديث جديد', updBtn: 'تحديث',
      safari: ['دوس على زرار المشاركة في Safari', 'اختار «إضافة إلى الشاشة الرئيسية»', 'دوس «إضافة»'], other: ['افتح اللينك ده في Safari', 'دوس على زرار المشاركة', 'اختار «إضافة إلى الشاشة الرئيسية»'],
      manual: ['افتح قايمة المتصفح ⋮', 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»'], copy: 'انسخ اللينك', copied: 'اتنسخ' },
    en: { off: 'No internet. Browse the menu; order when you are back online.', back: 'Back online', needNet: 'Ordering needs internet', send: 'Send order on WhatsApp',
      title: 'Install Bella on your phone', sub: 'Opens faster, and the menu works offline.', install: 'Install app', later: 'Not now', upd: 'A new version is ready', updBtn: 'Update',
      safari: ['Tap the Share button in Safari', 'Choose “Add to Home Screen”', 'Tap “Add”'], other: ['Open this link in Safari', 'Tap the Share button', 'Choose “Add to Home Screen”'],
      manual: ['Open the browser menu ⋮', 'Choose “Install app” or “Add to Home screen”'], copy: 'Copy link', copied: 'Copied' }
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
    var e = deferred; deferred = null; e.prompt(); e.userChoice.then(function () { refresh(); });
    card(false);
  }
  function card(on) { $('#icard').classList.toggle('show', on); $('#icard').inert = !on; }
  function refresh() {
    var done = installed(), no = +get(KEY);
    [].forEach.call(document.querySelectorAll('[data-install-row]'), function (b) { b.hidden = done; });
    card(ready && !done && (!!deferred || ios) && !(no && Date.now() - no < DAYS14));
  }
  function text() {
    $('#icT').textContent = t('title'); $('#icS').textContent = t('sub'); $('#icY').textContent = t('install'); $('#icN').textContent = t('later');
    $('#updT').textContent = t('upd'); $('#updB').textContent = t('updBtn');
    paint(); refresh();
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; refresh(); });
  window.addEventListener('appinstalled', function () { deferred = null; card(false); setTimeout(refresh, 500); });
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
    var b = e.target.closest('[data-install-row],#icY,#icN,#updB'); if (!b) return;
    if (b.id === 'icN') { set(KEY, String(Date.now())); refresh(); }
    else if (b.id === 'updB') { reload = true; if (reg && reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' }); else location.reload(); }
    else install();
  });
  text(); check();
})();
