/* Personality Theories Trainer - app shell: router, menu, search, theme, text size, language, backup, What's new.
   Plain ES5 in one IIFE, no build step. To add a screen: add one entry to VIEWS and one to NAV
   (see "APP VIEWS" below). Patterns come from the isaymotion Companion apps (Stahl / DSMVapp),
   MSEtrainer and sheatrainer. */
(function () {
  'use strict';

  /* ===== Storage (try/catch so the app works with storage blocked) ===== */
  var PREFIX = 'ptt:v1:';
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(PREFIX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ }
    },
    del: function (k) { try { localStorage.removeItem(PREFIX + k); } catch (e) {} }
  };

  /* ===== Key migration (for restyled apps whose storage PREFIX changed, so saved progress survives).
     map = { 'old:prefix:': 'sub-prefix' | function (rest, oldKey) { return 'new-suffix'; } }.
     Every localStorage key starting with an old prefix is copied under PREFIX, then the old key is removed.
     A string value is put in front of the rest of the key ('' just swaps the prefix); a function returns the new
     suffix (a falsy result skips that key). An existing key under PREFIX is never overwritten. ===== */
  function migrateKeys(map) {
    try {
      if (!map || typeof map !== 'object') return;
      var keys = [], i;
      for (i = 0; i < localStorage.length; i++) { var k0 = localStorage.key(i); if (k0) keys.push(k0); }
      Object.keys(map).forEach(function (oldP) {
        if (!oldP) return;
        var to = map[oldP], growing = PREFIX.indexOf(oldP) === 0;   // new prefix extends the old one: do not re-migrate
        keys.forEach(function (k) {
          if (k.indexOf(oldP) !== 0) return;
          if (growing && k.indexOf(PREFIX) === 0) return;
          var rest = k.slice(oldP.length), suffix = typeof to === 'function' ? to(rest, k) : (typeof to === 'string' ? to + rest : null);
          if (typeof suffix !== 'string' || !suffix) return;
          var nk = PREFIX + suffix;
          if (nk === k) return;
          try {
            if (localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k));
            localStorage.removeItem(k);
          } catch (e) { /* leave the old key in place */ }
        });
      });
    } catch (e) { /* storage unavailable */ }
  }
  if (window.MIGRATE_KEYS) migrateKeys(window.MIGRATE_KEYS);

  var META = window.APP_META || {};
  var CHANGELOG = window.APP_CHANGELOG || [];
  var ATTRIBUTION = META.attribution || '';
  var APP_NAME = META.name || document.title;
  var APP_LINKS = window.APP_LINKS || [];

  /* ===== Language: 'en' (default) or 'tl' (Tagalog). Shell UI strings live in data/strings.js. ===== */
  var STRINGS = window.STRINGS || {};
  var lang = store.get('lang', 'en') === 'tl' ? 'tl' : 'en';
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function t(key) {
    var s = STRINGS[lang] && has(STRINGS[lang], key) ? STRINGS[lang][key] : null;
    if (typeof s !== 'string' || !s) s = STRINGS.en && has(STRINGS.en, key) ? STRINGS.en[key] : null;
    return typeof s === 'string' && s ? s : key;
  }
  function tf(key, vars) { return t(key).replace(/\{(\w+)\}/g, function (m, k) { return vars && has(vars, k) ? String(vars[k]) : m; }); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[(.+?)\]\]/g, '<kbd>$1</kbd>'); }   // **bold** and [[key]] in strings
  function locale() { return lang === 'tl' ? 'fil' : undefined; }

  /* ===== Helpers ===== */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
    if (!m) return String(iso);
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(locale(), { month: 'long', day: 'numeric', year: 'numeric' });
  }

  var main = document.getElementById('main');
  var sidenav = document.getElementById('sidenav');
  var backdrop = document.getElementById('nav-backdrop');
  var menuBtn = document.getElementById('menu-btn');
  var tabMenu = document.getElementById('tab-menu');
  var qInput = document.getElementById('q');
  var suggestBox = document.getElementById('suggest');

  /* ===== Icons (inline SVG, 24x24, stroke = currentColor). NAV items refer to these by key. ===== */
  var ICONS = {
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8M12 16.8v.2"/>',
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    news: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h6M9 16h6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    star: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 6V4h14v14h-4"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    match: '<path d="M4 7h7M4 12h7M4 17h7M15 7l5 5-5 5"/>',
    twin: '<circle cx="8.5" cy="12" r="5.5"/><circle cx="15.5" cy="12" r="5.5"/>',
    diagram: '<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v5a2 2 0 0 0 2 2H14"/>',
    lens: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5h5M10.5 8v5"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'nav-ico') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.star) + '</svg>';
  }

  /* ===== NAV: one entry per screen. Builds the sidenav (grouped by `group`) and the home tiles.
     {label, href, icon, group}  Optional: tile:false (keep off the home grid), badge:'news' (unseen What's new count),
     tkey:'nav.x' (label comes from data/strings.js). The "Other apps" group is added after these from window.APP_LINKS. ===== */
  var NAV = [
    { label: 'Home', tkey: 'nav.home', href: '#/', icon: 'home', group: 'Start', tile: false },
    { label: 'Chapters', href: '#/chapters', icon: 'book', group: 'Study', meta: function () { var r = (window.BOOK ? BOOK.CHAPTERS : []).filter(function (c) { return c.status === 'ready'; }).length; return r + ' of 19 ready'; } },
    { label: 'Review', href: '#/review', icon: 'cards', group: 'Study', meta: function () { return window.__dueMeta ? window.__dueMeta() : ''; } },
    { label: 'Quiz', href: '#/quiz', icon: 'check', group: 'Study', meta: 'Board-style questions' },
    { label: 'High-yield', href: '#/hy', icon: 'bolt', group: 'Study', meta: 'Must-know points' },
    { label: 'Compare', href: '#/compare', icon: 'layers', group: 'Compare', tile: false },
    { label: 'Theorists', href: '#/theorists', icon: 'users', group: 'Compare', meta: 'By perspective' },
    { label: 'Humanity compass', href: '#/compass', icon: 'compass', group: 'Compare', meta: 'Six dimensions' },
    { label: 'Theory scorecard', href: '#/scorecard', icon: 'chart', group: 'Compare', meta: 'Six criteria' },
    { label: 'Match game', href: '#/match', icon: 'match', group: 'Compare', meta: 'Which perspective?' },
    { label: 'Look-alikes', href: '#/alike', icon: 'twin', group: 'Compare', meta: 'Tell them apart' },
    { label: 'Diagrams', href: '#/diagrams', icon: 'diagram', group: 'Practice', meta: 'Tap-through figures' },
    { label: 'Mini-trainers', href: '#/trainers', icon: 'star', group: 'Practice', meta: 'One skill per drill' },
    { label: 'Case lens', href: '#/cases', icon: 'lens', group: 'Practice', meta: 'Formulation practice' },
    { label: 'Glossary', href: '#/glossary', icon: 'list', group: 'Reference', meta: 'Whole book A\u2013Z' },
    { label: 'How to Use', href: '#/how-to-use', icon: 'help', group: 'App', tile: false },
    { label: 'What’s new', tkey: 'nav.whatsNew', href: '#/whats-new', icon: 'news', group: 'App', tile: false, badge: 'news' },
    { label: 'About', tkey: 'nav.about', href: '#/about', icon: 'info', group: 'App', tile: false }
  ];
  var NAV_GROUPS = { Start: 'nav.start', App: 'nav.app' };   // group name -> strings key
  /* Labels: tkey if given, else an optional 'nav.<route>' string (Tagalog study-tool names live in data/strings.js); falls back to the English label. */
  function navLabel(n) { if (n.tkey) return t(n.tkey); var k = 'nav' + String(n.href || '').replace('#/', '.'), v = t(k); return v === k ? n.label : v; }
  function optLabel(k, fallback) { var v = t(k); return v === k ? fallback : v; }

  /* ===== Search index: fill with {title, text, href, kind}. Rebuild it from your own data if you like.
     The shell's own entries (What's new, About) are added by shellIndex() so they follow the language. ===== */
  var SEARCH_INDEX = [
    /* { title: 'Example', text: 'Words people might search for.', href: '#/example', kind: 'Screen' } */
  ];
  function shellIndex() {
    return [
      { title: t('nav.whatsNew'), text: t('search.newsText'), href: '#/whats-new', kind: t('nav.app') },
      { title: t('nav.about'), text: t('search.aboutText'), href: '#/about', kind: t('nav.app') }
    ];
  }

  /* ===== Theme: auto (match device) / light / dark. No data-theme attribute = match device. ===== */
  var THEME_ICONS = {
    auto: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    dark: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    light: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  var darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function getTheme() {
    var cur = store.get('theme', 'auto');
    return cur === 'light' || cur === 'dark' ? cur : 'auto';
  }
  function applyTheme(mode) {
    var root = document.documentElement;
    if (mode === 'light' || mode === 'dark') root.setAttribute('data-theme', mode); else root.removeAttribute('data-theme');
    var dark = mode === 'dark' || (mode !== 'light' && darkMQ && darkMQ.matches);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#20190E' : '#6E501C');
    var btn = document.getElementById('theme-btn');
    if (btn) {
      var label = tf('theme.label', { name: t('theme.' + mode) });
      btn.innerHTML = THEME_ICONS[mode];
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    var opts = document.querySelectorAll('[data-theme-opt]');
    for (var i = 0; i < opts.length; i++) opts[i].setAttribute('aria-pressed', opts[i].getAttribute('data-theme-opt') === mode ? 'true' : 'false');
    var radios = document.querySelectorAll('input[name="theme"],input[name="panelTheme"]');   // Theme segments: About page and Display panel
    for (var j = 0; j < radios.length; j++) radios[j].checked = radios[j].value === mode;
  }
  function setTheme(mode) {
    if (mode !== 'light' && mode !== 'dark') mode = 'auto';
    if (mode === 'auto') store.del('theme'); else store.set('theme', mode);
    applyTheme(mode);
  }
  applyTheme(getTheme());
  /* ===== Colour themes (js/skins.js, shared across the isaymotion apps) ===== */
  if (window.Skins) Skins.init({ get: function () { return store.get('skin', 'app'); }, set: function (v) { if (v === 'app') store.del('skin'); else store.set('skin', v); } });
  (function () {
    var btn = document.getElementById('theme-btn');
    if (btn) btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'auto';
      setTheme({ auto: 'light', light: 'dark', dark: 'auto' }[cur]);
    });
    function onDeviceChange() { applyTheme(document.documentElement.getAttribute('data-theme') || 'auto'); }
    if (darkMQ) { if (darkMQ.addEventListener) darkMQ.addEventListener('change', onDeviceChange); else if (darkMQ.addListener) darkMQ.addListener(onDeviceChange); }
  })();

  /* ===== Header height -> --top ===== */
  function headerH() { var t = document.querySelector('.topbar'); return t ? t.offsetHeight : 64; }
  function setTopVar() { document.documentElement.style.setProperty('--top', headerH() + 'px'); }
  window.addEventListener('resize', setTopVar);
  setTopVar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setTopVar);

  /* ===== Section list placement (Aa panel): 'side' (default) or 'bar' ===== */
  function applySecNav() { if (store.get('secNav', 'side') === 'bar') document.documentElement.setAttribute('data-secnav', 'bar'); else document.documentElement.removeAttribute('data-secnav'); }
  applySecNav();

  /* ===== Text size (Aa panel) ===== */
  var TEXT_SIZES = [['90', 'textsize.smaller'], ['100', 'textsize.default'], ['112.5', 'textsize.larger'], ['125', 'textsize.largest']];   // [value, strings key]
  function syncSizeRadios(v) {   // the text-size segment on the About page
    var radios = document.querySelectorAll('input[name="aboutTextSize"]');
    for (var i = 0; i < radios.length; i++) radios[i].checked = radios[i].value === v;
  }
  function applyTextSize(v) {
    var ok = TEXT_SIZES.some(function (z) { return z[0] === v; });
    document.documentElement.style.fontSize = ok && v !== '100' ? v + '%' : '';
    setTopVar();
  }
  (function () {
    var btn = document.getElementById('textSizeBtn');
    if (!btn) return;
    var panel = document.createElement('div');
    panel.className = 'text-size-panel'; panel.id = 'textSizePanel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', t('textsize.title'));
    document.body.appendChild(panel);
    function build() {
      var cur = String(store.get('textSize', '100'));
      var th = document.documentElement.getAttribute('data-theme') || 'auto';
      panel.setAttribute('aria-label', t('display.title'));
      panel.innerHTML = '<div class="sheet__grip" aria-hidden="true"></div><div class="sheet__head"><h2 class="sheet__title">' + esc(t('display.title')) + '</h2><button type="button" class="btn sheet__done" data-close-panel>' + esc(t('display.done')) + '</button></div>' +
        '<p class="text-size-panel__title">' + esc(t('textsize.title')) + '</p><div class="seg">' + TEXT_SIZES.map(function (z, i) {
        return '<label><input type="radio" name="textSize" value="' + z[0] + '"' + (cur === z[0] ? ' checked' : '') + '><span style="font-size:' + (0.82 + i * 0.1).toFixed(2) + 'rem">' + esc(t(z[1])) + '</span></label>';
      }).join('') + '</div>' +
        '<p class="text-size-panel__title">' + esc(t('theme.title')) + '</p><div class="seg">' + ['auto', 'light', 'dark'].map(function (m) {
        return '<label><input type="radio" name="panelTheme" value="' + m + '"' + (th === m ? ' checked' : '') + '><span>' + esc(t('theme.' + m)) + '</span></label>';
      }).join('') + '</div>' + secNavSeg() + (window.Skins ? Skins.pickerHTML(t('skin.title')) : '');
    }
    /* Section list (Read pages): beside the text on wide landscape screens, or the drop-down bar. Offered only where the choice applies. */
    function secNavSeg() {
      if (!window.matchMedia || !window.matchMedia('(min-width:1000px) and (orientation:landscape),(min-width:1280px)').matches) return '';
      var sn = store.get('secNav', 'side') === 'bar' ? 'bar' : 'side';
      return '<p class="text-size-panel__title">' + esc(t('secnav.title')) + '</p><div class="seg">' + ['side', 'bar'].map(function (m) {
        return '<label><input type="radio" name="secNav" value="' + m + '"' + (sn === m ? ' checked' : '') + '><span>' + esc(t('secnav.' + m)) + '</span></label>';
      }).join('') + '</div>';
    }
    function open() { build(); panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); var f = panel.querySelector('input:checked'); if (f) f.focus(); }
    function close() { if (panel.hidden) return; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); if (panel.hidden) open(); else close(); });
    panel.addEventListener('click', function (e) { if (e.target.closest('[data-close-panel]')) { close(); btn.focus(); } });
    window.openDisplayPanel = function () { setTimeout(open, 0); };
    panel.addEventListener('change', function (e) {
      if (e.target.name === 'skin' && window.Skins) Skins.set(e.target.value);
      if (e.target.name === 'panelTheme') setTheme(e.target.value);
      if (e.target.name === 'secNav') { if (e.target.value === 'bar') store.set('secNav', 'bar'); else store.del('secNav'); applySecNav(); route({ keepScroll: true }); }
      if (e.target.name === 'textSize') { store.set('textSize', e.target.value); applyTextSize(e.target.value); syncSizeRadios(e.target.value); }
    });
    document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== btn && !btn.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
    window.addEventListener('hashchange', close);
  })();

  /* ===== In-app back/forward buttons (index-stamped history) ===== */
  var HIST_KEY = PREFIX + 'hist';
  var hist = (function () { try { return JSON.parse(sessionStorage.getItem(HIST_KEY)) || { cur: 0, max: 0 }; } catch (e) { return { cur: 0, max: 0 }; } })();
  function saveHist() { try { sessionStorage.setItem(HIST_KEY, JSON.stringify(hist)); } catch (e) {} }
  function stamp(i) { try { history.replaceState({ spIdx: i }, ''); } catch (e) {} }
  function syncHist() {
    var st = history.state;
    if (st && typeof st.spIdx === 'number') {
      hist.cur = st.spIdx;
      if (hist.cur > hist.max) hist.max = hist.cur;
    } else {
      hist.cur = hist.cur + 1;     // a new page: anything that was ahead is discarded
      hist.max = hist.cur;
      stamp(hist.cur);
    }
    saveHist(); paintHist();
  }
  function paintHist() {
    var b = document.getElementById('nav-back'), f = document.getElementById('nav-fwd');
    if (b) b.disabled = hist.cur <= 0;
    if (f) f.disabled = hist.cur >= hist.max;
  }
  (function initHist() {
    var st = history.state;
    if (st && typeof st.spIdx === 'number') { hist.cur = st.spIdx; if (hist.max < hist.cur) hist.max = hist.cur; }
    else { hist = { cur: 0, max: 0 }; stamp(0); }
    saveHist(); paintHist();
    var b = document.getElementById('nav-back'), f = document.getElementById('nav-fwd');
    if (b) b.addEventListener('click', function () { if (!b.disabled) history.back(); });
    if (f) f.addEventListener('click', function () { if (!f.disabled) history.forward(); });
  })();

  /* Alt+Left / Alt+Right (ignores typing in fields and other modifiers) */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (e.altKey && !typing && !e.ctrlKey && !e.metaKey && !e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      if (e.key === 'ArrowLeft') history.back(); else history.forward();
    }
  });

  /* ===== Scroll restoration (only on back/forward, not on ordinary link clicks) ===== */
  var scrollMemo = {}, scrollKey = location.hash || '#/', fromHistory = false, scrollPending = false;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('scroll', function () {
    if (scrollPending) return;
    scrollPending = true;
    setTimeout(function () { scrollPending = false; scrollMemo[scrollKey] = window.scrollY; }, 120);
  }, { passive: true });
  window.addEventListener('popstate', function (e) { fromHistory = !!(e.state && typeof e.state.spIdx === 'number'); });

  /* ===== Menu: docked sidebar on desktop, drawer on phones/tablets ===== */
  function isDrawerMode() { return window.matchMedia('(max-width: 1099px)').matches; }
  function setMenuExpanded(v) { [menuBtn, tabMenu].forEach(function (b) { if (b) b.setAttribute('aria-expanded', v ? 'true' : 'false'); }); }
  function openDrawer() {
    if (!isDrawerMode()) return;
    document.body.classList.add('drawer-open');
    backdrop.hidden = false;
    setMenuExpanded(true);
    var target = sidenav.querySelector('.sidenav__close');
    setTimeout(function () { if (target) target.focus(); }, 60);
  }
  function closeDrawer() {
    if (!document.body.classList.contains('drawer-open')) return;
    document.body.classList.remove('drawer-open');
    backdrop.hidden = true;
    setMenuExpanded(false);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { openDrawer(); });
  if (tabMenu) tabMenu.addEventListener('click', function () { if (document.body.classList.contains('drawer-open')) closeDrawer(); else openDrawer(); });
  document.getElementById('nav-close').addEventListener('click', function () { closeDrawer(); if (menuBtn) menuBtn.focus(); });
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) { closeDrawer(); if (menuBtn) menuBtn.focus(); } });
  sidenav.addEventListener('click', function (e) {
    var m = e.target.closest('[data-more]');
    if (!m) return;
    closeDrawer();
    if (m.getAttribute('data-more') === 'display' && window.openDisplayPanel) window.openDisplayPanel();
    if (m.getAttribute('data-more') === 'backup') { var bk = document.getElementById('backup'); if (bk) bk.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
  sidenav.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && a.getAttribute('href') === location.hash) closeDrawer(); });
  /* ---------- Sidebar button: three views on iPad and desktop ----------
     Wide screens (sidebar docked, 1100px and up): sidebar shown -> sidebar hidden -> full screen -> shown.
     Tablets (721-1099px, where the sidebar is a drawer): normal -> full screen -> normal.
     Full screen hides the top bar, sidebar, bottom tabs and chapter contents rail so only the page shows.
     A small floating button in the top-right corner (or Esc) brings everything back, out of the way of
     the page's own buttons. Full screen is never remembered across reloads: the app
     always opens with its navigation in place. */
  var viewRoot = document.documentElement;
  var collapseBtn = document.getElementById('collapse-btn');
  var wideNav = window.matchMedia('(min-width: 1100px)');
  var ICON_PANEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 5v14" stroke="currentColor" stroke-width="2"/></svg>';
  var ICON_EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_SHRINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var focusExit = document.createElement('button');
  focusExit.type = 'button'; focusExit.className = 'focus-exit'; focusExit.id = 'focus-exit'; focusExit.hidden = true;
  focusExit.innerHTML = ICON_SHRINK;
  document.body.appendChild(focusExit);
  var collapsedBeforeFocus = false, focusIdle = null;
  function inFocus() { return viewRoot.classList.contains('focus-mode'); }
  function nextView() {
    if (inFocus()) return 'show';
    if (wideNav.matches && !viewRoot.classList.contains('nav-collapsed')) return 'hide';
    return 'focus';
  }
  function labelCollapse() {
    var n = nextView(), key = n === 'hide' ? 'sidebar.hide' : n === 'focus' ? 'sidebar.focus' : 'sidebar.show';
    collapseBtn.setAttribute('aria-label', t(key));
    collapseBtn.setAttribute('title', t(key));
    collapseBtn.setAttribute('aria-expanded', String(!viewRoot.classList.contains('nav-collapsed') && !inFocus()));
    collapseBtn.innerHTML = n === 'hide' ? ICON_PANEL : ICON_EXPAND;
    focusExit.setAttribute('aria-label', t('focus.exit'));
    focusExit.setAttribute('title', t('focus.exit') + ' (Esc)');
  }
  function topPx() { return parseFloat(viewRoot.style.getPropertyValue('--top')) || 0; }
  /* Keep the line you were reading in the same place while the bars come and go. */
  function keepPlace(change) {
    var main = document.getElementById('main') || document.body, el = null, before = 0, gap = 0;
    if (window.scrollY > 0) {
      var r = main.getBoundingClientRect(), y0 = topPx();
      el = document.elementFromPoint(Math.min(Math.max(r.left + r.width / 2, 1), window.innerWidth - 1), y0 + 12);
      if (el && el.closest('.topbar, .sidenav, .focus-exit, .tabbar')) el = null;
      if (el) { before = el.getBoundingClientRect().top; gap = before - y0; }
    }
    change();
    if (el && el.isConnected) {
      var diff = el.getBoundingClientRect().top - (topPx() + gap);
      if (Math.abs(diff) > 1) window.scrollTo({ top: window.scrollY + diff, behavior: 'instant' });
    }
  }
  var standaloneApp = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function enterBrowserFullscreen() {   // also hides the browser's own bars where the browser allows it
    if (standaloneApp || fsElement()) return;
    var go = viewRoot.requestFullscreen || viewRoot.webkitRequestFullscreen;
    if (!go) return;
    try { var p = go.call(viewRoot); if (p && p.catch) p.catch(function () {}); } catch (e) { /* not allowed here: in-app full screen still works */ }
  }
  function leaveBrowserFullscreen() {
    if (!fsElement()) return;
    var stop = document.exitFullscreen || document.webkitExitFullscreen;
    try { var p = stop.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) { /* already left */ }
  }
  function wakeExit() {
    if (!inFocus()) return;
    focusExit.classList.remove('is-idle');
    clearTimeout(focusIdle);
    focusIdle = setTimeout(function () { focusExit.classList.add('is-idle'); }, 2500);
  }
  function setNavView(v) {
    keepPlace(function () {
      if (v === 'focus') {
        if (document.body.classList.contains('drawer-open') && typeof closeDrawer === 'function') closeDrawer();
        collapsedBeforeFocus = viewRoot.classList.contains('nav-collapsed');
        viewRoot.classList.add('focus-mode', 'nav-collapsed');
        focusExit.hidden = false;
      } else {
        var collapsed = v === 'hidden' || (v === 'restore' && collapsedBeforeFocus);
        viewRoot.classList.remove('focus-mode');
        viewRoot.classList.toggle('nav-collapsed', collapsed);
        store.set('navCollapsed', collapsed);
        focusExit.hidden = true;
        focusExit.classList.remove('is-idle');
      }
      setTopVar();
    });
    if (v === 'focus') { enterBrowserFullscreen(); wakeExit(); } else leaveBrowserFullscreen();
    labelCollapse();
  }
  /* Leaving full screen: back to "sidebar shown" on wide screens (end of the cycle); elsewhere, as it was. */
  function exitFocus() { setNavView(wideNav.matches ? 'shown' : 'restore'); }
  collapseBtn.addEventListener('click', function () {
    var n = nextView();
    setNavView(n === 'hide' ? 'hidden' : n === 'focus' ? 'focus' : 'shown');
  });
  focusExit.addEventListener('click', function () { exitFocus(); collapseBtn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !inFocus() || document.body.matches('.drawer-open, .presenting, .is-teaching') || document.querySelector('dialog[open]')) return;
    exitFocus(); collapseBtn.focus();
  });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (!fsElement() && inFocus()) exitFocus(); });   // browser's own Esc / X
  });
  ['mousemove', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, wakeExit, { passive: true }); });
  if (wideNav.addEventListener) wideNav.addEventListener('change', labelCollapse); else if (wideNav.addListener) wideNav.addListener(labelCollapse);
  labelCollapse();
  /* Keyboard: Ctrl/Cmd+\ presses the sidebar button (shown -> hidden -> full screen -> shown). */
  document.addEventListener('keydown', function (e) {
    if (e.key !== '\\' || !(e.ctrlKey || e.metaKey) || e.altKey) return;
    if (inFocus()) { e.preventDefault(); exitFocus(); }
    else if (collapseBtn.offsetParent !== null) { e.preventDefault(); collapseBtn.click(); }
  });

  /* APP_LINKS minus this app's own entry (matched on the repo slug at the end of the URL). Menu only: never tiles, search or tabs. */
  function otherApps() {
    if (!window.SHOW_OTHER_APPS) return [];   // off until she is ready to interlink the apps (data/app-meta.js)
    var me = String(META.repo || '').toLowerCase();
    return APP_LINKS.filter(function (a) {
      if (!a || !a.name || !/^https?:\/\//i.test(String(a.href || ''))) return false;
      var slug = String(a.href).replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop().toLowerCase();
      return !me || slug !== me;
    });
  }
  function currentKey() { var p = parts(); return p.length ? p[0] : 'home'; }
  function buildNav() {
    var cur = location.hash || '#/';
    if (cur === '#') cur = '#/';
    var groups = [], byName = {};
    NAV.forEach(function (n) {
      var g = n.group || 'Menu';
      if (!byName[g]) { byName[g] = { label: g, items: [] }; groups.push(byName[g]); }
      byName[g].items.push(n);
    });
    var html = groups.map(function (g) {
      return '<div class="nav-group"><div class="nav-label">' + esc(NAV_GROUPS[g.label] ? t(NAV_GROUPS[g.label]) : optLabel('nav.g.' + String(g.label).toLowerCase(), g.label)) + '</div><ul>' + g.items.map(function (n) {
        var active = n.href === cur;
        return '<li><a class="nav-item' + (active ? ' is-active' : '') + '" href="' + esc(n.href) + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(n.icon) + '<span>' + esc(navLabel(n)) + '</span>' +
          (n.badge ? '<span class="badge" data-badge="' + esc(n.badge) + '" hidden></span>' : '') + '</a></li>';
      }).join('') + '</ul></div>';
    }).join('');
    var others = otherApps();
    if (others.length) {
      html += '<div class="nav-group"><div class="nav-label">' + esc(t('nav.otherApps')) + '</div><ul>' + others.map(function (a) {
        return '<li><a class="nav-item" href="' + esc(a.href) + '" target="_blank" rel="noopener">' + icon('external') + '<span>' + esc(a.name) + '</span><span class="sr-only"> ' + esc(t('nav.newTab')) + '</span></a></li>';
      }).join('') + '</ul></div>';
    }
    html += '<div class="nav-group nav-group--more"><ul>' +
      '<li><button type="button" class="nav-item" data-more="display"><span class="nav-item__aa" aria-hidden="true">A<small>A</small></span><span>' + esc(t('more.display')) + '</span></button></li>' +
      (window.IsabellaVoice ? '<li><button type="button" class="nav-item" data-more="voice">' + icon('speak') + '<span>' + esc(t('more.voice')) + '</span></button></li>' : '') +
      '<li><button type="button" class="nav-item" data-more="backup"><svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0l-4-4m4 4l4-4M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + esc(t('more.backup')) + '</span></button></li>' +
      '</ul></div>';
    document.getElementById('sidenav-body').innerHTML = html;
    var tabs = document.querySelectorAll('.tabbar [data-tab]');
    var key = currentKey();
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === key;
      if (tabs[i].tagName === 'A') { tabs[i].classList.toggle('is-active', on); if (on) tabs[i].setAttribute('aria-current', 'page'); else tabs[i].removeAttribute('aria-current'); }
    }
  }

  /* ===== What's new: unseen badge keyed on the version string ===== */
  function latestNewsVersion() { return CHANGELOG.length ? String(CHANGELOG[0].version) : ''; }
  function seenNewsVersion() {
    var s = store.get('seenNews', null);
    if (s == null) { s = latestNewsVersion(); store.set('seenNews', s); }   // brand-new visitors start up to date
    return s;
  }
  function unseenNews() {
    var seen = seenNewsVersion(), out = [];
    for (var i = 0; i < CHANGELOG.length; i++) {
      if (String(CHANGELOG[i].version) === seen) return out;
      out.push(CHANGELOG[i]);
    }
    return out;
  }
  function updateNavBadges() {
    var n = unseenNews().length;
    var els = document.querySelectorAll('[data-badge="news"]');
    for (var i = 0; i < els.length; i++) { els[i].textContent = n; els[i].hidden = !n; }
    var d = typeof dueCount === 'function' && SRS ? dueCount() : 0, dl = document.querySelectorAll('[data-badge="due"]');
    for (var j = 0; j < dl.length; j++) { dl[j].textContent = d; dl[j].hidden = !d; }
  }

  /* ===== Search ===== */
  var sugIndex = -1, sugTimer = null, searchKind = '';
  function terms(q) { return String(q).toLowerCase().replace(/[^\p{L}\p{N}\-\s.]/gu, ' ').split(/\s+/).filter(function (t) { return t.length > 0; }); }
  function runSearch(q) {
    var ts = terms(q);
    if (!ts.length) return [];
    var out = [];
    shellIndex().concat(window.HowTo ? HowTo.searchEntries().map(function (e) { e.kind = 'Guide'; return e; }) : [], SEARCH_INDEX).forEach(function (e) {
      var t = String(e.title || '').toLowerCase(), x = String(e.text || '').toLowerCase(), score = 0, ok = true;
      ts.forEach(function (w) {
        var iT = t.indexOf(w), iX = x.indexOf(w);
        if (iT < 0 && iX < 0) { ok = false; return; }
        if (iT >= 0) score += iT === 0 ? 6 : 4;
        if (iX >= 0) score += 1;
      });
      if (ok) out.push({ e: e, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.map(function (r) { return r.e; });
  }
  function highlight(text, ts) {
    text = String(text == null ? '' : text);
    if (!ts.length) return esc(text);
    var re = new RegExp('(' + ts.map(escRe).join('|') + ')', 'gi');
    return text.split(re).map(function (seg, i) { return i % 2 ? '<mark>' + esc(seg) + '</mark>' : esc(seg); }).join('');
  }
  function snippet(text, ts, len) {
    text = String(text || '');
    if (text.length <= len) return text;
    var low = text.toLowerCase(), at = -1;
    for (var i = 0; i < ts.length && at < 0; i++) at = low.indexOf(ts[i]);
    var start = Math.max(0, (at < 0 ? 0 : at) - 40);
    return (start > 0 ? '…' : '') + text.slice(start, start + len) + (start + len < text.length ? '…' : '');
  }
  function openSuggest(q) {
    q = String(q || '').trim();
    if (!q) { closeSuggest(); return; }
    var ts = terms(q), res = runSearch(q), shown = res.slice(0, 6);
    sugIndex = -1;
    qInput.removeAttribute('aria-activedescendant');
    if (!shown.length) {
      suggestBox.innerHTML = '<div class="suggest__empty">' + esc(tf('search.noMatches', { q: q })) + '</div>';
    } else {
      suggestBox.innerHTML = shown.map(function (e, i) {
        return '<a class="suggest__item" role="option" id="sug-' + i + '" href="' + esc(e.href) + '" aria-selected="false"><span class="suggest__meta"><span class="kind">' + esc(e.kind || '') + '</span><span>' + highlight(e.title, ts) + '</span></span><span class="suggest__text">' + highlight(snippet(e.text, ts, 140), ts) + '</span></a>';
      }).join('') + '<a class="suggest__item suggest__all" role="option" id="sug-all" href="#/search/' + encodeURIComponent(q) + '" aria-selected="false">' + esc(tf(res.length === 1 ? 'search.seeAll1' : 'search.seeAllN', { n: res.length })) + '</a>';
    }
    suggestBox.hidden = false;
    qInput.setAttribute('aria-expanded', 'true');
  }
  function closeSuggest() {
    if (!suggestBox) return;
    suggestBox.hidden = true; sugIndex = -1;
    qInput.setAttribute('aria-expanded', 'false');
    qInput.removeAttribute('aria-activedescendant');
  }
  function moveSug(d) {
    var items = suggestBox.querySelectorAll('.suggest__item');
    if (!items.length) return;
    sugIndex = (sugIndex + d + items.length) % items.length;
    items.forEach(function (it, i) { it.setAttribute('aria-selected', String(i === sugIndex)); });
    qInput.setAttribute('aria-activedescendant', items[sugIndex].id);
    items[sugIndex].scrollIntoView({ block: 'nearest' });
  }
  qInput.addEventListener('input', function () {
    clearTimeout(sugTimer);
    sugTimer = setTimeout(function () { openSuggest(qInput.value); }, 110);
  });
  qInput.addEventListener('focus', function () { if (qInput.value.trim()) openSuggest(qInput.value); });
  qInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (suggestBox.hidden) openSuggest(qInput.value); moveSug(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSug(-1); }
    else if (e.key === 'Escape') { closeSuggest(); qInput.blur(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      var items = suggestBox.querySelectorAll('.suggest__item');
      var target = sugIndex > -1 && items[sugIndex] ? items[sugIndex].getAttribute('href') : (qInput.value.trim() ? '#/search/' + encodeURIComponent(qInput.value.trim()) : null);
      closeSuggest();
      if (target) { if (location.hash === target) route(); else location.hash = target; qInput.blur(); }
    }
  });
  suggestBox.addEventListener('mousedown', function (e) { e.preventDefault(); });
  /* Phones: the search field lives behind the top bar's search icon and opens full screen */
  function isPhone() { return window.matchMedia('(max-width: 720px)').matches; }
  function openSearch() { document.body.classList.add('search-open'); qInput.focus(); if (qInput.value.trim()) openSuggest(qInput.value); }
  function closeSearch() { document.body.classList.remove('search-open'); closeSuggest(); }
  window.openSearch = function () { if (inFocus()) exitFocus(); if (isPhone()) openSearch(); else { qInput.focus(); qInput.select(); } };
  var searchBtn = document.getElementById('search-btn'), searchCancel = document.getElementById('search-cancel');
  if (searchBtn) searchBtn.addEventListener('click', function () { openSearch(); });
  if (searchCancel) searchCancel.addEventListener('click', function () { qInput.value = ''; closeSearch(); if (searchBtn) searchBtn.focus(); });
  qInput.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('search-open')) closeSearch(); });
  window.addEventListener('hashchange', function () { if (document.body.classList.contains('search-open')) closeSearch(); });
  qInput.addEventListener('blur', function () { setTimeout(closeSuggest, 120); });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !(e.target.matches && e.target.matches('input, textarea, select'))) { e.preventDefault(); window.openSearch(); qInput.select(); }
  });

  /* ===== Views ===== */
  var VIEWS = {};
  VIEWS['how-to-use'] = function (id) { return HowTo.page(id); };   // js/tour.js + data/howto.js
  var AFTER = {};      // optional: AFTER.myScreen = function (arg) { ...wire events after render... }
  var TITLES = { home: '' };   // key -> page title (the shell's own titles come from SHELL_TITLES)
  var SHELL_TITLES = { 'whats-new': 'nav.whatsNew', about: 'nav.about', search: 'search.title' };

  /* Home: eyebrow + headline, search field, optional Resume card, hub tiles, one What's-new line.
     Resume: define window.RESUME = function () { return { href, title, meta } or null; } in your screens section
     (e.g. the last unfinished draft or chapter). Tile status line: give a NAV entry meta: 'text' or meta: function () { return 'text'; }.
     A NAV entry with soon: true renders as a dashed "coming" tile. */
  function crumb(href, label) { return '<p class="crumb"><a href="' + href + '">' + icon('back', 'crumb__ico') + esc(label) + '</a></p>'; }
  VIEWS.home = function () {
    var tiles = NAV.filter(function (n) { return n.tile !== false && n.href !== '#/'; });
    var latest = CHANGELOG[0], unseen = unseenNews().length;
    var resume = typeof window.RESUME === 'function' ? window.RESUME() : null;
    function meta(n) { var m = typeof n.meta === 'function' ? n.meta() : n.meta; return m ? '<span class="hub__m">' + esc(m) + '</span>' : ''; }
    return '<div class="wrap home2">' +
      '<div class="home2__head"><p class="home2__eyebrow">' + esc(META.tagline || '') + '</p><h1 class="home2__h">Every major personality theory, one chapter at a time: read, drill, and compare the theorists.</h1></div>' +
      '<button type="button" class="home2__search" data-open-search><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>' + esc(t('search.placeholder')) + '</span></button>' +
      (resume ? '<a class="resume" href="' + esc(resume.href) + '"><span class="resume__ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="resume__body"><span class="resume__k">' + esc(t('home.resume')) + '</span><span class="resume__t">' + esc(resume.title) + '</span>' + (resume.meta ? '<span class="resume__m">' + esc(resume.meta) + '</span>' : '') + '</span>' + icon('chevron', 'resume__go') + '</a>' : '') +
      (typeof window.HOME_EXTRA === 'function' ? window.HOME_EXTRA() : '') +
      (tiles.length
        ? '<div class="hubs">' + tiles.map(function (n) {
            return '<a class="hub' + (n.soon ? ' hub--soon' : '') + '" href="' + esc(n.href) + '">' + icon(n.soon ? 'clock' : n.icon, 'hub__ico') + '<span class="hub__t">' + esc(navLabel(n)) + '</span>' + meta(n) + '</a>';
          }).join('') + '</div>'
        : '<div class="empty"><h2>' + esc(t('home.emptyTitle')) + '</h2><p>' + esc(t('home.emptyText')) + '</p></div>') +
      (latest ? '<a class="home2__news" href="#/whats-new">' + (unseen ? '<span class="home2__dot" aria-hidden="true"></span>' : '') + '<span>' + esc(tf('home.newIn', { version: latest.version, title: latest.title })) + '</span><span class="home2__see">' + esc(t('home.see')) + '</span></a>' : '') +
    '</div>';
  };
  AFTER.home = function () {
    var b = document.querySelector('[data-open-search]');
    if (b) b.addEventListener('click', function () { if (window.openSearch) window.openSearch(); });
  };

  VIEWS['whats-new'] = function () {
    var unseen = {};
    unseenNews().forEach(function (e) { unseen[String(e.version)] = true; });
    var html = '<div class="wrap page news"><header class="page__head"><h1>' + esc(t('nav.whatsNew')) + '</h1><p>' + esc(t('news.intro1')) + '<span class="news__new">' + esc(t('news.new')) + '</span>' + esc(t('news.intro2')) + '</p></header>' +
      CHANGELOG.map(function (e) {
        var isNew = !!unseen[String(e.version)];
        return '<article class="news__entry' + (isNew ? ' is-new' : '') + '"><div class="news__date"><time datetime="' + esc(e.date) + '">' + esc(fmtDate(e.date)) + '</time><span class="news__ver">' + esc(tf('news.version', { v: e.version })) + '</span>' + (isNew ? '<span class="news__new">' + esc(t('news.new')) + '</span>' : '') + '</div>' +
          '<div class="news__body"><h2>' + esc(e.title) + '</h2>' + (e.summary ? '<p>' + esc(e.summary) + '</p>' : '') + '<ul>' +
          (e.items || []).map(function (it) {
            var ty = String(it.type || 'feature'), tyLabel = t('news.type.' + ty);
            if (tyLabel === 'news.type.' + ty) tyLabel = ty.charAt(0).toUpperCase() + ty.slice(1);
            return '<li><span class="news__type news__type--' + esc(ty) + '">' + esc(tyLabel) + '</span><span class="news__text">' + esc(it.text) + (it.href ? ' <a href="' + esc(it.href) + '">' + esc(t('news.open')) + '</a>' : '') + '</span></li>';
          }).join('') + '</ul></div></article>';
      }).join('') +
      '<p class="news__note">' + esc(t('news.note')) + '<a href="mailto:isaymotion@gmail.com">isaymotion@gmail.com</a>.</p></div>';
    store.set('seenNews', latestNewsVersion());   // opening the page marks everything as seen
    return html;
  };

  function segGroup(name, label, opts, cur) {   // opts: [[value, label], ...]; radios inside the shared .seg control
    return '<fieldset class="setting"><legend>' + esc(label) + '</legend><div class="seg">' + opts.map(function (o) {
      return '<label><input type="radio" name="' + esc(name) + '" value="' + esc(o[0]) + '"' + (cur === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  VIEWS.about = function () {
    var sizes = TEXT_SIZES.map(function (z) { return [z[0], t(z[1])]; });
    return '<div class="wrap page"><header class="page__head"><h1>' + esc(t('nav.about')) + '</h1><p>' + esc(META.tagline || '') + '</p></header>' +
      '<div class="prose"><p><strong>' + esc(APP_NAME) + '</strong> · ' + esc(t('about.version')) + ' ' + esc(META.version || '') + '</p><p>' + esc(ATTRIBUTION) + '</p></div>' +
      '<h2>' + esc(t('about.settings')) + '</h2><div class="card">' +
        segGroup('lang', t('about.language'), [['en', t('about.langEn')], ['tl', t('about.langTl')]], lang) +
        segGroup('theme', t('theme.title'), [['auto', t('theme.auto')], ['light', t('theme.light')], ['dark', t('theme.dark')]], getTheme()) +
        segGroup('aboutTextSize', t('textsize.title'), sizes, String(store.get('textSize', '100'))) +
        (window.Skins ? Skins.pickerHTML(t('skin.title')) : '') +
      '</div>' +
      '<h2>' + esc(t('about.tips')) + '</h2><div class="card"><ul class="prose" style="margin:0;padding-left:1.2em">' +
        [1, 2, 3, 4, 5].map(function (i) { return '<li>' + rich(t('about.tip' + i)) + '</li>'; }).join('') +
      '</ul></div></div>';
  };

  VIEWS.search = function (q) {
    q = String(q || '');
    var ts = terms(q), res = runSearch(q);
    var kinds = [];
    res.forEach(function (e) { var k = e.kind || ''; if (k && kinds.indexOf(k) < 0) kinds.push(k); });
    if (searchKind && kinds.indexOf(searchKind) < 0) searchKind = '';
    var shown = searchKind ? res.filter(function (e) { return e.kind === searchKind; }) : res;
    return '<div class="wrap page search-page"><header class="page__head"><h1>' + esc(t('search.title')) + '</h1><p>' +
        esc(q ? tf(shown.length === 1 ? 'search.count1' : 'search.countN', { n: shown.length, q: q }) : t('search.prompt')) + '</p></header>' +
      (kinds.length > 1 ? '<div class="filters" role="group" aria-label="' + esc(t('search.filterBy')) + '"><button type="button" class="filter" data-kind="" aria-pressed="' + (!searchKind) + '">' + esc(t('search.all')) + '</button>' +
        kinds.map(function (k) { return '<button type="button" class="filter" data-kind="' + esc(k) + '" aria-pressed="' + (searchKind === k) + '">' + esc(k) + '</button>'; }).join('') + '</div>' : '') +
      (shown.length
        ? '<div class="results">' + shown.map(function (e) {
            return '<div class="result"><a href="' + esc(e.href) + '"><span class="result__meta"><span class="kind">' + esc(e.kind || '') + '</span></span><span class="result__title">' + highlight(e.title, ts) + '</span><span class="result__text">' + highlight(snippet(e.text, ts, 220), ts) + '</span></a></div>';
          }).join('') + '</div>'
        : (q ? '<div class="empty"><h2>' + esc(t('search.noneTitle')) + '</h2><p>' + esc(t('search.noneText')) + '</p></div>' : ''))
      + '</div>';
  };
  AFTER.search = function (q) { if (qInput && document.activeElement !== qInput) qInput.value = q || ''; };

  function missingView() {
    return '<div class="wrap page"><div class="empty"><h2>' + esc(t('notfound.title')) + '</h2><p>' + esc(t('notfound.text')) + '</p><p><a class="btn btn--solid" href="#/">' + esc(t('notfound.home')) + '</a></p></div></div>';
  }

  /* ===== APP VIEWS: add your screens here =====
     1. Add a function to VIEWS that returns an HTML string:   VIEWS.birthdays = function (arg) { return '<div class="wrap page">...</div>'; };
        (arg = the part of the hash after the screen name, e.g. #/birthdays/march -> 'march'.) Use esc() on all data.
     2. Add one entry to NAV above (label, href '#/birthdays', icon key from ICONS, group).
     3. Optional: add rows to SEARCH_INDEX, an entry to TITLES, and AFTER.birthdays = function () { ... } to wire events.
     The Example screen below shows the reusable classes from css/app.css. Delete it when you no longer need it. */
  /* ===================================================================================================
     STUDY FEATURES (Personality Theories Trainer)
     Data: data/book.js (BOOK), data/glossary.js (GLOSSARY), data/chNN.js (CH[n]).
     Routes: #/chapters  #/ch/N[/tab[/id]]  #/review  #/quiz  #/hy  #/compare  #/theorists  #/theorist/N
             #/compass  #/scorecard  #/match  #/alike  #/diagrams  #/trainers  #/cases  #/glossary[/letter]
     =================================================================================================== */
  var BOOK = window.BOOK || { CHAPTERS: [], PERSPECTIVES: [], HUMANITY: [], CRITERIA: [], PARTS: {} };
  var CH = window.CH || {};
  var GLOSSARY = window.GLOSSARY || [];
  function nop() { return ''; }
  /* Hooks filled in by js/tools.js (study tools). Each returns an HTML string or nothing. */
  var EXT = { verdict: nop, missedLink: nop, answered: nop, active: nop, sec: nop, chActions: nop, hyActions: nop, afterCh: nop, home: nop, compare: nop, theorist: nop, readEnd: nop };
  function readyChapters() { return BOOK.CHAPTERS.filter(function (c) { return c.status === 'ready' && CH[c.n]; }); }
  function chMeta(n) { n = +n; for (var i = 0; i < BOOK.CHAPTERS.length; i++) if (BOOK.CHAPTERS[i].n === n) return BOOK.CHAPTERS[i]; return null; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }

  /* ----- Rich text: **bold**, *italic*, [[term]] / [[term|label]] tap-to-define ----- */
  function richText(s) {
    return esc(s)
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, function (m, k, l) { return '<button type="button" class="term" data-term="' + k + '">' + l + '</button>'; })
      .replace(/\[\[([^\]]+)\]\]/g, function (m, k) { return '<button type="button" class="term" data-term="' + k + '">' + k + '</button>'; })
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
  }
  function plainText(s) { return String(s || '').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/\*\*?/g, ''); }

  /* ----- Term lookup: chapter terms first, then the book glossary ----- */
  var GLOSS_BY = {};
  GLOSSARY.forEach(function (g) { var k = g.term.toLowerCase(); (GLOSS_BY[k] = GLOSS_BY[k] || []).push(g); });
  function lookupTerm(key) {
    var k = String(key || '').toLowerCase().trim(), out = [];
    readyChapters().forEach(function (c) { var tm = CH[c.n].terms || {}; if (has(tm, k)) out.push({ term: k, who: '', def: tm[k], src: 'Ch. ' + c.n }); });
    var cands = [k, k.replace(/s$/, ''), k.replace(/ies$/, 'y')];
    for (var i = 0; i < cands.length && !out.length; i++) if (GLOSS_BY[cands[i]]) GLOSS_BY[cands[i]].forEach(function (g) { out.push({ term: g.term, who: g.who, def: g.def, src: 'Glossary' }); });
    if (!out.length && GLOSS_BY[k.replace(/s$/, '')]) GLOSS_BY[k.replace(/s$/, '')].forEach(function (g) { out.push({ term: g.term, who: g.who, def: g.def, src: 'Glossary' }); });
    return out;
  }
  var termPop = document.createElement('div');
  termPop.className = 'termpop'; termPop.hidden = true; termPop.setAttribute('role', 'dialog'); termPop.setAttribute('aria-label', 'Definition');
  document.body.appendChild(termPop);
  var termOpener = null;
  function openTerm(key, opener) {
    var hits = lookupTerm(key);
    termOpener = opener || null;
    termPop.innerHTML = '<div class="sheet__grip" aria-hidden="true"></div><div class="termpop__head"><h2 class="termpop__t">' + esc(key) + '</h2><button type="button" class="btn sheet__done" data-close-term>Done</button></div>' +
      (hits.length ? hits.map(function (h) { return '<p class="termpop__d">' + (h.who ? '<span class="termpop__who">' + esc(h.who) + '</span> ' : '') + esc(h.def) + '</p><p class="termpop__src">' + esc(h.src) + '</p>'; }).join('')
        : '<p class="termpop__d">Not in the glossary yet.</p>') +
      '<p><a class="link-btn" href="#/glossary/' + encodeURIComponent(key.charAt(0).toUpperCase()) + '">Open glossary</a></p>';
    termPop.hidden = false;
    var d = termPop.querySelector('[data-close-term]'); if (d) d.focus();
  }
  function closeTerm() { if (termPop.hidden) return; termPop.hidden = true; if (termOpener && termOpener.focus) termOpener.focus(); termOpener = null; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button.term[data-term]') : null;
    if (b) { e.preventDefault(); openTerm(b.getAttribute('data-term'), b); return; }
    if (e.target.closest && e.target.closest('[data-close-term]')) { closeTerm(); return; }
    if (!termPop.hidden && !termPop.contains(e.target)) closeTerm();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeTerm(); });
  window.addEventListener('hashchange', function () { termPop.hidden = true; });

  /* ----- Progress store ----- */
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  var SRS = store.get('srs', {}) || {};
  function saveSRS() { store.set('srs', SRS); }
  function srsNext(s, g) {
    s = s || { i: 0, e: 2.5, r: 0, l: 0 };
    var e = s.e, i, r = s.r, l = s.l || 0;
    if (g === 1) { e = Math.max(1.3, e - 0.2); i = 0; r = 0; l++; }
    else if (g === 2) { e = Math.max(1.3, e - 0.15); i = r === 0 ? 1 : Math.max(s.i + 1, Math.round(s.i * 1.2)); r++; }
    else if (g === 3) { i = r === 0 ? 2 : r === 1 ? 5 : Math.max(s.i + 1, Math.round(s.i * e)); r++; }
    else { e = e + 0.15; i = r === 0 ? 4 : Math.max(s.i + 2, Math.round(s.i * e * 1.3)); r++; }
    return { i: i, e: Math.round(e * 100) / 100, r: r, l: l, d: today() + i };
  }
  function ivLabel(i) { return i === 0 ? 'Today' : i === 1 ? '1 day' : i < 30 ? i + ' days' : i < 365 ? Math.round(i / 30) + ' mo' : (i / 365).toFixed(1) + ' yr'; }
  function cardKey(n, c) { return 'ch' + n + '/' + c.id; }
  function cardStatus(key) { var s = SRS[key]; if (!s) return 'new'; if (s.d <= today()) return 'due'; return s.i >= 21 ? 'mastered' : 'learning'; }
  var NEW_PER_DAY = +store.get('newPerDay', 20) || 20;
  function newSeenToday() { var n = store.get('newToday', null); return n && n.day === today() ? n.n : 0; }
  function bumpNewSeen() { store.set('newToday', { day: today(), n: newSeenToday() + 1 }); }
  function rateCard(key, g) { EXT.active(); var wasNew = !SRS[key]; SRS[key] = srsNext(SRS[key], g); saveSRS(); if (wasNew) bumpNewSeen(); }
  function allCards(chs) {
    var out = [];
    (chs || readyChapters().map(function (c) { return c.n; })).forEach(function (n) { (CH[n] && CH[n].cards || []).forEach(function (c) { out.push({ key: cardKey(n, c), n: n, c: c }); }); });
    return out;
  }
  function dueCount(chs) { return allCards(chs).filter(function (x) { return cardStatus(x.key) === 'due'; }).length; }
  function readMap() { return store.get('read', {}) || {}; }
  function isRead(n, sid) { var m = readMap(); return !!(m['ch' + n] && m['ch' + n][sid]); }
  function setRead(n, sid, v) { var m = readMap(), k = 'ch' + n; m[k] = m[k] || {}; if (v) m[k][sid] = 1; else delete m[k][sid]; store.set('read', m); store.set('lastCh', n); EXT.active(); }
  function bestOf(kind, id) { var b = store.get('best', {}) || {}; return has(b, kind + ':' + id) ? b[kind + ':' + id] : null; }
  function saveBest(kind, id, pct) { var b = store.get('best', {}) || {}, k = kind + ':' + id; if (!has(b, k) || pct > b[k]) b[k] = pct; store.set('best', b); }
  function mistakes() { return store.get('mistakes', {}) || {}; }
  function addMistake(k) { var m = mistakes(); m[k] = (m[k] || 0) + 1; store.set('mistakes', m); }
  function clearMistake(k) { var m = mistakes(); if (has(m, k)) { delete m[k]; store.set('mistakes', m); } }
  function chProgress(n) {
    var d = CH[n]; if (!d) return 0;
    var secs = d.sections.length, read = d.sections.filter(function (s) { return isRead(n, s.id); }).length;
    var cards = allCards([n]), seen = cards.filter(function (x) { return !!SRS[x.key]; }).length;
    var q = bestOf('quiz', 'ch' + n) || 0;
    return Math.round(100 * (0.4 * read / Math.max(1, secs) + 0.3 * seen / Math.max(1, cards.length) + 0.3 * q / 100));
  }
  window.RESUME = function () {
    var rc = readyChapters(); if (!rc.length) return null;
    var n = store.get('lastCh', rc[0].n), c = chMeta(n) || rc[0];
    if (!CH[c.n]) c = rc[0];
    var p = chProgress(c.n);
    return { href: '#/ch/' + c.n, title: 'Chapter ' + c.n + ': ' + c.title, meta: p + '% done \u00b7 ' + plural(dueCount([c.n]), 'card') + ' due' };
  };

  /* ----- Small view helpers ----- */
  function meter(p) { return '<div class="meter__bar" role="img" aria-label="' + p + '% done"><span style="width:' + p + '%"></span></div>'; }
  function head(title, sub, back) { return '<div class="wrap page">' + (back ? crumb(back[0], back[1]) : '') + '<header class="page__head"><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</header>'; }
  function originalTag() { return '<span class="tag-orig" title="Written for this app to practise the book\u2019s concepts; not from the book">Original practice</span>'; }

  /* ===== Chapters ===== */
  VIEWS.chapters = function () {
    var parts = {};
    BOOK.CHAPTERS.forEach(function (c) { (parts[c.part] = parts[c.part] || []).push(c); });
    return head('Chapters', esc(BOOK.title + ', ' + BOOK.edition + ' \u00b7 ' + BOOK.authors) + '. All 19 chapters are ready.') +
      Object.keys(parts).map(function (p) {
        return '<h2 class="part-h">Part ' + esc(p) + ' \u00b7 ' + esc(BOOK.PARTS[p] || '') + '</h2>' + parts[p].map(function (c) {
          var ready = c.status === 'ready' && CH[c.n];
          if (!ready) return '<div class="row row--soon"><span class="row__num">' + c.n + '</span><span><h3>' + esc(c.title) + '</h3><p>Coming soon</p></span></div>';
          var p2 = chProgress(c.n), due = dueCount([c.n]);
          return '<a class="row" href="#/ch/' + c.n + '"><span class="row__num">' + c.n + '</span><span class="row__main"><h3>' + esc(c.title) + '</h3><p>' + esc(CH[c.n].summary || '') + '</p>' + meter(p2) + '</span>' + (due ? '<span class="badge">' + due + ' due</span>' : '<span class="row__pct">' + p2 + '%</span>') + '</a>';
        }).join('');
      }).join('') +
      '<h2>How to study a chapter</h2><div class="card"><ol class="prose steps"><li><strong>Read</strong> the summaries and tap underlined terms; mark each section read.</li><li>Skim <strong>High-yield</strong> and <strong>Look-alikes</strong>.</li><li>Do the <strong>Flashcards</strong>; come back when cards are due.</li><li>Take the <strong>Quiz</strong> and a <strong>Mini-trainer</strong>.</li><li>Finish with the <strong>Case lens</strong>, then compare theorists on the <strong>Compass</strong> and <strong>Scorecard</strong>.</li></ol></div></div>';
  };

  /* ===== Chapter page with tools ===== */
  var CH_TABS = [
    ['read', 'Read'], ['terms', 'Key terms'], ['cards', 'Flashcards'], ['quiz', 'Quiz'], ['hy', 'High-yield'],
    ['alike', 'Look-alikes'], ['diagrams', 'Diagrams'], ['drills', 'Trainers'], ['explain', 'Explain it'], ['cases', 'Case lens'], ['theorist', 'Theorist']
  ];
  function chTabs(n) {
    var d = CH[n];
    return CH_TABS.filter(function (t2) {
      if (t2[0] === 'theorist') return !!d.theorist;
      if (t2[0] === 'diagrams') return d.diagrams && d.diagrams.length;
      if (t2[0] === 'alike') return d.lookalikes && d.lookalikes.length;
      if (t2[0] === 'drills') return d.drills && d.drills.length;
      if (t2[0] === 'cases') return d.cases && d.cases.length;
      if (t2[0] === 'explain') return d.explain && d.explain.length && CH_VIEW.explain;
      return true;
    });
  }
  TITLES.ch = 'Chapter';
  VIEWS.ch = function (n, tab, id) {
    n = +n; var c = chMeta(n), d = CH[n];
    if (!c || !d) return missingView();
    tab = tab || 'read';
    store.set('lastCh', n);
    var tabs = chTabs(n);
    var nav = '<nav class="toolbar" aria-label="Chapter tools"><div class="toolbar__in">' + tabs.map(function (t2) {
      return '<a class="tool' + (t2[0] === tab ? ' is-on' : '') + '" href="#/ch/' + n + '/' + t2[0] + '"' + (t2[0] === tab ? ' aria-current="page"' : '') + '><span class="tool__dot tool__dot--' + t2[0] + '" aria-hidden="true"></span>' + esc(optLabel('tab.' + t2[0], t2[1])) + '</a>';
    }).join('') + '</div></nav>';
    var body = (CH_VIEW[tab] || CH_VIEW.read)(n, d, id);
    return '<div class="wrap page">' + crumb('#/chapters', 'Chapters') + '<header class="page__head"><p class="eyebrow">Chapter ' + n + ' \u00b7 pp. ' + esc(d.pages) + '</p><h1>' + esc(c.title) + '</h1></header>' + nav + body + '</div>';
  };
  var CH_VIEW = {};
  CH_VIEW.read = function (n, d) {
    var secs = d.sections, done = secs.filter(function (s) { return isRead(n, s.id); }).length;
    return EXT.chActions(n, d) + '<div class="card card--intro"><p>' + esc(d.summary) + '</p><details><summary>Learning objectives</summary><ul>' + d.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></details>' +
      '<p class="muted small">' + done + ' of ' + secs.length + ' sections read</p>' + meter(Math.round(100 * done / secs.length)) + '</div>' +
      '<div class="jump no-print"><details><summary><span class="jump__l">Jump to a section</span><span class="jump__cur" data-jump-cur></span></summary>' + jumpNav(n, secs, 'Jump to a section') + '</details></div>' +
      '<div class="readgrid">' + jumpNav(n, secs, 'Chapter sections', 'jumpnav--side no-print') + '<div class="readcol">' +
      secs.map(function (s) {
        var r = isRead(n, s.id);
        return '<section class="sec" id="sec-' + s.id + '"><h2>' + esc(s.h) + ' <span class="sec__p">p. ' + esc(s.p) + '</span></h2><div class="prose reading">' + s.body.map(function (p) { return '<p>' + richText(p) + '</p>'; }).join('') + '</div>' +
          (s.table === 'perspectives' ? perspectivesTable() : '') +
          (s.diagram ? diagramBlock(n, s.diagram) : '') +
          (s.tool === 'compass' ? '<p><a class="btn" href="#/compass">Open the Humanity compass</a></p>' : '') +
          (s.points && s.points.length ? '<div class="callout callout--key"><p class="callout__title">Key points</p><ul>' + s.points.map(function (p) { return '<li>' + richText(p) + '</li>'; }).join('') + '</ul></div>' : '') +
          EXT.sec(n, s) +
          '<p><button type="button" class="btn' + (r ? '' : ' btn--solid') + ' mark-read" data-read="' + s.id + '" aria-pressed="' + r + '">' + (r ? '\u2713 Read' : 'Mark as read') + '</button></p></section>';
      }).join('') +
      EXT.readEnd(n, d) + '</div></div>' +
      '<div class="next-steps"><a class="btn btn--solid" href="#/ch/' + n + '/cards">Flashcards</a> <a class="btn" href="#/ch/' + n + '/quiz">Quiz</a> <a class="btn" href="#/ch/' + n + '/hy">High-yield</a></div>';
  };
  /* Jump to a section: a sticky sidebar list on wide screens, a sticky "Jump to a section" drop-down on phones and tablets (as in Kaplan Study). */
  function jumpNav(n, secs, label, cls) {
    var marks = store.get('marks', {}) || {};
    return '<nav class="jumpnav' + (cls ? ' ' + cls : '') + '" aria-label="' + label + '"><ol>' + secs.map(function (s, i) {
      return '<li><a href="#/ch/' + n + '/read/' + encodeURIComponent(s.id) + '" data-jump="sec-' + esc(s.id) + '" data-sec="' + esc(s.id) + '" class="' + (isRead(n, s.id) ? 'is-read' : '') + (marks['ch' + n + '/' + s.id] ? ' is-bm' : '') + '"><span class="jumpnav__n">' + n + '.' + (i + 1) + '</span><span class="jumpnav__t">' + esc(s.h) + '</span><span class="jumpnav__m" aria-hidden="true"></span></a></li>';
    }).join('') + '</ol></nav>';
  }
  var spy = null;
  function stopSpy() { if (spy) { spy.disconnect(); spy = null; } }
  function startSpy(n) {
    stopSpy();
    var tb = main.querySelector('.toolbar'), jb = main.querySelector('.jump'), links = main.querySelectorAll('.jumpnav a[data-sec]'), secs = main.querySelectorAll('.readcol .sec'), cur = main.querySelector('[data-jump-cur]');
    if (tb) document.documentElement.style.setProperty('--toolh', tb.offsetHeight + 'px');
    if (!secs.length) return;
    function mark(id) {
      var idx = 0, i;
      for (i = 0; i < links.length; i++) { var on = links[i].getAttribute('data-sec') === id; links[i].classList.toggle('is-current', on); if (on) { links[i].setAttribute('aria-current', 'true'); idx = i % secs.length; if (links[i].closest('.jumpnav--side')) { var nav = links[i].closest('.jumpnav'); if (nav.scrollHeight > nav.clientHeight) nav.scrollTop = Math.max(0, links[i].offsetTop - nav.clientHeight / 2); } } else links[i].removeAttribute('aria-current'); }
      if (cur) cur.textContent = (idx + 1) + ' of ' + secs.length;
    }
    if ('IntersectionObserver' in window) {
      var off = headerH() + (tb ? tb.offsetHeight : 0) + (jb && jb.offsetHeight ? jb.offsetHeight : 0) + 12;
      spy = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.id.replace(/^sec-/, '')); }); }, { rootMargin: '-' + off + 'px 0px -60% 0px' });
      for (var i = 0; i < secs.length; i++) spy.observe(secs[i]);
    }
    mark(secs[0].id.replace(/^sec-/, ''));
  }
  window.addEventListener('hashchange', stopSpy);
  function perspectivesTable() {
    return '<div class="table-wrap"><table><caption class="sr-only">Table 1.1 Five perspectives</caption><thead><tr><th>Perspective</th><th>Primary assumptions</th><th>Focus / key terms</th><th>Key figures</th></tr></thead><tbody>' +
      BOOK.PERSPECTIVES.map(function (p) { return '<tr><th scope="row">' + esc(p.name) + '</th><td><ul class="tight">' + p.assumptions.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></td><td>' + esc(p.focus.join(', ')) + '</td><td>' + esc(p.figures.join(', ')) + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="muted small">Based on Table 1.1.</p>';
  }
  CH_VIEW.terms = function (n, d) {
    var keys = {}, list = [];
    d.sections.forEach(function (s) { s.body.concat(s.points || []).forEach(function (p) { String(p).replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, function (m, k) { keys[k.toLowerCase()] = 1; }); }); });
    Object.keys(d.terms || {}).forEach(function (k) { keys[k] = 1; });
    Object.keys(keys).sort().forEach(function (k) { var h = lookupTerm(k); if (h.length) list.push({ k: k, h: h }); });
    return '<p class="muted">' + list.length + ' terms from this chapter. Definitions come from the chapter text and the book\u2019s glossary.</p><dl class="deflist">' + list.map(function (x) {
      return '<div class="def"><dt>' + esc(x.k) + '</dt>' + x.h.map(function (h) { return '<dd>' + (h.who ? '<span class="termpop__who">' + esc(h.who) + '</span> ' : '') + esc(h.def) + '</dd>'; }).join('') + '</div>';
    }).join('') + '</dl>';
  };
  CH_VIEW.hy = function (n, d) {
    return EXT.hyActions(n) + '<div class="hy">' + d.hy.map(function (h, i) { return '<div class="hy__item"><span class="hy__n">' + (i + 1) + '</span><div><h3>' + esc(h.t) + '</h3><p>' + richText(h.d) + '</p></div></div>'; }).join('') + '</div>';
  };
  CH_VIEW.alike = function (n, d) { return d.lookalikes.map(alikeBlock).join(''); };
  function alikeBlock(L) {
    return '<section class="alike"><h2>' + esc(L.title) + '</h2><div class="alike__grid" style="--cols:' + Math.min(L.items.length, 3) + '">' + L.items.map(function (it) {
      return '<div class="alike__card"><p class="alike__key">' + esc(it.key) + '</p><h3>' + esc(it.name) + '</h3><p>' + richText(it.d) + '</p></div>';
    }).join('') + '</div><div class="callout callout--tell"><p class="callout__title">How to tell them apart</p>' + richText(L.tell) + '</div></section>';
  }

  /* ----- Flashcards (chapter or review queue) ----- */
  var PLAYER = null;
  CH_VIEW.cards = function (n) {
    var cards = allCards([n]), counts = { new: 0, due: 0, learning: 0, mastered: 0 };
    cards.forEach(function (x) { counts[cardStatus(x.key)]++; });
    return '<div class="tally" aria-label="Card status"><span>' + counts.new + ' new</span><span>' + counts.due + ' due</span><span>' + counts.learning + ' learning</span><span>' + counts.mastered + ' mastered</span></div>' +
      '<div class="filters" role="group" aria-label="Which cards"><button type="button" class="filter" data-deck="smart" aria-pressed="true">Due + new</button><button type="button" class="filter" data-deck="all" aria-pressed="false">All ' + cards.length + '</button><button type="button" class="filter" data-deck="shuffle" aria-pressed="false">Shuffle all</button></div>' +
      '<div id="player" data-chs="' + n + '"></div>';
  };
  function buildQueue(chs, mode) {
    var cards = allCards(chs);
    if (mode === 'all') return cards;
    if (mode === 'shuffle') return shuffle(cards);
    var due = cards.filter(function (x) { return cardStatus(x.key) === 'due'; });
    var room = Math.max(0, NEW_PER_DAY - newSeenToday());
    var fresh = cards.filter(function (x) { return cardStatus(x.key) === 'new'; }).slice(0, room);
    return shuffle(due).concat(fresh);
  }
  function startPlayer(chs, mode) {
    var el = document.getElementById('player'); if (!el) return;
    PLAYER = { q: buildQueue(chs, mode), i: 0, flipped: false, done: 0, chs: chs };
    paintPlayer();
  }
  function reduceMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function paintPlayer() {
    var el = document.getElementById('player'); if (!el || !PLAYER) return;
    var P = PLAYER;
    if (!P.q.length || P.i >= P.q.length) {
      el.innerHTML = '<div class="empty"><h2>' + (P.done ? 'Session done' : 'Nothing due right now') + '</h2><p>' + (P.done ? 'You reviewed ' + plural(P.done, 'card') + '. ' : '') + 'Cards come back when they are due. Choose \u201cAll\u201d to keep practising.</p></div>';
      return;
    }
    var x = P.q[P.i], c = x.c, st = cardStatus(x.key), stLabel = { new: 'New', due: 'Due', learning: 'Learning', mastered: 'Mastered' }[st];
    var s = SRS[x.key];
    function preview(g) { return ivLabel(srsNext(s, g).i); }
    el.innerHTML = '<div class="stage"><div class="flashcard' + (P.flipped ? ' is-flipped' : '') + (reduceMotion() ? ' no-anim' : '') + '" id="fc" tabindex="0" role="group" aria-roledescription="flashcard" aria-label="Card ' + (P.i + 1) + ' of ' + P.q.length + ', ' + (P.flipped ? 'answer' : 'question') + ' side">' +
      '<div class="face face--front"' + (P.flipped ? ' aria-hidden="true"' : '') + '><div class="face__top"><span class="face__tag">Ch. ' + x.n + ' \u00b7 ' + esc(c.tag || '') + '</span><span class="face__status">' + stLabel + '</span></div><p class="face__q">' + richText(c.q) + '</p><p class="face__hint">Tap the card or press Space to see the answer.</p></div>' +
      '<div class="face face--back"' + (P.flipped ? '' : ' aria-hidden="true"') + '><div class="face__top"><span class="face__tag">Answer</span><span class="face__status">' + stLabel + '</span></div><p class="face__a">' + richText(c.a) + '</p>' + (c.why ? '<p class="face__why">' + richText(c.why) + '</p>' : '') + '</div>' +
      '</div></div>' +
      (P.flipped
        ? '<div class="rate" role="group" aria-label="How well did you know this?">' + [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(function (r) { return '<button class="btn rate__b rate__b--' + r[0] + '" type="button" data-rate="' + r[0] + '"><span>' + r[1] + '</span><small>' + preview(r[0]) + '</small></button>'; }).join('') + '</div>'
        : '<div class="card-nav"><button class="btn" type="button" data-pl="prev"' + (P.i ? '' : ' disabled') + '>Previous</button><span class="card-nav__pos">Card ' + (P.i + 1) + ' of ' + P.q.length + '</span><button class="btn btn--solid" type="button" data-pl="flip">Show answer</button></div>') +
      '<p class="kbd-help">Keys: <kbd>Space</kbd> flip \u00b7 <kbd>1</kbd>\u2013<kbd>4</kbd> rate \u00b7 <kbd>\u2190</kbd> previous</p>';
  }
  function playerAct(a) {
    var P = PLAYER; if (!P || P.i >= P.q.length) return;
    if (a === 'flip') { P.flipped = !P.flipped; paintPlayer(); var f = document.getElementById(P.flipped ? 'fc' : 'fc'); if (f) f.focus(); return; }
    if (a === 'prev' && P.i > 0) { P.i--; P.flipped = false; paintPlayer(); return; }
    if (/^[1-4]$/.test(a) && P.flipped) {
      var x = P.q[P.i]; rateCard(x.key, +a); P.done++;
      if (+a === 1) P.q.push(x);   // Again: see it later in this session
      P.i++; P.flipped = false; paintPlayer();
      var fc = document.getElementById('fc'); if (fc) fc.focus();
    }
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var b = e.target.closest('[data-pl],[data-rate]');
    if (b && document.getElementById('player')) { playerAct(b.getAttribute('data-pl') || b.getAttribute('data-rate')); return; }
    var fc = e.target.closest('#fc');
    if (fc && !e.target.closest('button.term') && PLAYER) playerAct('flip');
    var dk = e.target.closest('[data-deck]');
    if (dk) {
      var pl = document.getElementById('player'); if (!pl) return;
      var sibs = dk.parentNode.querySelectorAll('[data-deck]'); for (var i = 0; i < sibs.length; i++) sibs[i].setAttribute('aria-pressed', sibs[i] === dk ? 'true' : 'false');
      startPlayer(pl.getAttribute('data-chs').split(',').map(Number), dk.getAttribute('data-deck'));
    }
  });
  document.addEventListener('keydown', function (e) {
    if (!PLAYER || !document.getElementById('player') || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (!termPop.hidden) return;
    if (e.key === ' ' || (e.key === 'Enter' && e.target.id === 'fc')) { e.preventDefault(); playerAct('flip'); }
    else if (/^[1-4]$/.test(e.key)) playerAct(e.key);
    else if (e.key === 'ArrowLeft') playerAct('prev');
  });
  AFTER.ch = function (n, tab, id) {
    n = +n; tab = tab || 'read';
    if (tab === 'cards') startPlayer([n], 'smart');
    if (tab === 'quiz') startRunner(quizItems([n]), { kind: 'quiz', id: 'ch' + n, title: 'Chapter ' + n + ' quiz' });
    if (tab === 'drills' && id) { var dr = findDrill(n, id); if (dr) startRunner(drillItems(n, dr), { kind: 'drill', id: 'ch' + n + '-' + dr.id, title: dr.title, grid: dr.grid || dr.options.length > 5 }); }
    if (tab === 'diagrams' || tab === 'read') wireDiagrams();
    if (tab === 'read') startSpy(n); else stopSpy();
    EXT.afterCh(n, tab, id);
  };
  main.addEventListener('click', function (e) {
    var m = e.target.closest && e.target.closest('.mark-read');
    if (m) {
      var p = parts(), n = +p[1], sid = m.getAttribute('data-read'), v = !isRead(n, sid);
      setRead(n, sid, v);
      m.setAttribute('aria-pressed', String(v)); m.classList.toggle('btn--solid', !v); m.textContent = v ? '\u2713 Read' : 'Mark as read';
      var jl = main.querySelectorAll('.jumpnav a[data-sec="' + sid + '"]'); for (var ji = 0; ji < jl.length; ji++) jl[ji].classList.toggle('is-read', v);
      return;
    }
    var j = e.target.closest && e.target.closest('[data-jump]');
    if (j) { e.preventDefault(); var jd = j.closest('details'); if (jd) jd.open = false; var t3 = document.getElementById(j.getAttribute('data-jump')); if (t3) { t3.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); var hh = t3.querySelector('h2'); if (hh) { hh.setAttribute('tabindex', '-1'); hh.focus({ preventScroll: true }); } } }
  });

  /* ----- Generic question runner (quiz, trainers, match game) ----- */
  var RUN = null;
  function quizItems(chs, onlyMissed) {
    var out = [], ms = mistakes();
    chs.forEach(function (n) { (CH[n].quiz || []).forEach(function (q) { var k = 'ch' + n + '/' + q.id; if (onlyMissed && !ms[k]) return; out.push({ key: k, tag: 'Ch. ' + n + ' \u00b7 ' + q.tag, prompt: q.q, options: q.choices, answer: q.answer, why: q.why, sec: q.sec, ch: n, rawTag: q.tag }); }); });
    return shuffle(out);
  }
  /* Applied questions (data/applied.js): original practice that compares theorists across chapters. Keys are 'ap/<id>',
     apart from the chapter keys 'chN/<id>', so saved scores, statistics and weak areas of the chapter quizzes are not touched.
     chs = chapters the reader picked: an item is used only when all four of its theorists are among them. */
  var APPLIED = window.APPLIED || [], APPLIED_KIND = { who: 'Which theorist?', scene: 'Scenario', lens: 'Whose explanation?' };
  function appliedItems(chs, onlyMissed) {
    var out = [], ms = mistakes();
    APPLIED.forEach(function (q) {
      var k = 'ap/' + q.id;
      if (onlyMissed && !ms[k]) return;
      if (chs && q.chs.some(function (n) { return chs.indexOf(n) < 0; })) return;
      out.push({ key: k, tag: 'Original practice \u00b7 ' + APPLIED_KIND[q.kind], prompt: q.q, options: q.choices, answer: q.answer, why: '**' + q.tag + '.** ' + q.why, sec: q.sec, ch: q.ch, rawTag: 'Applied practice', applied: true });
    });
    return shuffle(out);
  }
  function findDrill(n, id) { var ds = CH[n].drills || []; for (var i = 0; i < ds.length; i++) if (ds[i].id === id) return ds[i]; return null; }
  function drillItems(n, dr) {
    if (dr.from === 'match') {
      return shuffle((CH[n].match || []).filter(function (m) { return m.group === 'perspective'; })).map(function (m, i) {
        return { key: 'ch' + n + '/' + dr.id + '/' + i, tag: m.who ? 'Theorist' : 'Key term', prompt: m.cue, options: dr.options, answer: dr.options.indexOf(m.a), why: m.cue + ' \u2192 ' + m.a + ' (Table 1.1).' };
      });
    }
    return shuffle(dr.items).map(function (it) { return { key: 'ch' + n + '/' + it.id, tag: it.original ? 'Original practice item' : 'Book example', prompt: it.s, options: dr.options, answer: it.a, why: it.why, keepOrder: true }; });
  }
  function startRunner(items, opts) {
    var el = document.getElementById('runner'); if (!el) return;
    RUN = { items: items, i: 0, picked: null, right: 0, missed: [], opts: opts || {} };
    paintRunner();
  }
  function paintRunner() {
    var el = document.getElementById('runner'); if (!el || !RUN) return;
    var R = RUN, o = R.opts;
    if (!R.items.length) { el.innerHTML = '<div class="empty"><h2>No questions here</h2><p>' + (o.emptyText || 'Try another set.') + '</p></div>'; return; }
    if (R.i >= R.items.length) {
      var pct = Math.round(100 * R.right / R.items.length), prev = bestOf(o.kind, o.id);
      saveBest(o.kind, o.id, pct);
      el.innerHTML = '<div class="result-card"><p class="eyebrow">' + esc(o.title || 'Results') + '</p><p class="score">' + R.right + ' / ' + R.items.length + ' <span>(' + pct + '%)</span></p>' +
        (prev != null ? '<p class="muted">Previous best ' + prev + '%' + (pct > prev ? ' \u00b7 new best!' : '') + '</p>' : '') +
        (R.missed.length ? '<h3>Review what you missed</h3><ul class="missed">' + R.missed.map(function (m) { return '<li><strong>' + richText(m.prompt) + '</strong><br>' + esc(m.options[m.answer]) + (m.why ? ' \u2014 <span class="muted">' + richText(m.why) + '</span>' : '') + EXT.missedLink(m) + '</li>'; }).join('') + '</ul>' : '<p>Perfect round.</p>') +
        '<p><button type="button" class="btn btn--solid" data-run="again">Go again</button>' + (R.missed.length ? ' <button type="button" class="btn" data-run="missed">Retry missed only</button>' : '') + '</p></div>';
      return;
    }
    var it = R.items[R.i], answered = R.picked !== null;
    if (!it._order) it._order = it.keepOrder ? it.options.map(function (x, k) { return k; }) : shuffle(it.options.map(function (x, k) { return k; }));
    var grid = o.grid || it.options.every(function (x) { return x.length <= 26; }) && it.options.length <= 6;
    el.innerHTML = '<div class="q-card"><div class="q-card__top"><span>' + esc(it.tag || '') + '</span><span>' + (R.i + 1) + ' / ' + R.items.length + ' \u00b7 ' + R.right + ' right</span></div>' +
      '<div class="q-bar">' + meter(Math.round(100 * R.i / R.items.length)) + '</div>' +
      '<p class="q-card__q">' + richText(it.prompt) + '</p><div class="opts' + (grid ? ' opts--grid' : '') + '" role="group" aria-label="Answers">' + it._order.map(function (k, pos) {
        var cls = 'opt';
        if (answered) { if (k === it.answer) cls += ' is-correct'; else if (k === R.picked) cls += ' is-wrong'; else cls += ' is-dim'; }
        return '<button type="button" class="' + cls + '" data-opt="' + k + '"' + (answered ? ' disabled' : '') + '><span class="opt__k">' + (pos < 9 ? pos + 1 : '') + '</span><span>' + esc(it.options[k]) + '</span></button>';
      }).join('') + '</div>' +
      (answered ? '<div class="verdict-box" role="status"><p class="verdict ' + (R.picked === it.answer ? 'is-right">Correct' : 'is-wrong">Not quite: ' + esc(it.options[it.answer])) + '</p>' + (it.why ? '<p>' + richText(it.why) + '</p>' : '') + EXT.verdict(it, R.picked === it.answer) + '<button type="button" class="btn btn--solid" data-run="next">' + (R.i + 1 < R.items.length ? 'Next' : 'See results') + '</button></div>' : '') +
      '</div>';
    var f = el.querySelector(answered ? '[data-run="next"]' : '.opt'); if (f && R.i + (answered ? 0 : 0) >= 0 && document.activeElement && document.activeElement.closest && document.activeElement.closest('#runner')) f.focus();
  }
  function runnerPick(k) {
    var R = RUN; if (!R || R.picked !== null || R.i >= R.items.length) return;
    var it = R.items[R.i]; R.picked = k;
    if (k === it.answer) { R.right++; if (R.opts.kind === 'quiz') clearMistake(it.key); }
    else { R.missed.push(it); if (R.opts.kind === 'quiz') addMistake(it.key); }
    EXT.answered(it, k === it.answer, R.opts.kind);
    paintRunner();
    var nx = document.querySelector('[data-run="next"]'); if (nx) nx.focus();
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !RUN || !document.getElementById('runner')) return;
    var o = e.target.closest('[data-opt]'); if (o) { runnerPick(+o.getAttribute('data-opt')); return; }
    var r = e.target.closest('[data-run]'); if (!r) return;
    var a = r.getAttribute('data-run');
    if (a === 'next') { RUN.i++; RUN.picked = null; paintRunner(); var f = document.querySelector('#runner .opt'); if (f) f.focus(); }
    if (a === 'again') { RUN.items.forEach(function (it) { it._order = null; }); startRunner(shuffle(RUN.items), RUN.opts); }
    if (a === 'missed') { var ms = RUN.missed; ms.forEach(function (it) { it._order = null; }); startRunner(shuffle(ms), RUN.opts); }
  });
  document.addEventListener('keydown', function (e) {
    if (!RUN || !document.getElementById('runner') || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (RUN.picked === null && /^[1-9]$/.test(e.key)) { var it = RUN.items[RUN.i]; if (it && it._order && it._order[+e.key - 1] != null) { e.preventDefault(); runnerPick(it._order[+e.key - 1]); } }
    else if (RUN.picked !== null && e.key === 'Enter' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); RUN.i++; RUN.picked = null; paintRunner(); }
  });
  CH_VIEW.quiz = function (n, d) {
    var b = bestOf('quiz', 'ch' + n);
    return '<p class="muted">' + d.quiz.length + ' board-style questions' + (b != null ? ' \u00b7 best ' + b + '%' : '') + '. Keys <kbd>1</kbd>\u2013<kbd>4</kbd> answer, <kbd>Enter</kbd> next.</p><div id="runner"></div>';
  };
  CH_VIEW.drills = function (n, d, id) {
    if (id) { var dr = findDrill(n, id); if (!dr) return missingView(); return '<p class="crumb"><a href="#/ch/' + n + '/drills">' + icon('back', 'crumb__ico') + 'All trainers</a></p><h2>' + esc(dr.title) + '</h2><p class="muted">' + esc(dr.intro) + '</p><div id="runner"></div>'; }
    return '<div class="cards-list">' + d.drills.map(function (dr) {
      var b = bestOf('drill', 'ch' + n + '-' + dr.id), cnt = dr.from === 'match' ? (d.match || []).length : dr.items.length;
      return '<a class="row" href="#/ch/' + n + '/drills/' + dr.id + '"><span class="row__num row__num--sm">' + icon('star', 'row__ico') + '</span><span class="row__main"><h3>' + esc(dr.title) + '</h3><p>' + esc(dr.intro) + '</p></span><span class="row__pct">' + cnt + ' items' + (b != null ? '<br>best ' + b + '%' : '') + '</span></a>';
    }).join('') + '</div>';
  };
  CH_VIEW.cases = function (n, d, id) {
    if (id) { var cs = null; d.cases.forEach(function (c2) { if (c2.id === id) cs = c2; }); if (!cs) return missingView(); return caseView(n, cs); }
    return '<p class="muted">Short practice vignettes to formulate with this chapter\u2019s ideas. Write your own answer first, then reveal the model answer.</p>' + d.cases.map(function (c2) {
      return '<a class="row" href="#/ch/' + n + '/cases/' + c2.id + '"><span class="row__num row__num--sm">' + icon('users', 'row__ico') + '</span><span class="row__main"><h3>' + esc(c2.title) + '</h3><p>' + esc(c2.task) + '</p></span>' + (c2.original ? originalTag() : '') + '</a>';
    }).join('');
  };
  function caseView(n, cs) {
    var notes = store.get('caseNotes', {}) || {}, nk = 'ch' + n + '/' + cs.id;
    return '<p class="crumb"><a href="#/ch/' + n + '/cases">' + icon('back', 'crumb__ico') + 'All cases</a></p><article class="case-lens"><h2>' + esc(cs.title) + ' ' + (cs.original ? originalTag() : '') + '</h2>' +
      '<div class="case"><p>' + richText(cs.vignette) + '</p></div><p><strong>Task:</strong> ' + richText(cs.task) + '</p>' +
      '<label class="field"><span>Your formulation (saved on this device)</span><textarea rows="5" data-case-note="' + esc(nk) + '">' + esc(notes[nk] || '') + '</textarea></label>' +
      '<div class="lenses">' + cs.lenses.map(function (l, i) {
        return '<details class="lens"><summary><span class="lens__n">' + (i + 1) + '</span>' + esc(l.p) + '<span class="lens__show">Reveal</span></summary><p>' + richText(l.a) + '</p></details>';
      }).join('') + '</div><p><button type="button" class="btn" data-reveal-all>Reveal all</button></p>' +
      (cs.pearl ? '<div class="callout callout--key"><p class="callout__title">Teaching point</p>' + richText(cs.pearl) + '</div>' : '') + '</article>';
  }
  main.addEventListener('input', function (e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-case-note');
    if (k) { var notes = store.get('caseNotes', {}) || {}; notes[k] = e.target.value; store.set('caseNotes', notes); }
  });
  main.addEventListener('click', function (e) {
    var r = e.target.closest && e.target.closest('[data-reveal-all]');
    if (r) { var ds = main.querySelectorAll('details.lens'), open = !Array.prototype.every.call(ds, function (d2) { return d2.open; }); for (var i = 0; i < ds.length; i++) ds[i].open = open; r.textContent = open ? 'Hide all' : 'Reveal all'; }
  });

  /* ----- Diagrams: boxes + arrows, tap a box to read about it ----- */
  CH_VIEW.diagrams = function (n, d) { return d.diagrams.map(function (dg) { return diagramBlock(n, dg.id); }).join(''); };
  function findDiagram(n, id) { var ds = CH[n].diagrams || []; for (var i = 0; i < ds.length; i++) if (ds[i].id === id) return ds[i]; return null; }
  function diagramBlock(n, id) {
    var dg = findDiagram(n, id); if (!dg) return '';
    var W = dg.w || 640, H = dg.h || 420, nodes = {};
    dg.nodes.forEach(function (nd) { nodes[nd.id] = nd; });
    function edgePt(a, b) {   // where the line from a's centre toward b's centre leaves a's box
      var dx = b.x - a.x, dy = b.y - a.y, hw = (a.w || 150) / 2 + 4, hh = (a.h || 52) / 2 + 4;
      var s = Math.min(Math.abs(dx) ? hw / Math.abs(dx) : 1e9, Math.abs(dy) ? hh / Math.abs(dy) : 1e9);
      return [a.x + dx * s, a.y + dy * s];
    }
    var svg = '<svg class="dgm" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc(dg.title) + '"><defs><marker id="ah-' + esc(id) + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>' +
      (dg.edges || []).map(function (e2) {
        var a = nodes[e2.from], b = nodes[e2.to]; if (!a || !b) return '';
        var p1 = edgePt(a, b), p2 = edgePt(b, a), mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
        var bend = e2.bend || 0, nx = -(p2[1] - p1[1]), ny = p2[0] - p1[0], len = Math.sqrt(nx * nx + ny * ny) || 1;
        var cx = mx + nx / len * bend, cy = my + ny / len * bend;
        return '<path class="dgm__edge' + (e2.dash ? ' is-dash' : '') + '" d="M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) + '" marker-end="url(#ah-' + esc(id) + ')"' + (e2.both ? ' marker-start="url(#ah-' + esc(id) + ')"' : '') + '/>' +
          (e2.label ? (function () {
            var lx = (mx + cx) / 2, ly = (my + cy) / 2 - 6, anchor = 'middle', ox = nx / len * bend;
            if (bend && Math.abs(nx) > 2.5 * Math.abs(ny)) { anchor = ox > 0 ? 'start' : 'end'; lx += ox > 0 ? 7 : -7; ly += 10; }
            else if (!bend && Math.abs(nx) > 2.5 * Math.abs(ny) && len < 40) { anchor = 'start'; lx += 9; ly += 10; }   // short vertical arrow: label beside it, not on it
            return '<text class="dgm__elabel" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '">' + esc(e2.label) + '</text>';
          })() : '');
      }).join('') +
      dg.nodes.map(function (nd) {
        var w = nd.w || 150, h = nd.h || 52, lines = String(nd.label).split('\n');
        return '<g class="dgm__node dgm__node--' + esc(nd.tone || 'a') + '" tabindex="0" role="button" data-dnode="' + esc(nd.id) + '" data-dgm="' + esc(id) + '" aria-label="' + esc(nd.label.replace(/\n/g, ' ')) + '"><rect x="' + (nd.x - w / 2) + '" y="' + (nd.y - h / 2) + '" width="' + w + '" height="' + h + '" rx="12"/>' +
          lines.map(function (ln, i) { return '<text x="' + nd.x + '" y="' + (nd.y + (i - (lines.length - 1) / 2) * 17 + 5) + '" text-anchor="middle">' + esc(ln) + '</text>'; }).join('') + '</g>';
      }).join('') + '</svg>';
    return '<figure class="dgm-wrap" id="dgm-' + esc(id) + '"><figcaption><strong>' + esc(dg.title) + '</strong>' + (dg.src ? ' <span class="muted small">' + esc(dg.src) + '</span>' : '') + '</figcaption>' + svg +
      '<div class="dgm__info" aria-live="polite" data-info="' + esc(id) + '"><p class="muted">Tap a box to read about it.</p></div></figure>';
  }
  function wireDiagrams() {}
  function showNode(g) {
    var id = g.getAttribute('data-dgm'), nid = g.getAttribute('data-dnode'), p = parts(), n = +p[1] || null, dg = null;
    readyChapters().forEach(function (c) { if (!dg) dg = findDiagram(c.n, id); });
    if (!dg) return;
    var nd = null; dg.nodes.forEach(function (x) { if (x.id === nid) nd = x; });
    var fig = document.getElementById('dgm-' + id); if (!fig || !nd) return;
    var all = fig.querySelectorAll('.dgm__node'); for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-on', all[i] === g);
    fig.querySelector('.dgm__info').innerHTML = '<h3>' + esc(nd.label.replace(/\n/g, ' ')) + '</h3><p>' + richText(nd.text || '') + '</p>';
  }
  document.addEventListener('click', function (e) { var g = e.target.closest && e.target.closest('.dgm__node'); if (g) showNode(g); });
  document.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.dgm__node'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showNode(g); } });

  /* "1904–1990", "Born 1925", or one entry per person when a chapter covers two (theorist.people, Ch. 13 and 18) */
  function livesText(T) {
    if (T.people) return T.people.map(function (p) { return p.name + (p.died ? ' ' + p.born + '\u2013' + p.died : ', born ' + p.born); }).join('; ');
    return T.born ? (T.died ? T.born + '\u2013' + T.died : 'Born ' + T.born) : '';
  }
  /* A death year the book does not give (diedOutside: true on the theorist or on one of theorist.people) is always labelled */
  function livesNote(T) {
    return (T.people || [T]).filter(function (p) { return p.died && p.diedOutside; }).map(function (p) {
      return (T.people ? p.name + '\u2019s death year (' : 'The death year (') + p.died + ') is from outside the book.';
    }).join(' ');
  }
  CH_VIEW.theorist = function (n, d) { return theoristCard(n); };
  function theoristCard(n) {
    var d = CH[n], T = d && d.theorist; if (!T) return '<div class="empty"><p>No theorist card for this chapter.</p></div>';
    return '<div class="card"><h2>' + esc(T.name) + '</h2><p class="muted">' + esc(livesText(T) + (T.place ? ' \u00b7 ' + T.place : '')) + '</p>' +
      (livesNote(T) ? '<p class="muted small">' + esc(livesNote(T)) + '</p>' : '') +
      (T.school ? '<p><strong>School:</strong> ' + esc(T.school) + '</p>' : '') +
      (T.timeline ? '<ol class="timeline">' + T.timeline.map(function (x) { return '<li><span class="timeline__y">' + esc(x.y) + '</span><span>' + richText(x.t) + '</span></li>'; }).join('') + '</ol>' : '') +
      (T.influences ? '<h3>Influences</h3><ul>' + T.influences.map(function (x) { return '<li>' + richText(x) + '</li>'; }).join('') + '</ul>' : '') + '</div>' + EXT.theorist(n, d);
  }

  /* ===== Review (spaced repetition across chapters) ===== */
  VIEWS.review = function () {
    var rc = readyChapters(), ms = Object.keys(mistakes()).length;
    return head('Review', 'Spaced-repetition flashcards from every chapter added so far. Up to ' + NEW_PER_DAY + ' new cards a day.') +
      '<div class="tally"><span>' + dueCount() + ' due today</span><span>' + allCards().filter(function (x) { return !SRS[x.key]; }).length + ' new</span><span>' + Math.max(0, NEW_PER_DAY - newSeenToday()) + ' new left today</span></div>' +
      '<div class="filters" role="group" aria-label="Which cards"><button type="button" class="filter" data-deck="smart" aria-pressed="true">Due + new</button><button type="button" class="filter" data-deck="shuffle" aria-pressed="false">Shuffle everything</button></div>' +
      '<div id="player" data-chs="' + rc.map(function (c) { return c.n; }).join(',') + '"></div>' +
      (ms ? '<div class="callout"><p class="callout__title">Missed quiz questions</p>You have ' + plural(ms, 'question') + ' to retry. <a href="#/quiz/missed">Retry missed questions</a></div>' : '') + '</div>';
  };
  AFTER.review = function () { startPlayer(readyChapters().map(function (c) { return c.n; }), 'smart'); };

  /* ===== Quiz (mixed) ===== */
  VIEWS.quiz = function (mode) {
    var rc = readyChapters(), b = bestOf('quiz', 'mixed');
    var ab = bestOf('quiz', 'applied');
    return head(mode === 'missed' ? 'Missed questions' : mode === 'applied' ? 'Applied questions' : 'Quiz', mode === 'applied' ? 'Tell the theories apart: ' + APPLIED.length + ' original practice questions that compare theorists across chapters, 20 at a time, new ones first' + (ab != null ? ' \u00b7 best ' + ab + '%' : '') + '. The situations are made up for practice; the answers and explanations follow the book.' : mode === 'missed' ? 'Questions you got wrong; a right answer clears them.' : 'Board-style questions from every chapter added so far' + (b != null ? ' \u00b7 best ' + b + '%' : '') + '. For one chapter, open the chapter\u2019s Quiz tool.') +
      '<div class="filters"><a class="filter" href="#/quiz" aria-pressed="' + (mode !== 'missed' && mode !== 'applied') + '">Chapter questions</a><a class="filter" href="#/quiz/applied" aria-pressed="' + (mode === 'applied') + '">Applied (' + APPLIED.length + ')</a><a class="filter" href="#/quiz/missed" aria-pressed="' + (mode === 'missed') + '">Missed only (' + Object.keys(mistakes()).length + ')</a></div>' +
      '<div id="runner"></div>' + (rc.length ? '' : '') + '</div>';
  };
  AFTER.quiz = function (mode) {
    var chs = readyChapters().map(function (c) { return c.n; });
    if (mode === 'applied') {
      var st = store.get('stats', {}) || {}, ai = appliedItems(null);
      ai = ai.filter(function (x) { return !st[x.key]; }).concat(ai.filter(function (x) { return !!st[x.key]; }));   // questions not answered yet come first
      startRunner(ai.slice(0, 20), { kind: 'quiz', id: 'applied', title: 'Applied questions' });
      return;
    }
    var items = quizItems(chs, mode === 'missed');
    if (mode === 'missed') items = shuffle(items.concat(appliedItems(null, true)));
    startRunner(mode === 'missed' ? items : items.slice(0, 20), { kind: 'quiz', id: mode === 'missed' ? 'missed' : 'mixed', title: mode === 'missed' ? 'Missed questions' : 'Mixed quiz', emptyText: 'No missed questions. Nice.' });
  };

  /* ===== High-yield (all chapters) ===== */
  VIEWS.hy = function () {
    return head('High-yield', 'The must-know points of each chapter.') + readyChapters().map(function (c) { return '<h2 class="part-h">Chapter ' + c.n + ' \u00b7 ' + esc(c.short) + '</h2>' + CH_VIEW.hy(c.n, CH[c.n]); }).join('') + '</div>';
  };

  /* ===== Compare hub ===== */
  VIEWS.compare = function () {
    var items = [
      ['#/theorists', 'users', 'Theorists', 'All 19 chapters\u2019 theorists by perspective'],
      ['#/compass', 'compass', 'Humanity compass', 'Six dimensions; overlay theorists'],
      ['#/scorecard', 'chart', 'Theory scorecard', 'Six criteria, side by side'],
      ['#/match', 'match', 'Match game', 'Which perspective? Whose concept?'],
      ['#/alike', 'twin', 'Look-alikes', 'Easily confused ideas, side by side']
    ].concat(EXT.compare() || []);
    return head('Compare', 'Every theorist, side by side: the compass, the scorecard, the match game and more.') +
      '<div class="hubs">' + items.map(function (x) { return '<a class="hub" href="' + x[0] + '">' + icon(x[1], 'hub__ico') + '<span class="hub__t">' + esc(x[2]) + '</span><span class="hub__m">' + esc(x[3]) + '</span></a>'; }).join('') + '</div></div>';
  };

  /* ===== Theorists roster ===== */
  function chapterFor(name) {
    for (var i = 0; i < BOOK.CHAPTERS.length; i++) { var t4 = BOOK.CHAPTERS[i].theorist; if (t4 && (t4 === name || t4.split(' & ').indexOf(name) >= 0)) return BOOK.CHAPTERS[i]; }
    return null;
  }
  VIEWS.theorists = function () {
    return head('Theorists', 'The book\u2019s theorists grouped by the five perspectives of Table 1.1.', ['#/compare', 'Compare']) +
      BOOK.PERSPECTIVES.map(function (p) {
        return '<section class="persp"><h2>' + esc(p.name) + '</h2><p class="muted">' + esc(p.gist) + '</p><div class="chips">' + p.figures.map(function (f) {
          var c = chapterFor(f), ready = c && CH[c.n] && CH[c.n].theorist;
          return ready ? '<a class="chip chip--on" href="#/theorist/' + c.n + '">' + esc(f) + ' <span>Ch. ' + c.n + '</span></a>' : '<span class="chip">' + esc(f) + (c ? ' <span>Ch. ' + c.n + '</span>' : '') + '</span>';
        }).join('') + '</div></section>';
      }).join('') + '</div>';
  };
  TITLES.theorist = 'Theorist';
  VIEWS.theorist = function (n) { return head('Theorist', '', ['#/theorists', 'Theorists']) + theoristCard(+n) + '</div>'; };

  /* ===== Humanity compass ===== */
  var DOT_COLORS = ['#C0392B', '#2E86C1', '#27AE60', '#8E44AD', '#D68910', '#16A085', '#7F8C8D', '#E84393', '#1F618D', '#A04000', '#5D6D7E', '#B7950B', '#6C3483', '#117A65', '#CB4335', '#2C3E50', '#AF7AC5', '#52BE80'];
  VIEWS.compass = function () {
    var mine = store.get('myCompass', {}) || {}, theorists = readyChapters().filter(function (c) { return CH[c.n].humanity; });
    var shown = store.get('compassShow', null);
    if (!shown) shown = theorists.map(function (c) { return c.n; });
    return head('Humanity compass', 'The six dimensions Feist uses to describe every theorist\u2019s concept of humanity (Chapter 1). Set where <em>you</em> stand, then compare with each theorist.', ['#/compare', 'Compare']) +
      (theorists.length
        ? '<div class="chips" role="group" aria-label="Show theorists">' + theorists.map(function (c, i) { var on = shown.indexOf(c.n) >= 0; return '<button type="button" class="chip' + (on ? ' chip--on' : '') + '" data-show-th="' + c.n + '" aria-pressed="' + on + '"><span class="dot" style="background:' + DOT_COLORS[i % DOT_COLORS.length] + '"></span>' + esc(c.short) + '</button>'; }).join('') + '</div>'
        : '<div class="callout"><p class="callout__title">Theorists join from Chapter 2</p>Each theorist chapter ends with \u201cConcept of Humanity\u201d, where the book places the theorist on these six dimensions. They will appear here as markers you can overlay. For now, set your own position.</div>') +
      '<div class="compass">' + BOOK.HUMANITY.map(function (dm) {
        var v = has(mine, dm.id) ? mine[dm.id] : 0;
        /* five columns, one per position: every theorist at a position is listed by name, so names never overlap */
        var cols = [-2, -1, 0, 1, 2].map(function (pos) {
          var who = theorists.map(function (c, i) {
            var h = CH[c.n].humanity[dm.id]; if (!h || shown.indexOf(c.n) < 0) return '';
            /* split: the book places the chapter's two theorists differently on this dimension */
            return (h.split || [{ name: c.short, v: h.v }]).filter(function (x) { return x.v === pos; }).map(function (x) {
              return '<span class="cwho" role="listitem" title="' + esc(x.name + ': ' + (h.why || '')) + '"><span class="dot" style="background:' + DOT_COLORS[i % DOT_COLORS.length] + '"></span>' + esc(x.name) + '</span>';
            }).join('');
          }).join('');
          return '<div class="ccol' + (pos === v ? ' ccol--me' : '') + '" data-pos="' + pos + '" role="list" aria-label="' + esc(posLabel(dm, pos)) + '"><span class="ccol__tick" aria-hidden="true"></span>' + who + (pos === v ? '<span class="cwho cwho--me">You</span>' : '') + '</div>';
        }).join('');
        var whys = theorists.filter(function (c) { return CH[c.n].humanity[dm.id] && shown.indexOf(c.n) >= 0; }).map(function (c) { return '<li><strong>' + esc(c.short) + ':</strong> ' + richText(CH[c.n].humanity[dm.id].why || '') + '</li>'; }).join('');
        return '<div class="cdim"><div class="cdim__poles"><span>' + esc(dm.left) + '</span><span>' + esc(dm.right) + '</span></div><p class="cdim__q">' + esc(dm.q) + '</p>' +
          '<div class="cdim__cols">' + cols + '</div>' +
          '<label class="cdim__me"><span class="sr-only">Your position on ' + esc(dm.left + ' versus ' + dm.right) + '</span><input type="range" min="-2" max="2" step="1" value="' + v + '" data-dim="' + dm.id + '" aria-valuetext="' + esc(posLabel(dm, v)) + '"></label><p class="cdim__val">You: ' + esc(posLabel(dm, v)) + '</p>' +
          (dm.note ? '<p class="muted small">' + esc(dm.note) + '</p>' : '') + (whys ? '<ul class="cdim__why">' + whys + '</ul>' : '') + '</div>';
      }).join('') + '</div><p class="muted small">Your positions are a personal reflection, saved only on this device. Theorist positions come from each chapter\u2019s Concept of Humanity section.</p></div>';
  };
  function posLabel(dm, v) { return v === 0 ? 'Middle / both' : (Math.abs(v) === 2 ? 'Strongly ' : 'Leaning ') + (v < 0 ? dm.left : dm.right).toLowerCase(); }
  main.addEventListener('input', function (e) {
    var dim = e.target.getAttribute && e.target.getAttribute('data-dim'); if (!dim) return;
    var mine = store.get('myCompass', {}) || {}, v = +e.target.value; mine[dim] = v; store.set('myCompass', mine);
    var dm = BOOK.HUMANITY.filter(function (x) { return x.id === dim; })[0], box = e.target.closest('.cdim');
    e.target.setAttribute('aria-valuetext', posLabel(dm, v));
    var me = box.querySelector('.cwho--me'), cols = box.querySelectorAll('.ccol');
    for (var i = 0; i < cols.length; i++) { var on = +cols[i].getAttribute('data-pos') === v; cols[i].classList.toggle('ccol--me', on); if (on && me) cols[i].appendChild(me); }
    box.querySelector('.cdim__val').textContent = 'You: ' + posLabel(dm, v);
  });
  main.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-show-th]'); if (!b) return;
    var th = readyChapters().filter(function (c) { return CH[c.n].humanity; }).map(function (c) { return c.n; });
    var shown = store.get('compassShow', null) || th.slice(), n = +b.getAttribute('data-show-th'), i = shown.indexOf(n);
    if (i >= 0) shown.splice(i, 1); else shown.push(n);
    store.set('compassShow', shown); route({ keepScroll: true });
  });

  /* ===== Scorecard ===== */
  var RATING = { 'very high': 5, high: 4, moderate: 3, low: 2, 'very low': 1 };
  VIEWS.scorecard = function () {
    var th = readyChapters().filter(function (c) { return CH[c.n].scorecard; });
    return head('Theory scorecard', 'Every Critique section rates the theory on the six criteria of a useful theory (Chapter 1).', ['#/compare', 'Compare']) +
      (th.length ? '<div class="table-wrap"><table class="score-t"><thead><tr><th>Criterion</th>' + th.map(function (c) { return '<th>' + esc(c.short) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        BOOK.CRITERIA.map(function (cr) { return '<tr><th scope="row">' + esc(cr.name) + '</th>' + th.map(function (c) { var r = CH[c.n].scorecard[cr.id]; return '<td>' + (r ? '<span class="rating rating--' + (RATING[r.r] || 0) + '" title="' + esc(r.why || '') + '">' + esc(r.r) + (r.implied ? '*' : '') + '</span>' : '\u2014') + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div><p class="muted small">* The book describes this criterion without a single rating word; the rating shown is this app\u2019s reading of that description.</p>' +
        th.map(function (c) { return '<details class="lens"><summary><span class="lens__n">' + c.n + '</span>' + esc(c.short) + ': why these ratings<span class="lens__show">Show</span></summary><ul>' + BOOK.CRITERIA.map(function (cr) { var r = CH[c.n].scorecard[cr.id]; return r ? '<li><strong>' + esc(cr.name) + ': ' + esc(r.r) + (r.implied ? '*' : '') + '.</strong> ' + richText(r.why || '') + '</li>' : ''; }).join('') + '</ul></details>'; }).join('') : '<div class="callout"><p class="callout__title">Ratings start with Chapter 2 (Freud)</p>Practise now with the Chapter 1 case \u201cCritique a colleague\u2019s theory\u201d.</div>') +
      '<h2>The six criteria</h2><ol class="criteria">' + BOOK.CRITERIA.map(function (cr) { return '<li><h3>' + esc(cr.name) + '</h3><p>' + esc(cr.q) + '</p>' + (cr.note ? '<p class="muted small">' + esc(cr.note) + '</p>' : '') + '</li>'; }).join('') + '</ol>' +
      '<p><a class="btn" href="#/ch/1/drills/criterion">Practise: Which criterion?</a> <a class="btn" href="#/ch/1/cases/evaluate">Case: Critique a theory</a></p></div>';
  };

  /* ===== Match game ===== */
  function matchPool(group) {
    var out = [];
    readyChapters().forEach(function (c) { (CH[c.n].match || []).forEach(function (m) { if (!group || m.group === group) out.push({ n: c.n, m: m }); }); });
    return out;
  }
  VIEWS.match = function (group) {
    group = group || 'perspective';
    var groups = { perspective: 'Which perspective?', theorist: 'Whose concept?' }, avail = {};
    matchPool().forEach(function (x) { avail[x.m.group] = (avail[x.m.group] || 0) + 1; });
    return head('Match game', 'Ten quick rounds drawn from every chapter added so far. It gets harder as the pool grows.', ['#/compare', 'Compare']) +
      '<div class="filters">' + Object.keys(groups).map(function (g) { return avail[g] ? '<a class="filter" href="#/match/' + g + '" aria-pressed="' + (g === group) + '">' + groups[g] + ' (' + avail[g] + ')</a>' : '<span class="filter is-off" title="Unlocks with Chapter 2">' + groups[g] + ' \u00b7 from Ch. 2</span>'; }).join('') + '</div><div id="runner"></div></div>';
  };
  AFTER.match = function (group) {
    group = group || 'perspective';
    var pool = matchPool(group), answers = [];
    pool.forEach(function (x) { if (answers.indexOf(x.m.a) < 0) answers.push(x.m.a); });
    var items = shuffle(pool).slice(0, 10).map(function (x, i) {
      var opts = [x.m.a].concat(shuffle(answers.filter(function (a) { return a !== x.m.a; })).slice(0, 3));
      return { key: 'match/' + i, tag: (x.m.who ? 'Theorist' : 'Concept') + ' \u00b7 Ch. ' + x.n, prompt: x.m.cue, options: opts, answer: 0, why: x.m.cue + ' \u2192 ' + x.m.a + '.' };
    });
    startRunner(items, { kind: 'match', id: group, title: 'Match game', grid: true });
  };

  /* ===== Look-alikes, diagrams, trainers, cases across chapters ===== */
  VIEWS.alike = function () { return head('Look-alikes', 'Ideas that are easy to confuse, side by side, with a rule for telling them apart.', ['#/compare', 'Compare']) + readyChapters().map(function (c) { return '<h2 class="part-h">Chapter ' + c.n + '</h2>' + (CH[c.n].lookalikes || []).map(alikeBlock).join(''); }).join('') + '</div>'; };
  VIEWS.diagrams = function () { return head('Diagrams', 'Tap any box for an explanation.') + readyChapters().map(function (c) { return '<h2 class="part-h">Chapter ' + c.n + '</h2>' + (CH[c.n].diagrams || []).map(function (dg) { return diagramBlock(c.n, dg.id); }).join(''); }).join('') + '</div>'; };
  VIEWS.trainers = function () { return head('Mini-trainers', 'Short drills on one skill each.') + readyChapters().map(function (c) { return '<h2 class="part-h">Chapter ' + c.n + '</h2>' + CH_VIEW.drills(c.n, CH[c.n]); }).join('') + '</div>'; };
  VIEWS.cases = function () { return head('Case lens', 'Practice vignettes for formulating through each theory. All cases are original practice material written for this app, labeled as such.') + readyChapters().map(function (c) { return '<h2 class="part-h">Chapter ' + c.n + '</h2>' + CH_VIEW.cases(c.n, CH[c.n]); }).join('') + '</div>'; };
  TITLES.alike = 'Look-alikes'; TITLES.trainers = 'Mini-trainers'; TITLES.cases = 'Case lens'; TITLES.hy = 'High-yield';

  /* ===== Glossary ===== */
  VIEWS.glossary = function (letter) {
    var letters = [];
    GLOSSARY.forEach(function (g) { var L = g.term.charAt(0).toUpperCase(); if (letters.indexOf(L) < 0) letters.push(L); });
    letters.sort();
    letter = letter && letters.indexOf(letter.toUpperCase()) >= 0 ? letter.toUpperCase() : '';
    var list = GLOSSARY.filter(function (g) { return !letter || g.term.charAt(0).toUpperCase() === letter; });
    return head('Glossary', GLOSSARY.length + ' terms from the book\u2019s glossary (pp. G-1 to G-15), covering all chapters.') +
      '<label class="field field--inline"><span class="sr-only">Filter terms</span><input type="search" id="gl-filter" placeholder="Filter terms\u2026" autocomplete="off"></label>' +
      '<nav class="letters" aria-label="Letters"><a href="#/glossary"' + (!letter ? ' aria-current="page"' : '') + '>All</a>' + letters.map(function (L) { return '<a href="#/glossary/' + L + '"' + (L === letter ? ' aria-current="page"' : '') + '>' + L + '</a>'; }).join('') + '</nav>' +
      '<dl class="deflist" id="gl-list">' + list.map(function (g) { return '<div class="def" data-gl="' + esc((g.term + ' ' + g.who + ' ' + g.def).toLowerCase()) + '"><dt>' + esc(g.term) + (g.who ? ' <span class="termpop__who">' + esc(g.who) + '</span>' : '') + '</dt><dd>' + esc(g.def) + '</dd></div>'; }).join('') + '</dl></div>';
  };
  AFTER.glossary = function () {
    var f = document.getElementById('gl-filter'); if (!f) return;
    f.addEventListener('input', function () {
      var q = f.value.toLowerCase().trim(), rows = document.querySelectorAll('#gl-list .def');
      for (var i = 0; i < rows.length; i++) rows[i].hidden = q && rows[i].getAttribute('data-gl').indexOf(q) < 0;
    });
  };

  /* ===== Study tools (js/tools.js): exam mode, progress, explain-it, presenter, notes, listen, summary sheet, plan ===== */
  if (typeof window.PTT_TOOLS === 'function') {
    window.PTT_TOOLS({
      VIEWS: VIEWS, AFTER: AFTER, TITLES: TITLES, CH_VIEW: CH_VIEW, CH_TABS: CH_TABS, NAV: NAV, ICONS: ICONS, sidenav: sidenav, SEARCH_INDEX: SEARCH_INDEX, EXT: EXT,
      BOOK: BOOK, CH: CH, store: store, main: main, esc: esc, richText: richText, plainText: plainText, head: head, crumb: crumb, icon: icon, meter: meter,
      plural: plural, shuffle: shuffle, has: has, readyChapters: readyChapters, chMeta: chMeta, quizItems: quizItems, appliedItems: appliedItems, bestOf: bestOf, saveBest: saveBest,
      chProgress: chProgress, allCards: allCards, cardStatus: cardStatus, dueCount: dueCount, isRead: isRead, today: today, mistakes: mistakes,
      addMistake: addMistake, clearMistake: clearMistake, originalTag: originalTag, lookupTerm: lookupTerm, diagramBlock: diagramBlock, alikeBlock: alikeBlock,
      theoristCard: theoristCard, parts: parts, route: route, missingView: missingView, reduceMotion: reduceMotion, RATING: RATING,
      setNewPerDay: function (v) { NEW_PER_DAY = +v || 20; store.set('newPerDay', NEW_PER_DAY); }, newPerDay: function () { return NEW_PER_DAY; },
      lang: function () { return lang; }, t: t, attribution: ATTRIBUTION, livesText: livesText, livesNote: livesNote
    });
  }

  /* ===== Search index ===== */
  readyChapters().forEach(function (c) {
    var d = CH[c.n];
    d.sections.forEach(function (s) { SEARCH_INDEX.push({ title: s.h, text: plainText(s.body.join(' ')), href: '#/ch/' + c.n + '/read', kind: 'Ch. ' + c.n }); });
    d.hy.forEach(function (h) { SEARCH_INDEX.push({ title: h.t, text: plainText(h.d), href: '#/ch/' + c.n + '/hy', kind: 'High-yield' }); });
    (d.lookalikes || []).forEach(function (l) { SEARCH_INDEX.push({ title: l.title, text: plainText(l.items.map(function (i2) { return i2.name + ': ' + i2.d; }).join(' ') + ' ' + l.tell), href: '#/ch/' + c.n + '/alike', kind: 'Look-alike' }); });
    (d.cases || []).forEach(function (cs) { SEARCH_INDEX.push({ title: cs.title, text: plainText(cs.vignette), href: '#/ch/' + c.n + '/cases/' + cs.id, kind: 'Case' }); });
    (d.drills || []).forEach(function (dr) { SEARCH_INDEX.push({ title: dr.title, text: dr.intro, href: '#/ch/' + c.n + '/drills/' + dr.id, kind: 'Trainer' }); });
    (d.diagrams || []).forEach(function (dg) { SEARCH_INDEX.push({ title: dg.title, text: dg.nodes.map(function (x) { return x.label + ' ' + plainText(x.text); }).join(' '), href: '#/ch/' + c.n + '/diagrams', kind: 'Diagram' }); });
    Object.keys(d.terms || {}).forEach(function (k) { SEARCH_INDEX.push({ title: k, text: d.terms[k], href: '#/ch/' + c.n + '/terms', kind: 'Term' }); });
  });
  BOOK.PERSPECTIVES.forEach(function (p) { SEARCH_INDEX.push({ title: p.name + ' perspective', text: p.gist + ' ' + p.figures.join(', '), href: '#/theorists', kind: 'Perspective' }); });
  BOOK.CHAPTERS.forEach(function (c) { SEARCH_INDEX.push({ title: 'Chapter ' + c.n + ': ' + c.title, text: c.status === 'ready' ? 'Open chapter' : 'Coming soon', href: c.status === 'ready' ? '#/ch/' + c.n : '#/chapters', kind: 'Chapter' }); });
  GLOSSARY.forEach(function (g) { SEARCH_INDEX.push({ title: g.term + (g.who ? ' (' + g.who + ')' : ''), text: g.def, href: '#/glossary/' + g.term.charAt(0).toUpperCase(), kind: 'Glossary' }); });

  /* ===== Home extras: Today's review + quick match ===== */
  window.__dueMeta = function () { return plural(dueCount(), 'card') + ' due'; };
  window.HOME_EXTRA = function () {
    var due = dueCount(), fresh = Math.min(Math.max(0, NEW_PER_DAY - newSeenToday()), allCards().filter(function (x) { return !SRS[x.key]; }).length);
    return '<div class="today"><a class="today__card" href="#/review"><span class="today__k">Today\u2019s review</span><span class="today__t">' + plural(due, 'card') + ' due \u00b7 ' + fresh + ' new</span></a>' +
      '<a class="today__card" href="#/match"><span class="today__k">Warm-up</span><span class="today__t">10-round match game</span></a></div>' + EXT.home();
  };

  /* ===== Router ===== */
  function parts() {
    var h = location.hash.replace(/^#\/?/, '');
    return h.split('/').filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
  }
  function titleFor(key) {
    if (has(TITLES, key)) return TITLES[key];
    if (has(SHELL_TITLES, key)) return t(SHELL_TITLES[key]);
    for (var i = 0; i < NAV.length; i++) if (NAV[i].href === '#/' + key) return navLabel(NAV[i]);
    return key;
  }
  function setView(key, html, title) {
    main.innerHTML = html;
    document.title = title ? title + ' — ' + APP_NAME : APP_NAME;
    buildNav();
    updateNavBadges();
  }
  function route(opts) {
    opts = opts || {};
    closeSuggest(); closeDrawer();
    var p = parts(), key = p.length ? p[0] : 'home', restoreY = null;
    if (!opts.keepScroll) {
      scrollMemo[scrollKey] = window.scrollY;                 // the page we are leaving
      scrollKey = location.hash || '#/';
      restoreY = fromHistory && scrollMemo.hasOwnProperty(scrollKey) ? scrollMemo[scrollKey] : null;
      fromHistory = false;
    }
    var html, title, args = p.slice(1);
    if (key !== 'missing' && Object.prototype.hasOwnProperty.call(VIEWS, key) && typeof VIEWS[key] === 'function') {
      html = VIEWS[key].apply(null, args); title = titleFor(key);
    } else {
      key = 'missing'; html = missingView(); title = t('notfound.title');
    }
    setView(key, html, title);
    if (AFTER[key]) AFTER[key].apply(null, args);
    if (opts.focus) main.focus({ preventScroll: true });
    if (opts.keepScroll) return;
    if (restoreY !== null) { window.requestAnimationFrame(function () { window.scrollTo(0, restoreY); }); return; }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { syncHist(); route({ focus: true }); });
  main.addEventListener('change', function (e) {   // About > Settings
    var n = e.target && e.target.name, v = e.target && e.target.value;
    if (n === 'lang') { setLang(v); var again = main.querySelector('input[name="lang"]:checked'); if (again) again.focus(); }
    else if (n === 'theme') setTheme(v);
    else if (n === 'skin' && window.Skins) Skins.set(v);
    else if (n === 'aboutTextSize') { store.set('textSize', v); applyTextSize(v); }
  });
  main.addEventListener('click', function (e) {
    var f = e.target.closest ? e.target.closest('.search-page .filter[data-kind]') : null;
    if (f) { searchKind = f.getAttribute('data-kind'); route({ keepScroll: true }); }
  });

  /* ===== Mobile tab bar: hides on scroll down, shows on scroll up ===== */
  (function initTabbar() {
    var lastY = window.scrollY, hold = 0, ticking = false;
    // Guard both: classList.add/remove rewrite the attribute even when nothing changes,
    // which would re-fire the MutationObserver below forever.
    function show() { if (document.body.classList.contains('tabbar-hidden')) document.body.classList.remove('tabbar-hidden'); }
    function hide() { if (!document.body.classList.contains('tabbar-hidden')) document.body.classList.add('tabbar-hidden'); }
    function update() {
      ticking = false;
      var y = window.scrollY, dy = y - lastY, max = document.documentElement.scrollHeight - window.innerHeight;
      var a = document.activeElement;
      var typing = !!(a && a.matches && a.matches('input, textarea, select'));
      if (Date.now() < hold || document.body.classList.contains('drawer-open') || typing || y < 80 || y > max - 80) { show(); lastY = y; }
      else if (dy > 10) { hide(); lastY = y; }
      else if (dy < -6) { show(); lastY = y; }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('hashchange', function () { hold = Date.now() + 700; show(); });
    document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches('input, textarea, select')) show(); });
    new MutationObserver(function () { if (document.body.classList.contains('drawer-open')) show(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  })();

  /* ===== Backup: export / import / undo (everything stored under PREFIX) ===== */
  var BK_APP = 'personality', BK_UNDO = BK_APP + ':undo-import';
  function bkCollect() {
    var data = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(PREFIX) === 0) data[k.slice(PREFIX.length)] = localStorage.getItem(k);
      }
    } catch (e) {}
    return data;
  }
  function bkReplace(data) {
    var keys = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PREFIX) === 0) keys.push(k); }
    keys.forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(data).forEach(function (k) { localStorage.setItem(PREFIX + k, data[k]); });
  }
  function bkSummary(data) {
    var n = Object.keys(data || {}).filter(function (k) { return k !== 'lastBackup'; }).length;
    return n ? tf(n === 1 ? 'backup.item1' : 'backup.itemN', { n: n }) : t('backup.nothing');
  }
  function bkDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString(locale(), { year: 'numeric', month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });
  }
  function bkStatus(msg, isErr) {
    var el = document.getElementById('bk-status');
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('is-error', !!isErr);
  }
  function bkPaint() {
    var meta = document.getElementById('bk-meta'), un = document.getElementById('bk-undo');
    var last = store.get('lastBackup', null);
    if (meta) meta.textContent = tf('backup.onDevice', { summary: bkSummary(bkCollect()) }) + ' ' + (last && bkDate(last) ? tf('backup.lastExported', { date: bkDate(last) }) : t('backup.notExported'));
    var has = false;
    try { has = !!localStorage.getItem(BK_UNDO); } catch (e) {}
    if (un) un.hidden = !has;
  }
  function bkExport() {
    var now = new Date();
    store.set('lastBackup', now.toISOString());
    var data = bkCollect();
    var payload = { app: BK_APP, format: 1, exported: now.toISOString(), attribution: ATTRIBUTION, summary: bkSummary(data), data: data };
    var name = BK_APP + '-backup-' + now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate()) + '.json';
    var json = JSON.stringify(payload, null, 1);
    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    var file = null;
    try { file = new File([json], name, { type: 'application/json' }); } catch (e) {}
    if (standalone && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      // Installed apps on phones cannot always download files; the share sheet can save to Files or send it on.
      navigator.share({ files: [file], title: tf('backup.shareTitle', { app: APP_NAME }) }).then(function () {
        bkStatus(t('backup.shared')); bkPaint();
      }).catch(function () { bkStatus(t('backup.exportCancelled')); });
      return;
    }
    var url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    bkStatus(tf('backup.saved', { name: name }));
    bkPaint();
  }
  function bkImport(file) {
    if (!file) return;
    var reader = new FileReader();
    var bad = tf('backup.notBackup', { app: APP_NAME });
    reader.onerror = function () { bkStatus(t('backup.unreadable'), true); };
    reader.onload = function () {
      var p;
      try { p = JSON.parse(reader.result); } catch (e) { bkStatus(bad, true); return; }
      var ok = p && p.app === BK_APP && p.data && typeof p.data === 'object' &&
        Object.keys(p.data).every(function (k) { return typeof p.data[k] === 'string' && k.length < 80; });
      if (ok) Object.keys(p.data).forEach(function (k) { try { JSON.parse(p.data[k]); } catch (e) { ok = false; } });
      if (!ok) { bkStatus(bad, true); return; }
      var msg = tf('backup.confirmImport', { date: bkDate(p.exported) || t('backup.unknownDate'), backup: bkSummary(p.data), device: bkSummary(bkCollect()) });
      if (!window.confirm(msg)) { bkStatus(t('backup.importCancelled')); return; }
      try {
        localStorage.setItem(BK_UNDO, JSON.stringify({ saved: new Date().toISOString(), data: bkCollect() }));
        bkReplace(p.data);
      } catch (e) { bkStatus(t('backup.importFailed'), true); return; }
      bkStatus(t('backup.imported'));
      setTimeout(function () { location.reload(); }, 700);
    };
    reader.readAsText(file);
  }
  function bkUndo() {
    var snap; try { snap = JSON.parse(localStorage.getItem(BK_UNDO)); } catch (e) {}
    if (!snap || !snap.data) { bkPaint(); return; }
    if (!window.confirm(tf('backup.confirmUndo', { summary: bkSummary(snap.data) }))) return;
    try { bkReplace(snap.data); localStorage.removeItem(BK_UNDO); } catch (e) { bkStatus(t('backup.undoFailed'), true); return; }
    bkStatus(t('backup.restored'));
    setTimeout(function () { location.reload(); }, 700);
  }
  (function initBackup() {
    var ex = document.getElementById('bk-export'), fi = document.getElementById('bk-file'), un = document.getElementById('bk-undo');
    if (!ex || !fi) return;
    ex.addEventListener('click', bkExport);
    fi.addEventListener('change', function () { bkImport(fi.files && fi.files[0]); fi.value = ''; });
    if (un) un.addEventListener('click', bkUndo);
    bkPaint();
  })();

  /* ===== Language switching: static markup (data-i18n / data-i18n-attr in index.html), then re-render ===== */
  function applyStatic() {
    document.documentElement.setAttribute('lang', lang);
    var els = document.querySelectorAll('[data-i18n]'), i, v;
    for (i = 0; i < els.length; i++) { v = t(els[i].getAttribute('data-i18n')); if (v !== els[i].getAttribute('data-i18n')) els[i].textContent = v; }
    els = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < els.length; i++) {
      var pairs = els[i].getAttribute('data-i18n-attr').split(';');
      for (var j = 0; j < pairs.length; j++) {
        var at = pairs[j].indexOf(':'), key = pairs[j].slice(at + 1);
        if (at > 0 && t(key) !== key) els[i].setAttribute(pairs[j].slice(0, at), t(key));
      }
    }
    var brand = document.querySelector('.brand');
    if (brand) brand.setAttribute('aria-label', tf('brand.home', { name: APP_NAME }));
    var panel = document.getElementById('textSizePanel');
    if (panel) panel.setAttribute('aria-label', t('textsize.title'));
    labelCollapse();
    applyTheme(getTheme());
  }
  function setLang(l) {
    lang = l === 'tl' ? 'tl' : 'en';
    store.set('lang', lang);
    applyStatic();
    bkPaint();
    var panel = document.getElementById('textSizePanel');
    if (panel && !panel.hidden) { panel.hidden = true; var tb = document.getElementById('textSizeBtn'); if (tb) tb.setAttribute('aria-expanded', 'false'); }
    route({ keepScroll: true });   // re-render the current view and the menu in the new language
  }

  /* ===== Start ===== */
  applyStatic();
  route();

  /* ===== Service worker (https or localhost only) ===== */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
