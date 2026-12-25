/* Study tools for the Personality Theories Trainer. Loaded BEFORE js/app.js; app.js calls window.PTT_TOOLS(api) once.
   Routes: #/exam[/run|/result]  #/progress  #/plan  #/explain  #/notes  #/present/N[/slide]  #/sheet/N
   Chapter tab: #/ch/N/explain.  Deep link to a section: #/ch/N/read/<section id>.
   Storage (under the app prefix): stats, days, exams, explain, notes, marks, plan, newPerDay, listen. */
window.PTT_TOOLS = function (A) {
  'use strict';
  var VIEWS = A.VIEWS, AFTER = A.AFTER, TITLES = A.TITLES, CH_VIEW = A.CH_VIEW, CH = A.CH, BOOK = A.BOOK, EXT = A.EXT;
  var store = A.store, esc = A.esc, rich = A.richText, plain = A.plainText, head = A.head, icon = A.icon, meter = A.meter, plural = A.plural, main = A.main;

  /* ----- icons + menu entries ----- */
  A.ICONS.timer = '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 3h5M12 3v3"/>';
  A.ICONS.target = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12h.01"/>';
  A.ICONS.pencil = '<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5zM14.5 6l3 3"/>';
  A.ICONS.bookmark = '<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>';
  A.ICONS.speak = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>';
  A.ICONS.slides = '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>';
  A.ICONS.sheet = '<path d="M7 8V3.5h10V8M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 5 8h14a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 19 17h-2M7 13.5h10v7H7z"/>';
  function addNav(after, entry) {
    for (var i = 0; i < A.NAV.length; i++) if (A.NAV[i].href === after) { A.NAV.splice(i + 1, 0, entry); return; }
    A.NAV.push(entry);
  }
  addNav('#/quiz', { label: 'Exam mode', href: '#/exam', icon: 'timer', group: 'Study', meta: 'Timed mixed exam' });
  addNav('#/hy', { label: 'Progress', href: '#/progress', icon: 'target', group: 'Study', tile: false });
  addNav('#/progress', { label: 'Study plan', href: '#/plan', icon: 'calendar', group: 'Study', tile: false });
  addNav('#/trainers', { label: 'Explain it', href: '#/explain', icon: 'pencil', group: 'Practice', meta: 'Say it in your own words' });
  addNav('#/glossary', { label: 'Notes and bookmarks', href: '#/notes', icon: 'bookmark', group: 'Reference', tile: false });
  TITLES.present = 'Presenter'; TITLES.sheet = 'Summary sheet'; TITLES.exam = 'Exam mode';

  /* ----- small helpers ----- */
  function rc() { return A.readyChapters(); }
  function secOf(n, id) { var d = CH[n], i; if (!d) return null; for (i = 0; i < d.sections.length; i++) if (d.sections[i].id === id) return d.sections[i]; return null; }
  function secHref(n, id) { return '#/ch/' + n + '/read/' + encodeURIComponent(id); }
  function dayToDate(dn) { return new Date(dn * 86400000 + new Date().getTimezoneOffset() * 60000 + 43200000); }
  function fmtDay(dn, year) { try { return dayToDate(dn).toLocaleDateString(undefined, year ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' }); } catch (e) { return String(dn); } }
  function isoToDay(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000) : null; }
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function dot(t) { return /[.?!]$/.test(t) ? t : t + '.'; }
  function obj(k) { return store.get(k, {}) || {}; }

  /* ===== Activity (study streak) and per-question statistics ===== */
  function active() {
    var d = obj('days'), t = A.today();
    if (d[t]) return;
    d[t] = 1;
    var ks = Object.keys(d);
    if (ks.length > 400) ks.sort(function (a, b) { return a - b; }).slice(0, ks.length - 400).forEach(function (k) { delete d[k]; });
    store.set('days', d);
  }
  function streak() { var d = obj('days'), t = A.today(), n = 0; if (!d[t]) t--; while (d[t]) { n++; t--; } return n; }
  function stat(it, ok) {
    if (!it || !it.key || it.ch == null) return;
    var s = obj('stats'), v = s[it.key] || [0, 0];
    v[1]++; if (ok) v[0]++;
    s[it.key] = v; store.set('stats', s);
  }
  EXT.active = active;
  EXT.answered = function (it, ok, kind) { active(); if (kind === 'quiz') stat(it, ok); };
  EXT.verdict = function (it, ok) {
    var s = !ok && it.sec && it.ch != null ? secOf(it.ch, it.sec) : null;
    return s ? '<p class="reread"><a href="' + secHref(it.ch, s.id) + '">' + icon('book', 'reread__ico') + 'Re-read: ' + (it.applied ? 'Ch. ' + it.ch + ', ' : '') + esc(s.h) + '</a></p>' : '';
  };
  EXT.missedLink = function (it) {
    var s = it.sec && it.ch != null ? secOf(it.ch, it.sec) : null;
    return s ? ' <a class="reread-inline" href="' + secHref(it.ch, s.id) + '">Re-read ' + (it.applied ? 'Ch. ' + it.ch + ', ' : '') + '\u201c' + esc(s.h) + '\u201d</a>' : '';
  };
  /* Sections ranked by quiz accuracy (needs at least 2 answers in the section). */
  function sectionStats() {
    var st = obj('stats'), out = [];
    rc().forEach(function (c) {
      var by = {};
      (CH[c.n].quiz || []).forEach(function (q) {
        var v = st['ch' + c.n + '/' + q.id]; if (!v || !q.sec) return;
        var b = by[q.sec] = by[q.sec] || [0, 0]; b[0] += v[0]; b[1] += v[1];
      });
      Object.keys(by).forEach(function (sid) { var s = secOf(c.n, sid); if (s && by[sid][1] >= 2) out.push({ n: c.n, sec: s, right: by[sid][0], total: by[sid][1], pct: pct(by[sid][0], by[sid][1]) }); });
    });
    return out.sort(function (a, b) { return a.pct - b.pct; });
  }
  function weakAreas() { return sectionStats().filter(function (x) { return x.pct < 70; }); }

  /* ===== Reading view extras: bookmark, note, listen; chapter action bar; deep link to a section ===== */
  var TTS = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  var VO = window.PTT_LISTEN ? window.PTT_LISTEN(A) : null;   // shared player (js/listen.js); without it the older Listen bar below is used
  EXT.chActions = function (n) {
    return '<div class="ch-actions no-print">' +
      (TTS || VO ? '<button type="button" class="chipbtn" data-listen-ch="' + n + '"' + (VO ? VO.attr(n, 'read') : '') + '>' + icon('speak', 'chipbtn__ico') + '<span>' + (VO ? VO.label(n, 'read') : 'Listen') + '</span></button>' : '') +
      '<a class="chipbtn" href="#/present/' + n + '">' + icon('slides', 'chipbtn__ico') + 'Present</a>' +
      '<a class="chipbtn" href="#/sheet/' + n + '">' + icon('sheet', 'chipbtn__ico') + 'Summary sheet</a></div>';
  };
  EXT.sec = function (n, s) {
    var k = 'ch' + n + '/' + s.id, marked = !!obj('marks')[k], note = obj('notes')[k] || '';
    return '<div class="sec-tools no-print">' +
      '<button type="button" class="chipbtn" data-mark="' + esc(k) + '" aria-pressed="' + marked + '">' + icon('bookmark', 'chipbtn__ico') + '<span>' + (marked ? 'Bookmarked' : 'Bookmark') + '</span></button>' +
      '<button type="button" class="chipbtn" data-note-toggle="' + esc(k) + '" aria-expanded="' + !!note + '">' + icon('pencil', 'chipbtn__ico') + (note ? 'Your note' : 'Add note') + '</button>' +
      (TTS || VO ? '<button type="button" class="chipbtn" data-listen-sec="' + n + '/' + esc(s.id) + '">' + icon('speak', 'chipbtn__ico') + 'Listen</button>' : '') + '</div>' +
      '<label class="field sec-note"' + (note ? '' : ' hidden') + '><span>Your note on this section (saved on this device)</span><textarea rows="3" data-note="' + esc(k) + '">' + esc(note) + '</textarea></label>';
  };
  EXT.hyActions = function (n) {
    return TTS || VO ? '<div class="ch-actions no-print"><button type="button" class="chipbtn" data-listen-hy="' + n + '"' + (VO ? VO.attr(n, 'high-yield') : '') + '>' + icon('speak', 'chipbtn__ico') + '<span>' + (VO ? VO.label(n, 'high-yield') : 'Listen') + '</span></button></div>' : '';
  };
  A.sidenav.addEventListener('click', function (e) { if (VO && e.target.closest('[data-more="voice"]')) setTimeout(VO.settings, 0); });
  EXT.afterCh = function (n, tab, id) {
    if (VO) VO.mark();
    if (tab === 'read' && id) window.setTimeout(function () { var el = document.getElementById('sec-' + id); if (el) el.scrollIntoView({ block: 'start' }); }, 80);
  };
  main.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var b = e.target.closest('[data-mark]');
    if (b) {
      var m = obj('marks'), k = b.getAttribute('data-mark');
      if (m[k]) delete m[k]; else m[k] = A.today();
      store.set('marks', m);
      if (b.hasAttribute('data-mark-remove')) { A.route({ keepScroll: true }); return; }
      var jl = main.querySelectorAll('.jumpnav a[data-sec="' + k.replace(/^ch\d+\//, '') + '"]'); for (var ji = 0; ji < jl.length; ji++) jl[ji].classList.toggle('is-bm', !!m[k]);
      b.setAttribute('aria-pressed', String(!!m[k])); var sp = b.querySelector('span'); if (sp) sp.textContent = m[k] ? 'Bookmarked' : 'Bookmark';
      return;
    }
    b = e.target.closest('[data-note-toggle]');
    if (b) {
      var f = b.parentNode.nextElementSibling;
      if (f && f.classList.contains('sec-note')) { f.hidden = !f.hidden; b.setAttribute('aria-expanded', String(!f.hidden)); if (!f.hidden) f.querySelector('textarea').focus(); }
      return;
    }
    b = e.target.closest('[data-listen-ch]'); if (b) { listenChapter(+b.getAttribute('data-listen-ch')); return; }
    b = e.target.closest('[data-listen-sec]'); if (b) { var p = b.getAttribute('data-listen-sec').split('/'); listenChapter(+p[0], p.slice(1).join('/')); return; }
    b = e.target.closest('[data-listen-hy]'); if (b) { listenHY(+b.getAttribute('data-listen-hy')); return; }
    b = e.target.closest('[data-print]'); if (b) { window.print(); return; }
    b = e.target.closest('[data-notes-export]'); if (b) { exportNotes(); return; }
  });
  main.addEventListener('input', function (e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-note');
    if (!k) return;
    var n = obj('notes'); if (e.target.value.trim()) n[k] = e.target.value; else delete n[k];
    store.set('notes', n);
  });

  /* ===== Notes and bookmarks ===== */
  function keyParts(k) { var m = /^ch(\d+)\/(.+)$/.exec(k); return m ? { n: +m[1], sec: secOf(+m[1], m[2]) } : null; }
  function noteList() {
    var notes = obj('notes'), out = [];
    Object.keys(notes).forEach(function (k) { var p = keyParts(k); if (p && p.sec) out.push({ k: k, n: p.n, sec: p.sec, text: notes[k] }); });
    return out.sort(function (a, b) { return a.n - b.n; });
  }
  VIEWS.notes = function () {
    var marks = obj('marks'), ml = [], nl = noteList(), cn = obj('caseNotes'), cl = [];
    Object.keys(marks).forEach(function (k) { var p = keyParts(k); if (p && p.sec) ml.push({ k: k, n: p.n, sec: p.sec }); });
    ml.sort(function (a, b) { return a.n - b.n; });
    Object.keys(cn).forEach(function (k) {
      var m = /^ch(\d+)\/(.+)$/.exec(k); if (!m || !CH[+m[1]] || !String(cn[k]).trim()) return;
      (CH[+m[1]].cases || []).forEach(function (c) { if (c.id === m[2]) cl.push({ n: +m[1], c: c, text: cn[k] }); });
    });
    var h = head('Notes and bookmarks', 'Sections you bookmarked and the notes you wrote. They are saved on this device and included in the backup.');
    if (!ml.length && !nl.length && !cl.length) return h + '<div class="empty"><h2>Nothing saved yet</h2><p>Open a chapter\u2019s Read tool and use <strong>Bookmark</strong> or <strong>Add note</strong> under any section.</p><p><a class="btn btn--solid" href="#/chapters">Open chapters</a></p></div></div>';
    return h +
      (ml.length ? '<h2>Bookmarks</h2>' + ml.map(function (x) {
        return '<div class="note-row"><a href="' + secHref(x.n, x.sec.id) + '"><span class="eyebrow">Chapter ' + x.n + ' \u00b7 p. ' + esc(x.sec.p) + '</span><strong>' + esc(x.sec.h) + '</strong></a><button type="button" class="chipbtn" data-mark="' + esc(x.k) + '" data-mark-remove aria-label="Remove bookmark: ' + esc(x.sec.h) + '">Remove</button></div>';
      }).join('') : '') +
      (nl.length ? '<h2>Section notes</h2>' + nl.map(function (x) {
        return '<div class="card note-card"><p class="eyebrow">Chapter ' + x.n + ' \u00b7 <a href="' + secHref(x.n, x.sec.id) + '">' + esc(x.sec.h) + '</a></p><label class="field"><span class="sr-only">Note on ' + esc(x.sec.h) + '</span><textarea rows="3" data-note="' + esc(x.k) + '">' + esc(x.text) + '</textarea></label></div>';
      }).join('') : '') +
      (cl.length ? '<h2>Case formulations</h2>' + cl.map(function (x) {
        return '<div class="card note-card"><p class="eyebrow">Chapter ' + x.n + ' \u00b7 <a href="#/ch/' + x.n + '/cases/' + esc(x.c.id) + '">' + esc(x.c.title) + '</a></p><p class="pre">' + esc(x.text) + '</p></div>';
      }).join('') : '') +
      '<p class="no-print"><button type="button" class="btn" data-notes-export>Download notes as a text file</button></p></div>';
  };
  function exportNotes() {
    var lines = [BOOK.title + ' \u2014 my notes', ''];
    noteList().forEach(function (x) { lines.push('Chapter ' + x.n + ' \u00b7 ' + x.sec.h + ' (p. ' + x.sec.p + ')', x.text, ''); });
    var cn = obj('caseNotes');
    Object.keys(cn).forEach(function (k) { if (String(cn[k]).trim()) lines.push('Case formulation \u00b7 ' + k, cn[k], ''); });
    try {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' }));
      a.download = 'personality-notes.txt'; document.body.appendChild(a); a.click();
      window.setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    } catch (e) { /* download unavailable */ }
  }

  /* ===== Listen mode (the device's built-in voice; works offline where the device has an offline voice) ===== */
  var L = null, lbar = null, ltoken = 0;
  function sentences(txt) {
    var raw = String(txt).match(/[^.!?]+[.!?]+["')\u201d\u2019]*\s*|[^.!?]+$/g) || [], out = [], buf = '';
    raw.forEach(function (r) { buf += r; if (buf.trim().length >= 40) { out.push(buf.trim()); buf = ''; } });
    if (buf.trim()) out.push(buf.trim());
    return out;
  }
  function segFor(s) {
    var txt = [s.h + '.'].concat(s.body.map(plain));
    if (s.points && s.points.length) txt = txt.concat(['Key points.'], s.points.map(plain));
    var sent = []; txt.forEach(function (t) { sent = sent.concat(sentences(t)); });
    return { id: s.id, h: s.h, sent: sent };
  }
  function listenChapter(n, fromSec) {
    var d = CH[n]; if (!d) return;
    if (VO) { if (fromSec) VO.section(n, fromSec); else VO.toggle(n, 'read'); return; }
    if (!TTS) return;
    var segs = d.sections.map(segFor), si = 0;
    if (fromSec) segs.forEach(function (g, i) { if (g.id === fromSec) si = i; });
    startListen({ n: n, label: 'Chapter ' + n, segs: segs, si: si, ki: 0 });
  }
  function listenHY(n) {
    var d = CH[n]; if (!d) return;
    if (VO) { VO.toggle(n, 'high-yield'); return; }
    if (!TTS) return;
    startListen({ n: n, label: 'Chapter ' + n + ' high-yield', segs: d.hy.map(function (h, i) { return { id: null, h: (i + 1) + '. ' + h.t, sent: sentences(dot(h.t) + ' ' + plain(h.d)) }; }), si: 0, ki: 0 });
  }
  function voice() {
    var vs = [], pref = (obj('listen').voice || '');
    try { vs = window.speechSynthesis.getVoices() || []; } catch (e) {}
    var en = vs.filter(function (v) { return /^en/i.test(v.lang); }), i;
    for (i = 0; i < en.length; i++) if (en[i].name === pref) return en[i];
    for (i = 0; i < en.length; i++) if (en[i].default) return en[i];
    return en[0] || null;
  }
  function startListen(state) {
    stopListen(true);
    L = state; L.playing = true; L.rate = +obj('listen').rate || 1;
    if (!lbar) {
      lbar = document.createElement('div'); lbar.className = 'listenbar no-print'; lbar.setAttribute('role', 'region'); lbar.setAttribute('aria-label', 'Listen mode');
      document.body.appendChild(lbar);
      lbar.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-l]'); if (!b || !L) return;
        var a = b.getAttribute('data-l');
        if (a === 'toggle') { L.playing = !L.playing; if (L.playing) speak(); else { ltoken++; window.speechSynthesis.cancel(); } paintListen(); }
        else if (a === 'prev') { L.si = Math.max(0, L.ki > 1 ? L.si : L.si - 1); L.ki = 0; L.playing = true; speak(); paintListen(); }
        else if (a === 'next') { if (L.si + 1 < L.segs.length) { L.si++; L.ki = 0; L.playing = true; speak(); paintListen(); } else stopListen(); }
        else if (a === 'stop') stopListen();
      });
      lbar.addEventListener('change', function (e) {
        if (e.target.name !== 'lrate' || !L) return;
        L.rate = +e.target.value || 1; var o = obj('listen'); o.rate = L.rate; store.set('listen', o);
        if (L.playing) speak();
      });
    }
    lbar.hidden = false; document.body.classList.add('listening');
    paintListen(); speak();
  }
  function paintListen() {
    if (!lbar || !L) return;
    var g = L.segs[L.si], rates = [0.8, 1, 1.2, 1.5];
    lbar.innerHTML = '<div class="listenbar__txt"><span class="listenbar__k">' + esc(L.label) + ' \u00b7 ' + (L.si + 1) + ' of ' + L.segs.length + '</span><span class="listenbar__t">' + esc(g ? g.h : '') + '</span></div>' +
      '<div class="listenbar__ctl"><button type="button" class="lbtn" data-l="prev" aria-label="Previous section"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14M19 5l-9 7 9 7z" fill="currentColor"/></svg></button>' +
      '<button type="button" class="lbtn listenbar__play" data-l="toggle" aria-label="' + (L.playing ? 'Pause' : 'Play') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + (L.playing ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>' : '<path d="M8 5v14l11-7z" fill="currentColor"/>') + '</svg></button>' +
      '<button type="button" class="lbtn" data-l="next" aria-label="Next section"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 5v14M5 5l9 7-9 7z" fill="currentColor"/></svg></button>' +
      '<label class="listenbar__rate"><span class="sr-only">Speed</span><select name="lrate">' + rates.map(function (r) { return '<option value="' + r + '"' + (r === L.rate ? ' selected' : '') + '>' + r + '\u00d7</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="lbtn" data-l="stop" aria-label="Stop listening"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>';
    var old = main.querySelector('.sec.is-speaking'); if (old) old.classList.remove('is-speaking');
    if (g && g.id) { var el = document.getElementById('sec-' + g.id); if (el) el.classList.add('is-speaking'); }
  }
  function speak() {
    if (!L) return;
    var g = L.segs[L.si];
    if (!g) { stopListen(); return; }
    if (L.ki >= g.sent.length) { L.si++; L.ki = 0; if (L.si >= L.segs.length) { stopListen(); return; } paintListen(); g = L.segs[L.si]; }
    var my = ++ltoken, u;
    try {
      window.speechSynthesis.cancel();
      u = new window.SpeechSynthesisUtterance(g.sent[L.ki]);
      var v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en';
      u.rate = L.rate;
      u.onend = function () { if (my !== ltoken || !L || !L.playing) return; L.ki++; speak(); };
      u.onerror = function (ev) { if (my !== ltoken || !L) return; if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return; L.playing = false; paintListen(); };
      window.speechSynthesis.speak(u);
    } catch (e) { stopListen(); }
  }
  function stopListen(quiet) {
    ltoken++;
    try { if (TTS) window.speechSynthesis.cancel(); } catch (e) {}
    L = null;
    if (lbar && !quiet) lbar.hidden = true;
    if (!quiet) document.body.classList.remove('listening');
    var old = main.querySelector('.sec.is-speaking'); if (old) old.classList.remove('is-speaking');
  }
  window.addEventListener('pagehide', function () { stopListen(); });
  window.addEventListener('hashchange', function () {
    if (L && location.hash.indexOf('#/ch/' + L.n) !== 0) stopListen();
    if (location.hash.indexOf('#/present/') !== 0) leavePresent();
    if (location.hash.indexOf('#/exam/run') !== 0) stopClock();
  });

  /* ===== Explain it (free recall with a model answer and self-rating) ===== */
  var RATES = [['Missed it', 'bad'], ['Partly', 'mid'], ['Got it', 'good']];
  function explainBlock(n, x) {
    var k = 'ch' + n + '/' + x.id, r = obj('explain')[k], s = x.sec ? secOf(n, x.sec) : null;
    return '<article class="explain" data-explain="' + esc(k) + '"><h3>' + rich(x.q) + '</h3>' +
      '<label class="field"><span>Say it aloud, or type your answer (practice box, not saved)</span><textarea rows="3"></textarea></label>' +
      '<details class="lens"><summary><span class="lens__n">\u2713</span>Model answer<span class="lens__show">Reveal</span></summary>' +
      '<p>' + rich(x.a) + '</p><p class="explain__k">A good answer covers:</p><ul class="explain__pts">' + x.points.map(function (p) { return '<li><label><input type="checkbox"> <span>' + rich(p) + '</span></label></li>'; }).join('') + '</ul>' +
      (s ? '<p><a href="' + secHref(n, s.id) + '">Re-read: ' + esc(s.h) + '</a></p>' : '') +
      '<div class="explain__rate" role="group" aria-label="How did you do?"><span>How did you do?</span>' + RATES.map(function (o, i) {
        return '<button type="button" class="filter xrate xrate--' + o[1] + '" data-xrate="' + i + '" aria-pressed="' + (r && r.r === i) + '">' + o[0] + '</button>';
      }).join('') + '</div></details></article>';
  }
  function explainTally(chs) {
    var e = obj('explain'), tot = 0, got = 0;
    chs.forEach(function (n) { (CH[n].explain || []).forEach(function (x) { tot++; var r = e['ch' + n + '/' + x.id]; if (r && r.r === 2) got++; }); });
    return { tot: tot, got: got };
  }
  CH_VIEW.explain = function (n, d) {
    var t = explainTally([n]);
    return '<p class="muted">Answer in your own words before you look. <span data-explain-tally>' + t.got + ' of ' + t.tot + '</span> marked \u201cGot it\u201d.</p>' + d.explain.map(function (x) { return explainBlock(n, x); }).join('');
  };
  VIEWS.explain = function () {
    var chs = rc().filter(function (c) { return CH[c.n].explain && CH[c.n].explain.length; }), t = explainTally(chs.map(function (c) { return c.n; }));
    return head('Explain it', 'Open questions to answer aloud, as in an oral exam or case conference. Reveal the model answer, tick what you covered, then rate yourself. <span data-explain-tally>' + t.got + ' of ' + t.tot + '</span> marked \u201cGot it\u201d.') +
      chs.map(function (c) { return '<h2 class="part-h">Chapter ' + c.n + ' \u00b7 ' + esc(c.short) + '</h2>' + CH[c.n].explain.map(function (x) { return explainBlock(c.n, x); }).join(''); }).join('') + '</div>';
  };
  main.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-xrate]'); if (!b) return;
    var art = b.closest('[data-explain]'), k = art.getAttribute('data-explain'), o = obj('explain'), v = +b.getAttribute('data-xrate');
    o[k] = { r: v, d: A.today() }; store.set('explain', o); active();
    var bs = art.querySelectorAll('[data-xrate]'); for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', String(bs[i] === b));
    var tl = main.querySelector('[data-explain-tally]'), p = A.parts();
    if (tl) { var chs = p[0] === 'ch' ? [+p[1]] : rc().map(function (c) { return c.n; }), t = explainTally(chs.filter(function (n) { return CH[n] && CH[n].explain; })); tl.textContent = t.got + ' of ' + t.tot; }
  });

  /* ===== Exam mode ===== */
  var EX = null, clock = null;
  function stopClock() { if (clock) { window.clearInterval(clock); clock = null; } }
  function examHistory() { return store.get('exams', []) || []; }
  VIEWS.exam = function (mode) {
    if (mode === 'run') return EX && !EX.done ? '<div class="wrap page"><div id="exam"></div></div>' : examSetup();
    if (mode === 'result') return EX && EX.done ? examResult() : examSetup();
    return examSetup();
  };
  function examSetup() {
    var chs = rc(), o = obj('examOpts'), total = 0, hist = examHistory();
    chs.forEach(function (c) { total += (CH[c.n].quiz || []).length; });
    function seg(name, opts, cur) { return '<span class="seg" role="radiogroup">' + opts.map(function (x) { return '<label><input type="radio" name="' + name + '" value="' + x[0] + '"' + (String(x[0]) === String(cur) ? ' checked' : '') + '><span>' + x[1] + '</span></label>'; }).join('') + '</span>'; }
    return head('Exam mode', 'A timed, mixed exam with no feedback until you submit. Afterwards you get a breakdown by chapter and topic, and links back to the sections you missed.') +
      '<form class="card exam-setup" data-exam-setup><fieldset><legend>Chapters</legend><div class="exam-chs">' + chs.map(function (c) {
        return '<label class="check"><input type="checkbox" name="ch" value="' + c.n + '" checked> <span>Ch. ' + c.n + ' \u00b7 ' + esc(c.short) + ' <span class="muted">(' + (CH[c.n].quiz || []).length + ')</span></span></label>';
      }).join('') + '</div></fieldset>' +
      '<fieldset><legend>Type of questions</legend>' + seg('src', [['ch', 'Chapter'], ['ap', 'Applied'], ['mix', 'Both']], o.src || 'ch') +
      '<p class="muted small">Applied questions are original practice that compares four theorists. One is asked only when the chapters of all four are ticked. Both makes about a third of the exam applied.</p></fieldset>' +
      '<fieldset><legend>Number of questions</legend>' + seg('count', [[10, '10'], [20, '20'], [30, '30'], [0, 'All']], o.count == null ? 20 : o.count) + '</fieldset>' +
      '<fieldset><legend>Time per question</legend>' + seg('secs', [[45, '45 s'], [60, '60 s'], [90, '90 s'], [0, 'Untimed']], o.secs == null ? 60 : o.secs) + '</fieldset>' +
      '<p class="muted small" data-exam-avail role="status">' + total + ' chapter questions and ' + A.appliedItems(chs.map(function (c) { return c.n; })).length + ' applied questions in the ticked chapters.</p>' +
      '<p><button type="submit" class="btn btn--solid">Start exam</button></p></form>' +
      (hist.length ? '<h2>Past exams</h2>' + historyTable(hist) : '') + '</div>';
  }
  function pickedChs(f) { return Array.prototype.map.call(f.querySelectorAll('input[name="ch"]:checked'), function (x) { return +x.value; }); }
  main.addEventListener('change', function (e) {
    var f = e.target.closest && e.target.closest('[data-exam-setup]'); if (!f) return;
    var c = pickedChs(f), m = f.querySelector('[data-exam-avail]');
    if (m) m.textContent = A.quizItems(c).length + ' chapter questions and ' + A.appliedItems(c).length + ' applied questions in the ticked chapters.';
  });
  function historyTable(hist) {
    return '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Score</th><th>Questions</th><th>Time</th></tr></thead><tbody>' + hist.slice(0, 10).map(function (h) {
      return '<tr><td>' + esc(fmtDay(h.d, true)) + '</td><td><strong>' + pct(h.r, h.n) + '%</strong></td><td>' + h.r + ' / ' + h.n + (h.src === 'ap' ? ' <span class="muted">applied</span>' : h.src === 'mix' ? ' <span class="muted">mixed</span>' : '') + '</td><td>' + mmss(h.s) + (h.lim ? ' of ' + mmss(h.lim) : '') + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  main.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.hasAttribute && f.hasAttribute('data-exam-setup')) {
      e.preventDefault();
      var chs = pickedChs(f), msg = f.querySelector('[data-exam-avail]');
      if (!chs.length) { if (msg) msg.textContent = 'Tick at least one chapter.'; return; }
      var count = +(f.querySelector('input[name="count"]:checked') || {}).value || 0, secs = +(f.querySelector('input[name="secs"]:checked') || {}).value || 0;
      var src = (f.querySelector('input[name="src"]:checked') || {}).value || 'ch', ap = src === 'ch' ? [] : A.appliedItems(chs), items;
      if (src === 'ap' && !ap.length) { if (msg) msg.textContent = 'No applied question fits these chapters. Each one compares four theorists, so tick more chapters.'; return; }
      store.set('examOpts', { count: count, secs: secs, src: src });
      if (src === 'ap') items = ap;
      else {
        items = A.quizItems(chs);
        if (src === 'mix') { if (count) ap = ap.slice(0, Math.round(count / 3)); items = A.shuffle(ap.concat(count ? items.slice(0, count - ap.length) : items)); }
      }
      if (count) items = items.slice(0, count);
      items.forEach(function (it) { it._order = A.shuffle(it.options.map(function (x, k) { return k; })); });
      EX = { items: items, ans: items.map(function () { return null; }), flag: {}, i: 0, start: Date.now(), limit: secs ? secs * items.length : 0, done: false, chs: chs, src: src, confirm: false };
      location.hash = '#/exam/run';
    } else if (f.hasAttribute && f.hasAttribute('data-plan-form')) {
      e.preventDefault();
      var v = f.querySelector('input[name="target"]').value, dn = isoToDay(v);
      if (dn == null || dn <= A.today()) { var m = f.querySelector('[data-plan-msg]'); if (m) m.textContent = 'Choose a date after today.'; return; }
      store.set('plan', { target: v, start: A.today() }); A.route({ keepScroll: true });
    }
  });
  AFTER.exam = function (mode) {
    stopClock();
    if (mode !== 'run' || !EX || EX.done) return;
    paintExam();
    clock = window.setInterval(function () {
      if (!EX || EX.done) { stopClock(); return; }
      var el = document.getElementById('exam-clock'); if (!el) return;
      var used = (Date.now() - EX.start) / 1000;
      if (EX.limit && used >= EX.limit) { finishExam(); return; }
      el.textContent = EX.limit ? mmss(EX.limit - used) + ' left' : mmss(used);
      if (EX.limit && EX.limit - used <= 60) el.classList.add('is-low');
    }, 500);
  };
  function paintExam() {
    var el = document.getElementById('exam'); if (!el || !EX) return;
    var it = EX.items[EX.i], n = EX.items.length, left = EX.ans.filter(function (a) { return a === null; }).length, used = (Date.now() - EX.start) / 1000;
    el.innerHTML = '<div class="q-card exam"><div class="q-card__top"><span>Question ' + (EX.i + 1) + ' of ' + n + '</span><span id="exam-clock" class="exam__clock" aria-label="Time">' + (EX.limit ? mmss(EX.limit - used) + ' left' : mmss(used)) + '</span></div>' +
      '<div class="q-bar">' + meter(pct(n - left, n)) + '</div>' +
      (it.applied ? '<p class="q-card__src">Original practice</p>' : '') +
      '<p class="q-card__q">' + rich(it.prompt) + '</p><div class="opts" role="group" aria-label="Answers">' + it._order.map(function (k, pos) {
        return '<button type="button" class="opt' + (EX.ans[EX.i] === k ? ' is-picked' : '') + '" data-xopt="' + k + '" aria-pressed="' + (EX.ans[EX.i] === k) + '"><span class="opt__k">' + (pos + 1) + '</span><span>' + esc(it.options[k]) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="exam__nav"><button type="button" class="btn" data-x="prev"' + (EX.i === 0 ? ' disabled' : '') + '>Back</button>' +
      '<button type="button" class="btn" data-x="flag" aria-pressed="' + !!EX.flag[EX.i] + '">' + (EX.flag[EX.i] ? 'Flagged' : 'Flag') + '</button>' +
      (EX.i + 1 < n ? '<button type="button" class="btn btn--solid" data-x="next">Next</button>' : '<button type="button" class="btn btn--solid" data-x="submit">Submit</button>') + '</div>' +
      '<div class="exam__grid" role="group" aria-label="Jump to a question">' + EX.items.map(function (x, i) {
        return '<button type="button" class="exam__n' + (i === EX.i ? ' is-on' : '') + (EX.ans[i] !== null ? ' is-done' : '') + (EX.flag[i] ? ' is-flag' : '') + '" data-xgo="' + i + '" aria-label="Question ' + (i + 1) + (EX.ans[i] !== null ? ', answered' : ', not answered') + (EX.flag[i] ? ', flagged' : '') + '">' + (i + 1) + '</button>';
      }).join('') + '</div>' +
      '<p class="exam__end">' + (EX.confirm ? '<span role="status">' + (left ? plural(left, 'question') + ' not answered. ' : '') + 'Submit the exam?</span> <button type="button" class="btn btn--solid" data-x="submit-yes">Yes, submit</button> <button type="button" class="btn" data-x="submit-no">Keep working</button>'
        : (EX.i + 1 < n ? '<button type="button" class="btn" data-x="submit">Submit exam</button>' : '')) + '</p></div>';
  }
  main.addEventListener('click', function (e) {
    if (!EX || EX.done || !e.target.closest || !document.getElementById('exam')) return;
    var o = e.target.closest('[data-xopt]');
    if (o) { var k = +o.getAttribute('data-xopt'); EX.ans[EX.i] = EX.ans[EX.i] === k ? null : k; paintExam(); var again = main.querySelector('[data-xopt="' + k + '"]'); if (again) again.focus(); return; }
    var g = e.target.closest('[data-xgo]'); if (g) { EX.i = +g.getAttribute('data-xgo'); EX.confirm = false; paintExam(); return; }
    var b = e.target.closest('[data-x]'); if (!b) return;
    var a = b.getAttribute('data-x');
    if (a === 'prev' && EX.i > 0) EX.i--;
    else if (a === 'next' && EX.i + 1 < EX.items.length) EX.i++;
    else if (a === 'flag') { if (EX.flag[EX.i]) delete EX.flag[EX.i]; else EX.flag[EX.i] = 1; }
    else if (a === 'submit') EX.confirm = true;
    else if (a === 'submit-no') EX.confirm = false;
    else if (a === 'submit-yes') { finishExam(); return; }
    paintExam();
    var f = main.querySelector(a === 'submit' ? '[data-x="submit-yes"]' : '[data-x="' + a + '"]') || main.querySelector('.opt'); if (f) f.focus();
  });
  document.addEventListener('keydown', function (e) {
    if (!EX || EX.done || !document.getElementById('exam') || e.metaKey || e.ctrlKey || e.altKey) return;
    var it = EX.items[EX.i];
    if (/^[1-9]$/.test(e.key) && it._order[+e.key - 1] != null) { e.preventDefault(); EX.ans[EX.i] = it._order[+e.key - 1]; paintExam(); }
    else if (e.key === 'ArrowRight' && EX.i + 1 < EX.items.length) { EX.i++; EX.confirm = false; paintExam(); }
    else if (e.key === 'ArrowLeft' && EX.i > 0) { EX.i--; EX.confirm = false; paintExam(); }
  });
  function finishExam() {
    if (!EX || EX.done) return;
    stopClock();
    EX.done = true; EX.used = Math.min(EX.limit || Infinity, (Date.now() - EX.start) / 1000);
    var right = 0;
    EX.items.forEach(function (it, i) {
      var ok = EX.ans[i] === it.answer; if (ok) right++;
      stat(it, ok);
      if (ok) A.clearMistake(it.key); else A.addMistake(it.key);
    });
    EX.right = right; active();
    var h = examHistory(), row = { d: A.today(), r: right, n: EX.items.length, s: Math.round(EX.used), lim: EX.limit, chs: EX.chs };
    if (EX.src !== 'ch') row.src = EX.src;
    h.unshift(row); store.set('exams', h.slice(0, 30));
    A.saveBest('exam', EX.src === 'ap' ? 'applied' : EX.src === 'mix' ? 'mixed' : 'all',   // applied and mixed exams keep their own best score
      pct(right, EX.items.length));
    if (location.hash === '#/exam/result') A.route(); else location.hash = '#/exam/result';
  }
  function breakdown(title, groups) {
    var ks = Object.keys(groups); if (ks.length < 2) return '';
    return '<h3>' + title + '</h3><div class="bars">' + ks.map(function (k) {
      var g = groups[k], p = pct(g[0], g[1]);
      return '<div class="bars__row"><span class="bars__l">' + (g[2] ? '<a href="' + g[2] + '">' + esc(k) + '</a>' : esc(k)) + '</span><span class="bars__b' + (p < 70 ? ' is-low' : '') + '">' + meter(p) + '</span><span class="bars__v">' + g[0] + '/' + g[1] + '</span></div>';
    }).join('') + '</div>';
  }
  function examResult() {
    var n = EX.items.length, byCh = {}, byTag = {}, bySec = {}, wrong = [];
    EX.items.forEach(function (it, i) {
      var ok = EX.ans[i] === it.answer, c = A.chMeta(it.ch), s = it.sec ? secOf(it.ch, it.sec) : null;
      function add(o, k, href) { var g = o[k] = o[k] || [0, 0, href]; g[1]++; if (ok) g[0]++; }
      add(byCh, 'Ch. ' + it.ch + ' \u00b7 ' + (c ? c.short : ''), '#/ch/' + it.ch);
      if (it.rawTag) add(byTag, it.rawTag);
      if (s) add(bySec, (Object.keys(byCh).length > 1 ? 'Ch. ' + it.ch + ' \u00b7 ' : '') + s.h, secHref(it.ch, s.id));
      if (!ok) wrong.push({ it: it, a: EX.ans[i] });
    });
    var p = pct(EX.right, n);
    return head('Exam results', '') +
      '<div class="result-card"><p class="eyebrow">' + esc(fmtDay(A.today(), true)) + '</p><p class="score">' + EX.right + ' / ' + n + ' <span>(' + p + '%)</span></p><p class="muted">Time used ' + mmss(EX.used) + (EX.limit ? ' of ' + mmss(EX.limit) : '') + '</p>' +
      breakdown('By chapter', byCh) + breakdown('By topic', byTag) + breakdown('By section', bySec) +
      '<p><a class="btn btn--solid" href="#/exam">New exam</a> ' + (wrong.length ? '<a class="btn" href="#/quiz/missed">Retry missed questions</a> ' : '') + '<a class="btn" href="#/progress">Progress</a></p></div>' +
      (wrong.length ? '<h2>Review what you missed</h2><ol class="exam-review">' + wrong.map(function (w) {
        return '<li>' + (w.it.applied ? '<p class="q-card__src">Original practice</p>' : '') + '<p><strong>' + rich(w.it.prompt) + '</strong></p><p>' + (w.a === null ? '<span class="muted">Not answered.</span> ' : '<span class="verdict is-wrong">Your answer:</span> ' + esc(w.it.options[w.a]) + '<br>') + '<span class="verdict is-right">Correct:</span> ' + esc(w.it.options[w.it.answer]) + '</p>' + (w.it.why ? '<p class="muted">' + rich(w.it.why) + '</p>' : '') + (EXT.missedLink(w.it) ? '<p>' + EXT.missedLink(w.it) + '</p>' : '') + '</li>';
      }).join('') + '</ol>' : '<p>Perfect score.</p>') + '</div>';
  }

  /* ===== Progress dashboard ===== */
  function overall() { var chs = rc(); if (!chs.length) return 0; var s = 0; chs.forEach(function (c) { s += A.chProgress(c.n); }); return Math.round(s / chs.length); }
  VIEWS.progress = function () {
    var chs = rc(), weak = weakAreas(), hist = examHistory(), st = streak(), mastered = 0, seen = 0, allc = A.allCards();
    allc.forEach(function (x) { var s = A.cardStatus(x.key); if (s !== 'new') seen++; if (s === 'mastered') mastered++; });
    return head('Progress', 'How far you are in each chapter, where you are weakest, and your exam history. Everything is kept on this device.') +
      '<div class="stats"><div class="stat"><span class="stat__v">' + overall() + '%</span><span class="stat__k">Overall</span></div><div class="stat"><span class="stat__v">' + st + '</span><span class="stat__k">Day streak</span></div><div class="stat"><span class="stat__v">' + seen + '<small> / ' + allc.length + '</small></span><span class="stat__k">Cards started</span></div><div class="stat"><span class="stat__v">' + A.dueCount() + '</span><span class="stat__k">Cards due</span></div></div>' +
      '<h2>Chapters</h2>' + chs.map(function (c) {
        var d = CH[c.n], read = d.sections.filter(function (s) { return A.isRead(c.n, s.id); }).length, cards = A.allCards([c.n]), cs = 0, cm = 0, q = A.bestOf('quiz', 'ch' + c.n), ex = d.explain ? explainTally([c.n]) : null;
        cards.forEach(function (x) { var s = A.cardStatus(x.key); if (s !== 'new') cs++; if (s === 'mastered') cm++; });
        return '<a class="card prog" href="#/ch/' + c.n + '"><span class="prog__h"><strong>Chapter ' + c.n + ' \u00b7 ' + esc(c.title) + '</strong><span>' + A.chProgress(c.n) + '%</span></span>' + meter(A.chProgress(c.n)) +
          '<span class="prog__m"><span>Read ' + read + '/' + d.sections.length + '</span><span>Cards ' + cs + '/' + cards.length + (cm ? ' \u00b7 ' + cm + ' mastered' : '') + '</span><span>Quiz best ' + (q == null ? '\u2013' : q + '%') + '</span>' + (ex ? '<span>Explain ' + ex.got + '/' + ex.tot + '</span>' : '') + '</span></a>';
      }).join('') +
      '<h2>Weak areas</h2>' + (weak.length ? '<p class="muted">Sections where your quiz and exam answers are under 70% correct.</p>' + weak.slice(0, 8).map(function (w) {
        return '<div class="note-row"><a href="' + secHref(w.n, w.sec.id) + '"><span class="eyebrow">Chapter ' + w.n + ' \u00b7 ' + w.right + ' of ' + w.total + ' correct</span><strong>' + esc(w.sec.h) + '</strong></a><span class="badge badge--low">' + w.pct + '%</span></div>';
      }).join('') : '<p class="muted">' + (Object.keys(obj('stats')).length ? 'No section is under 70% right now.' : 'Take a quiz or an exam and your weakest sections will be listed here.') + '</p>') +
      '<h2>Exams</h2>' + (hist.length ? historyTable(hist) : '<p class="muted">No exams yet.</p>') +
      '<p><a class="btn btn--solid" href="#/exam">Start an exam</a> <a class="btn" href="#/plan">Study plan</a></p></div>';
  };

  /* ===== Study plan ===== */
  function planData() {
    var p = store.get('plan', null), today = A.today();
    if (!p || isoToDay(p.target) == null) return null;
    var target = isoToDay(p.target), days = target - today, all = BOOK.CHAPTERS, rows = [];
    var todo = all.filter(function (c) { return !(CH[c.n] && c.status === 'ready' && A.chProgress(c.n) >= 80); });
    var reserve = days > 6 ? Math.max(1, Math.round(days * 0.15)) : 0, span = Math.max(0, days - reserve), k = 0;
    all.forEach(function (c) {
      var ready = !!(CH[c.n] && c.status === 'ready'), pr = ready ? A.chProgress(c.n) : 0, done = ready && pr >= 80, by = null;
      if (!done) { k++; by = today + Math.max(days > 0 ? 1 : 0, Math.ceil(k * span / Math.max(1, todo.length))); }
      rows.push({ c: c, ready: ready, pr: pr, done: done, by: by });
    });
    var next = null; rows.forEach(function (r) { if (!next && !r.done) next = r; });
    return { target: target, days: days, reserve: reserve, rows: rows, next: next, todo: todo.length };
  }
  VIEWS.plan = function () {
    var P = planData(), p = store.get('plan', null), npd = A.newPerDay(), unseen = A.allCards().filter(function (x) { return A.cardStatus(x.key) === 'new'; }).length;
    var form = '<form class="card" data-plan-form><label class="field"><span>Target date (exam, or the day you want to have finished the book)</span><input type="date" name="target" value="' + esc(p && p.target || '') + '"></label><p class="muted small" data-plan-msg role="status"></p><p><button type="submit" class="btn btn--solid">' + (P ? 'Update plan' : 'Make my plan') + '</button>' + (P ? ' <button type="button" class="btn" data-plan-clear>Clear plan</button>' : '') + '</p></form>';
    var cards = '<h2>Flashcards per day</h2><div class="card"><p>New cards a day: <span class="seg" role="radiogroup" aria-label="New cards a day">' + [10, 20, 30, 40].map(function (v) { return '<label><input type="radio" name="npd" value="' + v + '"' + (v === npd ? ' checked' : '') + '><span>' + v + '</span></label>'; }).join('') + '</span></p><p class="muted small">' + (unseen ? plural(unseen, 'unseen card') + ' in the chapters added so far: about ' + plural(Math.ceil(unseen / npd), 'day') + ' at this pace. Due cards always come first.' : 'You have started every card in the chapters added so far.') + '</p></div>';
    if (!P) return head('Study plan', 'Pick a target date and the app spreads the 19 chapters across the time you have, keeping the last stretch for review.') + form + cards + '</div>';
    var past = P.days <= 0;
    return head('Study plan', past ? 'Your target date has passed. Set a new one to rebuild the plan.' : plural(P.days, 'day') + ' to ' + esc(fmtDay(P.target, true)) + ' \u00b7 ' + plural(P.todo, 'chapter') + ' to go' + (P.reserve ? ' \u00b7 last ' + plural(P.reserve, 'day') + ' kept for review' : '') + '.') +
      (past ? '' : '<div class="table-wrap"><table class="plan"><thead><tr><th>Chapter</th><th>Finish by</th><th>Status</th></tr></thead><tbody>' + P.rows.map(function (r) {
        var late = r.by != null && r.ready && r.by < A.today();
        return '<tr' + (P.next === r ? ' class="is-next"' : '') + '><th scope="row">' + (r.ready ? '<a href="#/ch/' + r.c.n + '">' + r.c.n + '. ' + esc(r.c.short) + '</a>' : r.c.n + '. ' + esc(r.c.short)) + '</th><td>' + (r.done ? '\u2013' : esc(fmtDay(r.by))) + '</td><td>' + (r.done ? '\u2713 Done' : r.ready ? r.pr + '% done' + (late ? ' \u00b7 behind' : '') : '<span class="muted">Not in the app yet</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="muted small">A chapter counts as done at 80% (sections read, cards started and best quiz score). Chapters not yet in the app are scheduled so you can read them in the book meanwhile.</p>') +
      form + cards + '</div>';
  };
  main.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-plan-clear]')) { store.del('plan'); A.route({ keepScroll: true }); } });
  main.addEventListener('change', function (e) { if (e.target && e.target.name === 'npd') { A.setNewPerDay(+e.target.value); A.route({ keepScroll: true }); var c = main.querySelector('input[name="npd"]:checked'); if (c) c.focus(); } });
  EXT.home = function () {
    var P = planData(), st = streak(), line;
    if (!P) line = 'Set a target date';
    else if (P.days <= 0) line = 'Target date passed';
    else line = (P.next ? 'Ch. ' + P.next.c.n + ' by ' + fmtDay(P.next.by) + ' \u00b7 ' : '') + plural(P.days, 'day') + ' left';
    return '<div class="today today--2"><a class="today__card" href="#/progress"><span class="today__k">Progress</span><span class="today__t">' + overall() + '% overall' + (st ? ' \u00b7 ' + st + '-day streak' : '') + '</span></a>' +
      '<a class="today__card" href="#/plan"><span class="today__k">Study plan</span><span class="today__t">' + esc(line) + '</span></a></div>';
  };

  /* ===== One-page summary (print or save as PDF) ===== */
  var SHEET_MAX = 12500;   /* characters that fit on 2 printed pages (tools/qa_sheets.py on dev-tools checks this) */
  VIEWS.sheet = function (n) {
    n = +n; var c = A.chMeta(n), d = CH[n]; if (!c || !d) return A.missingView();
    function place(h, v) { return v == null ? 'not placed by the book' : v === 0 ? 'middle' : (Math.abs(v) === 2 ? 'strongly ' : 'leaning ') + (v < 0 ? h.left : h.right).toLowerCase(); }
    var hum = d.humanity ? BOOK.HUMANITY.map(function (h) { var v = d.humanity[h.id]; if (!v) return ''; return '<li><strong>' + esc(h.left) + ' / ' + esc(h.right) + ':</strong> ' + esc(v.split ? v.split.map(function (x) { return x.name + ' ' + place(h, x.v); }).join('; ') : place(h, v.v)) + '</li>'; }).join('') : '';
    var sc = d.scorecard ? BOOK.CRITERIA.map(function (k) { var v = d.scorecard[k.id]; return v ? '<li><strong>' + esc(k.name || k.label || k.id) + ':</strong> ' + esc(v.r) + '</li>' : ''; }).join('') : '';
    /* A long chapter prints without "Theory at a glance" (it restates the high-yield list), so the sheet stays on 2 pages without smaller type. */
    var size = 0; d.hy.forEach(function (h) { size += h.t.length + h.d.length; }); (d.lookalikes || []).forEach(function (l) { size += l.title.length + l.tell.length; });
    ASPECTS.forEach(function (x) { size += ((d.profile || {})[x[0]] || '').length; });
    var trim = !!d.profile && size > SHEET_MAX;
    return '<div class="wrap page sheet"><p class="crumb no-print"><a href="#/ch/' + n + '">' + icon('back', 'crumb__ico') + 'Chapter ' + n + '</a></p>' +
      '<p class="no-print"><button type="button" class="btn btn--solid" data-print>' + icon('sheet', 'chipbtn__ico') + 'Print or save as PDF</button>' + (TTS || VO ? ' <button type="button" class="btn" data-listen-hy="' + n + '">' + icon('speak', 'chipbtn__ico') + 'Listen to high-yield</button>' : '') + '</p>' +
      (trim ? '<p class="no-print muted small">To stay on 2 pages, the printed copy of this chapter leaves out \u201cTheory at a glance\u201d.</p>' : '') +
      '<header class="sheet__head"><p class="eyebrow">' + esc(BOOK.title) + ', ' + esc(BOOK.edition) + ' \u00b7 pp. ' + esc(d.pages) + '</p><h1>Chapter ' + n + ': ' + esc(c.title) + '</h1>' + (d.theorist ? '<p>' + esc(d.theorist.name + ' (' + A.livesText(d.theorist) + ')' + (d.theorist.school ? ' \u00b7 ' + d.theorist.school : '')) + '</p>' + (A.livesNote(d.theorist) ? '<p class="muted small">' + esc(A.livesNote(d.theorist)) + '</p>' : '') : '') + '</header>' +
      '<div class="sheet__cols"><section><h2>High-yield</h2><ol class="sheet__hy">' + d.hy.map(function (h) { return '<li><strong>' + esc(dot(h.t)) + '</strong> ' + plainRich(h.d) + '</li>'; }).join('') + '</ol></section>' +
      ((d.lookalikes || []).length ? '<section><h2>Tell them apart</h2><ul class="sheet__alike">' + d.lookalikes.map(function (l) { return '<li><strong>' + esc(l.title) + ':</strong> ' + plainRich(l.tell) + '</li>'; }).join('') + '</ul></section>' : '') +
      (d.profile ? '<section' + (trim ? ' class="no-print"' : '') + '><h2>Theory at a glance</h2><ul>' + ASPECTS.map(function (x) { return d.profile[x[0]] ? '<li><strong>' + x[1] + ':</strong> ' + plainRich(d.profile[x[0]]) + '</li>' : ''; }).join('') + '</ul></section>' : '') +
      (hum ? '<section><h2>Concept of humanity</h2><ul class="sheet__mini">' + hum + '</ul></section>' : '') +
      (sc ? '<section><h2>Critique (six criteria)</h2><ul class="sheet__mini">' + sc + '</ul></section>' : '') + '</div>' +
      '<p class="sheet__foot">' + (trim ? '<span class="print-only">Theory at a glance: see Head-to-head in the app. </span>' : '') + esc(A.attribution) + ' Study aid based on ' + esc(BOOK.title) + ', ' + esc(BOOK.edition) + '; not a substitute for the book.</p></div>';
  };
  function plainRich(s) { return esc(plain(s)); }

  /* ===== Presenter mode (slides built from the chapter) ===== */
  var DECK = null;
  function slidesFor(n) {
    var c = A.chMeta(n), d = CH[n], out = [], i;
    out.push({ kind: 'title', html: '<p class="deck__eyebrow">' + esc(BOOK.title) + ', ' + esc(BOOK.edition) + '</p><h1>Chapter ' + n + '</h1><p class="deck__big">' + esc(c.title) + '</p><p class="deck__sub">pp. ' + esc(d.pages) + '</p>' });
    function chunks(arr, size) { var o = [], k; if (arr.length <= size + 1) return [arr]; for (k = 0; k < arr.length; k += size) o.push(arr.slice(k, k + size)); return o; }
    chunks(d.objectives || [], 5).forEach(function (part, k, all) { if (part.length) out.push({ h: 'Learning objectives' + (all.length > 1 ? ' (' + (k + 1) + ' of ' + all.length + ')' : ''), html: '<ul>' + part.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' }); });
    if (d.profile) {
      out.push({ h: 'Theory at a glance', html: '<dl class="deck__dl">' + ASPECTS.slice(0, 4).map(function (a) { return d.profile[a[0]] ? '<dt>' + a[1] + '</dt><dd>' + rich(d.profile[a[0]]) + '</dd>' : ''; }).join('') + '</dl>' });
      out.push({ h: 'Theory at a glance (2)', html: '<dl class="deck__dl">' + ASPECTS.slice(4).map(function (a) { return d.profile[a[0]] ? '<dt>' + a[1] + '</dt><dd>' + rich(d.profile[a[0]]) + '</dd>' : ''; }).join('') + '</dl>' });
    }
    d.sections.forEach(function (s) {
      var pts = s.points && s.points.length ? s.points : sentences(plain(s.body[0] || '')).slice(0, 3);
      chunks(pts, 4).forEach(function (part, k, all) { out.push({ h: s.h + (all.length > 1 ? ' (' + (k + 1) + ' of ' + all.length + ')' : ''), p: s.p, html: '<ul>' + part.map(function (p) { return '<li>' + rich(p) + '</li>'; }).join('') + '</ul>' }); });
      if (s.diagram) out.push({ h: s.h, p: s.p, html: '<div class="deck__dg">' + A.diagramBlock(n, s.diagram) + '</div>' });
    });
    (d.lookalikes || []).forEach(function (l) {
      out.push({ h: l.title, tag: 'Look-alikes', html: '<div class="deck__cols" style="--cols:' + Math.min(3, l.items.length) + '">' + l.items.map(function (it) { return '<div><h3>' + esc(it.name) + '</h3><p>' + rich(it.key) + '</p></div>'; }).join('') + '</div><p class="deck__tell"><strong>Tell them apart:</strong> ' + rich(l.tell) + '</p>' });
    });
    for (i = 0; i < d.hy.length; i += 4) out.push({ h: 'High-yield' + (d.hy.length > 4 ? ' (' + (i / 4 + 1) + ' of ' + Math.ceil(d.hy.length / 4) + ')' : ''), html: '<ul>' + d.hy.slice(i, i + 4).map(function (h) { return '<li><strong>' + esc(dot(h.t)) + '</strong> ' + rich(h.d) + '</li>'; }).join('') + '</ul>' });
    (d.discuss || []).forEach(function (g, k) { out.push({ h: 'Discussion ' + (k + 1), tag: 'Discussion prompt written for this app', html: '<p class="deck__q">' + rich(g.q) + '</p>' + (g.hint ? '<details class="deck__hint"><summary>From the chapter</summary><p>' + rich(g.hint) + '</p></details>' : '') }); });
    out.push({ kind: 'title', html: '<h1>Questions?</h1><p class="deck__sub">Chapter ' + n + ' \u00b7 ' + esc(c.title) + '</p><p class="deck__sub">' + esc(A.attribution) + '</p>' });
    return out;
  }
  VIEWS.present = function (n, i) {
    n = +n; if (!A.chMeta(n) || !CH[n]) return A.missingView();
    DECK = { n: n, slides: slidesFor(n), i: 0 };
    DECK.i = Math.min(DECK.slides.length - 1, Math.max(0, (+i || 1) - 1));
    return '<div class="deck" id="deck" tabindex="-1"></div>';
  };
  AFTER.present = function () { document.body.classList.add('presenting'); paintDeck(); var el = document.getElementById('deck'); if (el) el.focus({ preventScroll: true }); };
  function leavePresent() { document.body.classList.remove('presenting'); DECK = null; try { if (document.fullscreenElement && !document.documentElement.classList.contains('focus-mode')) document.exitFullscreen(); } catch (e) {} }
  function paintDeck() {
    var el = document.getElementById('deck'); if (!el || !DECK) return;
    var s = DECK.slides[DECK.i], fs = !!document.documentElement.requestFullscreen;
    el.innerHTML = '<div class="deck__slide' + (s.kind === 'title' ? ' deck__slide--title' : '') + '">' + (s.tag ? '<p class="deck__eyebrow">' + esc(s.tag) + '</p>' : '') + (s.h ? '<h2>' + esc(s.h) + (s.p ? ' <span class="deck__p">p. ' + esc(s.p) + '</span>' : '') + '</h2>' : '') + s.html + '</div>' +
      '<div class="deck__bar"><a class="btn" href="#/ch/' + DECK.n + '">Exit</a><span class="deck__ctl"><button type="button" class="btn" data-deck="prev" aria-label="Previous slide"' + (DECK.i === 0 ? ' disabled' : '') + '>\u2039</button><span class="deck__n" aria-live="polite">' + (DECK.i + 1) + ' / ' + DECK.slides.length + '</span><button type="button" class="btn btn--solid" data-deck="next" aria-label="Next slide"' + (DECK.i + 1 >= DECK.slides.length ? ' disabled' : '') + '>\u203a</button></span>' + (fs ? '<button type="button" class="btn" data-deck="full">Full screen</button>' : '<span></span>') + '</div>';
    try { history.replaceState(history.state, '', '#/present/' + DECK.n + '/' + (DECK.i + 1)); } catch (e) {}
    window.scrollTo(0, 0);
  }
  function deckGo(d) { if (!DECK) return; var i = Math.min(DECK.slides.length - 1, Math.max(0, DECK.i + d)); if (i !== DECK.i) { DECK.i = i; paintDeck(); } }
  main.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-deck]'); if (!b || !DECK) return;
    var a = b.getAttribute('data-deck');
    if (a === 'full') { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (err) {} return; }
    deckGo(a === 'next' ? 1 : -1);
    var f = main.querySelector('[data-deck="' + a + '"]:not([disabled])') || document.getElementById('deck'); if (f) f.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', function (e) {
    if (!DECK || !document.getElementById('deck') || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase(); if (tag === 'summary' || tag === 'a') { if (e.key === ' ' || e.key === 'Enter') return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && tag !== 'button')) { e.preventDefault(); deckGo(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); deckGo(-1); }
    else if (e.key === 'Escape') { location.hash = '#/ch/' + DECK.n; }
  });
  var tx = null;
  main.addEventListener('touchstart', function (e) { tx = DECK && e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  main.addEventListener('touchend', function (e) { if (tx == null || !DECK) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 60) deckGo(dx < 0 ? 1 : -1); }, { passive: true });

  /* ===== Comparison tools fed by theorist chapters: profile, stages, relations, caseLens ===== */
  function theoristChapters(key) { return rc().filter(function (c) { return CH[c.n].theorist && (!key || CH[c.n][key]); }); }
  function tName(n) { var c = A.chMeta(n); return (c && c.theorist) || (CH[n].theorist && CH[n].theorist.name) || 'Chapter ' + n; }
  var TONES = ['a', 'b', 'c', 'd', 'e'];
  var ASPECTS = [['core', 'Core idea'], ['structure', 'Structure of personality'], ['motivation', 'Motivation'], ['development', 'Development'], ['abnormal', 'Psychological problems'], ['therapy', 'Therapy'], ['methods', 'Methods of investigation'], ['research', 'Related research']];
  addNav('#/theorists', { label: 'Head-to-head', href: '#/versus', icon: 'twin', group: 'Compare', meta: 'Theories side by side' });
  addNav('#/versus', { label: 'Stages by age', href: '#/stages', icon: 'chart', group: 'Compare', tile: false });
  addNav('#/stages', { label: 'Influences and timeline', href: '#/lineage', icon: 'users', group: 'Compare', tile: false });
  addNav('#/cases', { label: 'Running case', href: '#/case', icon: 'lens', group: 'Practice', tile: false });
  EXT.compare = function () {
    return [['#/versus', 'twin', 'Head-to-head', 'Two or three theories, aspect by aspect'], ['#/stages', 'chart', 'Stages by age', 'Developmental stages lined up'], ['#/lineage', 'users', 'Influences and timeline', 'Who shaped whom, and when'], ['#/case', 'lens', 'Running case', 'One patient, every theorist']];
  };
  EXT.theorist = function (n, d) {
    var out = '';
    if (d.profile) out += '<div class="card profile"><h2>Theory at a glance</h2><dl>' + ASPECTS.map(function (a) { return d.profile[a[0]] ? '<dt>' + a[1] + '</dt><dd>' + rich(d.profile[a[0]]) + '</dd>' : ''; }).join('') + '</dl></div>';
    if (d.relations) out += '<div class="card">' + relationsBlock(n) + '</div>';
    out += '<p class="no-print">' + (d.profile ? '<a class="btn" href="#/versus">Head-to-head</a> ' : '') + (d.stages ? '<a class="btn" href="#/stages">Stages by age</a> ' : '') + (d.caseLens ? '<a class="btn" href="#/case">Running case</a>' : '') + '</p>';
    return out;
  };

  /* ----- Head-to-head ----- */
  VIEWS.versus = function () {
    var all = theoristChapters('profile'), pick = [].slice.call(arguments).map(Number).filter(function (n) { return all.some(function (c) { return c.n === n; }); });
    var h = head('Head-to-head', 'Put two or three theories side by side, aspect by aspect.', ['#/compare', 'Compare']);
    if (!all.length) return h + '<div class="empty"><h2>Opens with Chapter 2</h2><p>The first theorist chapter adds the first profile.</p></div></div>';
    if (!pick.length) pick = all.slice(0, 3).map(function (c) { return c.n; });
    var chips = '<div class="filters" role="group" aria-label="Theorists to compare">' + all.map(function (c) {
      var on = pick.indexOf(c.n) >= 0, next = on ? pick.filter(function (n) { return n !== c.n; }) : pick.concat([c.n]).slice(-3);
      return '<a class="filter" href="#/versus' + (next.length ? '/' + next.join('/') : '') + '" aria-pressed="' + on + '">' + esc(tName(c.n)) + '</a>';
    }).join('') + '</div>';
    return h + chips + (all.length < 2 ? '<p class="muted">Only one theorist so far. The comparison becomes side by side when the next theorist chapter is added.</p>' : '<p class="muted small">Choose up to three.</p>') +
      ASPECTS.map(function (a) {
        var cells = pick.filter(function (n) { return CH[n].profile[a[0]]; });
        if (!cells.length) return '';
        return '<section class="alike"><h2>' + a[1] + '</h2><div class="alike__grid" style="--cols:' + Math.min(3, cells.length) + '">' + cells.map(function (n) {
          return '<div class="alike__card"><p class="alike__key">' + esc(tName(n)) + ' \u00b7 Ch. ' + n + '</p><p>' + rich(CH[n].profile[a[0]]) + '</p></div>';
        }).join('') + '</div></section>';
      }).join('') + '</div>';
  };

  /* ----- Stages by age ----- */
  var BANDS = [0, 1, 3, 6, 12, 20, 40, 65, 90], BAND_L = ['0\u20131', '1\u20133', '3\u20136', '6\u201312', '12\u201320', '20\u201340', '40\u201365', '65+'];
  function agePos(y) { y = Math.max(0, Math.min(90, y)); for (var i = 0; i < BANDS.length - 1; i++) if (y <= BANDS[i + 1]) return (i + (y - BANDS[i]) / (BANDS[i + 1] - BANDS[i])) / (BANDS.length - 1) * 100; return 100; }
  VIEWS.stages = function () {
    var all = theoristChapters('stages'), h = head('Stages by age', 'Each theorist\u2019s developmental stages on one age line. Tap a stage to read about it.', ['#/compare', 'Compare']);
    if (!all.length) return h + '<div class="empty"><h2>Opens with Chapter 2</h2><p>Freud\u2019s psychosexual stages come first.</p></div></div>';
    return h + '<div class="table-wrap stagechart"><div class="stagechart__in"><div class="stagechart__axis"><span class="stagechart__who">Age (years)</span><div class="stagechart__track">' + BAND_L.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</div></div>' +
      all.map(function (c, ci) {
        var st = CH[c.n].stages, hasAge = function (x) { return typeof x.from === 'number' && typeof x.to === 'number'; }, timed = st.items.some(hasAge);
        return '<div class="stagechart__row"><span class="stagechart__who"><strong>' + esc(tName(c.n)) + '</strong><br>' + esc(st.title) + '</span><div class="stagechart__track' + (timed ? '' : ' stagechart__track--order') + '">' + st.items.map(function (x, i) {
          if (timed && !hasAge(x)) return '';
          var style = timed ? 'left:' + agePos(x.from).toFixed(2) + '%;width:' + Math.max(4, agePos(x.to) - agePos(x.from)).toFixed(2) + '%' : '';
          return '<button type="button" class="stg stg--' + TONES[(i + ci) % 5] + '" style="' + style + '" data-stage="' + c.n + '/' + i + '">' + esc(x.name.replace(/ (phase|stage|period)$/i, '')) + '</button>';
        }).join('') + '</div></div>';
      }).join('') + '</div></div><div id="stage-info" class="callout callout--key" role="status" hidden></div>' +
      all.map(function (c) {
        var st = CH[c.n].stages;
        return '<h2 class="part-h">' + esc(tName(c.n)) + ' \u00b7 ' + esc(st.title) + '</h2>' + (st.note ? '<p class="muted">' + rich(st.note) + '</p>' : '') + '<ol class="stagelist">' + st.items.map(function (x) {
          return '<li><strong>' + esc(x.name) + '</strong>' + (x.age ? ' <span class="muted">(' + esc(x.age) + ')</span>' : '') + (x.focus ? ' \u00b7 ' + rich(x.focus) : '') + '<br>' + rich(x.d) + '</li>';
        }).join('') + '</ol>';
      }).join('') + '</div>';
  };
  main.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-stage]'); if (!b) return;
    var p = b.getAttribute('data-stage').split('/'), x = CH[+p[0]].stages.items[+p[1]], box = document.getElementById('stage-info');
    var on = main.querySelectorAll('.stg.is-on'); for (var i = 0; i < on.length; i++) on[i].classList.remove('is-on');
    b.classList.add('is-on');
    if (box) { box.hidden = false; box.innerHTML = '<p class="callout__title">' + esc(tName(+p[0])) + ' \u00b7 ' + esc(x.name) + (x.age ? ' (' + esc(x.age) + ')' : '') + '</p>' + (x.focus ? '<p><strong>' + rich(x.focus) + '</strong></p>' : '') + '<p>' + rich(x.d) + '</p>'; }
  });

  /* ----- Influences and timeline ----- */
  var REL = { mentor: 'Mentors and teachers', colleague: 'Colleagues', influence: 'Influenced by', influenced: 'Influenced', follower: 'Followers', biographer: 'Biographers and editors', 'broke away': 'Broke away', family: 'Family' };
  function relationsBlock(n) {
    var d = CH[n], by = {}, out = '<h2>Connections</h2>';
    (d.relations || []).forEach(function (r) { (by[r.type] = by[r.type] || []).push(r); });
    Object.keys(REL).concat(Object.keys(by).filter(function (k) { return !REL[k]; })).forEach(function (k) {
      if (!by[k]) return;
      out += '<h3 class="rel__h rel__h--' + k.replace(/\s/g, '-') + '">' + esc(REL[k] || k) + '</h3><ul class="rel">' + by[k].map(function (r) {
        var ready = r.ch && CH[r.ch] && CH[r.ch].theorist;
        return '<li><strong>' + (ready ? '<a href="#/theorist/' + r.ch + '">' + esc(r.who) + '</a>' : esc(r.who)) + '</strong>' + (r.ch ? ' <span class="muted">Ch. ' + r.ch + '</span>' : '') + ': ' + rich(r.d) + '</li>';
      }).join('') + '</ul>';
    });
    var back = [];
    theoristChapters('relations').forEach(function (c) { if (c.n === n) return; CH[c.n].relations.forEach(function (r) { if (r.ch === n) back.push('<li><strong><a href="#/theorist/' + c.n + '">' + esc(tName(c.n)) + '</a></strong> <span class="muted">Ch. ' + c.n + '</span>: ' + rich(r.d) + '</li>'); }); });
    if (back.length) out += '<h3 class="rel__h">Named in other chapters</h3><ul class="rel">' + back.join('') + '</ul>';
    return out;
  }
  VIEWS.lineage = function () {
    var all = theoristChapters(), h = head('Influences and timeline', 'When each theorist lived, the key dates of each life, and who taught, joined or broke away from whom.', ['#/compare', 'Compare']);
    if (!all.length) return h + '<div class="empty"><h2>Opens with Chapter 2</h2><p>Freud and his circle come first.</p></div></div>';
    var lo = 1850, hi = 2030, ev = [];
    function yp(y) { return Math.max(0, Math.min(100, (y - lo) / (hi - lo) * 100)); }
    all.forEach(function (c, i) { (CH[c.n].theorist.timeline || []).forEach(function (x) { var y = parseInt(x.y, 10); if (y) ev.push({ y: y, ys: x.y, t: x.t, n: c.n, tone: TONES[i % 5] }); }); });
    ev.sort(function (a, b) { return a.y - b.y; });
    return h + '<h2>Lifespans</h2><div class="table-wrap life"><div class="life__in"><div class="life__axis"><span></span><div class="life__track">' + [1850, 1875, 1900, 1925, 1950, 1975, 2000, 2025].map(function (y) { return '<span style="left:' + yp(y) + '%">' + y + '</span>'; }).join('') + '</div></div>' +
      all.map(function (c, i) {
        var T = CH[c.n].theorist;
        return (T.people || [{ name: tName(c.n), born: T.born, died: T.died, diedOutside: T.diedOutside }]).map(function (P) {
        var b = parseInt(P.born, 10), dd = parseInt(P.died, 10) || new Date().getFullYear();
        return '<div class="life__row"><a href="#/theorist/' + c.n + '">' + esc(P.name) + '</a><div class="life__track"><span class="life__bar stg--' + TONES[i % 5] + '" style="left:' + yp(b) + '%;width:' + (yp(dd) - yp(b)) + '%">' + esc(P.died ? P.born + '\u2013' + P.died + (P.diedOutside ? '*' : '') : 'born ' + P.born) + '</span></div></div>';
        }).join('');
      }).join('') + '</div></div>' +
      (all.some(function (c) { return A.livesNote(CH[c.n].theorist); }) ? '<p class="muted small">* Death year from outside the book.</p>' : '') +
      '<h2>Connections</h2>' + all.map(function (c) { return CH[c.n].relations ? '<details class="lens" ' + (all.length === 1 ? 'open' : '') + '><summary><span class="lens__n">' + c.n + '</span>' + esc(tName(c.n)) + '<span class="lens__show">Show</span></summary>' + relationsBlock(c.n).replace('<h2>Connections</h2>', '') + '</details>' : ''; }).join('') +
      '<h2>Combined timeline</h2><ol class="timeline timeline--all">' + ev.map(function (x) { return '<li><span class="timeline__y">' + esc(x.ys) + '</span><span><span class="tl-who stg--' + x.tone + '">' + esc(tName(x.n)) + '</span> ' + rich(x.t) + '</span></li>'; }).join('') + '</ol></div>';
  };

  /* ----- Running case: one patient, one formulation per theorist ----- */
  function runCase() { var d = CH[1], out = null; ((d && d.cases) || []).forEach(function (c) { if (c.id === 'five-lenses') out = c; }); return out; }
  VIEWS['case'] = function () {
    var cs = runCase(), all = theoristChapters('caseLens'), notes = obj('caseNotes');
    if (!cs) return A.missingView();
    return head('Running case', 'The same patient, formulated through each theorist. Write your own formulation before you reveal one. ' + A.originalTag()) +
      '<div class="case"><p>' + rich(cs.vignette) + '</p></div>' +
      '<label class="field"><span>Your formulation (saved on this device)</span><textarea rows="4" data-case-note="run/all">' + esc(notes['run/all'] || '') + '</textarea></label>' +
      (all.length ? '<div class="lenses">' + all.map(function (c) {
        var L = CH[c.n].caseLens;
        return '<details class="lens"><summary><span class="lens__n">' + c.n + '</span>' + esc(tName(c.n)) + ' \u00b7 ' + esc(CH[c.n].theorist.school || c.short) + '<span class="lens__show">Reveal</span></summary><p>' + rich(L.a) + '</p>' + (L.ask && L.ask.length ? '<p class="explain__k">Would explore next:</p><ul>' + L.ask.map(function (q) { return '<li>' + rich(q) + '</li>'; }).join('') + '</ul>' : '') + '</details>';
      }).join('') + '</div>' : '<p class="muted">The first formulation arrives with Chapter 2 (Freud).</p>') +
      '<p><a class="btn" href="#/ch/1/cases/five-lenses">See the five perspectives on this patient</a></p>' +
      '<div class="callout callout--key"><p class="callout__title">Teaching point</p>These are practice formulations written for this app, not diagnoses. Each shows what one theory attends to and what it leaves out.</div></div>';
  };
  TITLES['case'] = 'Running case';
  [['Head-to-head', 'Compare theories aspect by aspect: structure, motivation, development, therapy', '#/versus'], ['Stages by age', 'Developmental stages of each theorist on one age line', '#/stages'], ['Influences and timeline', 'Lifespans, connections, mentors, who broke away', '#/lineage'], ['Running case', 'One patient formulated by every theorist', '#/case']].forEach(function (x) { A.SEARCH_INDEX.push({ title: x[0], text: x[1], href: x[2], kind: 'Tool' }); });

  /* ===== Links to related chapters in her other apps ===== */
  EXT.readEnd = function (n) {
    var L = (BOOK.LINKS || {})[n]; if (!L || !L.length) return '';
    return '<div class="callout seealso no-print"><p class="callout__title">In your other apps</p><ul>' + L.map(function (x) {
      return '<li><a href="' + esc(x.href) + '" target="_blank" rel="noopener">' + esc(x.t) + icon('external', 'seealso__ico') + '</a> <span class="muted small">' + esc(x.app) + ', opens in a new tab</span></li>';
    }).join('') + '</ul><p class="muted small">Each app follows its own source book, which may differ from Feist.</p></div>';
  };

  /* ----- search entries for the tools ----- */
  if ((window.APPLIED || []).length) A.SEARCH_INDEX.push({ title: 'Applied questions', text: 'Which theorist? Original practice questions and scenarios that compare theories across chapters', href: '#/quiz/applied', kind: 'Tool' });
  [['Exam mode', 'Timed mixed exam with a breakdown by chapter and topic', '#/exam'], ['Progress', 'Chapter progress, weak areas, exam history, study streak', '#/progress'], ['Study plan', 'Target date and chapter schedule; new cards a day', '#/plan'], ['Explain it', 'Open questions to answer aloud with model answers', '#/explain'], ['Notes and bookmarks', 'Your bookmarked sections and notes', '#/notes']].forEach(function (x) { A.SEARCH_INDEX.push({ title: x[0], text: x[1], href: x[2], kind: 'Tool' }); });
  rc().forEach(function (c) { (CH[c.n].explain || []).forEach(function (x) { A.SEARCH_INDEX.push({ title: plain(x.q), text: plain(x.a), href: '#/ch/' + c.n + '/explain', kind: 'Explain it' }); }); });
};
