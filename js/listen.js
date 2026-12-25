/* Read aloud for the Read and High-yield pages. This file only turns this app's chapters into plain text;
   the player itself is the shared one at https://isaymotion.github.io/isabella-voice/voice.js (same for every app).
   js/tools.js calls PTT_LISTEN(A) and uses what it returns; null (player not loaded, e.g. offline on a first visit) = the older Listen bar.
   After changing section or high-yield wording, re-record it with the isabella-voice repo's tools/personality.
   Until then the changed section is read by the device voice, so listeners never hear old text. */
window.PTT_LISTEN = function (A) {
  'use strict';
  var CH = A.CH, main = A.main, V = window.IsabellaVoice, cur = {};
  function pad(n) { return 'ch' + String(n).padStart(2, '0'); }
  function dot(s) { s = A.plainText(s).trim(); return !s || /[.!?:][\u201d\u2019")]?$/.test(s) ? s : s + '.'; }
  function track(n, kind) {
    var d = CH[n];
    if (kind === 'high-yield') return { key: pad(n) + '/high-yield', title: 'Chapter ' + n + ' high-yield', sections: d.hy.map(function (h, i) { return { id: 'h' + String(i + 1).padStart(2, '0'), title: A.plainText(h.t), items: [dot(h.d)] }; }) };
    return { key: pad(n) + '/read', title: 'Chapter ' + n + ': ' + d.title, sections: d.sections.map(function (s) {
      return { id: s.id, title: A.plainText(s.h), items: s.body.map(dot).concat(s.points && s.points.length ? ['Key points.'].concat(s.points.map(dot)) : []) };
    }) };
  }
  window.PTT_VOICE_TRACK = track;   // also used by the recording tool
  if (!V) return null;
  V.init({ app: 'personality', audioBase: 'https://isaymotion.github.io/isabella-voice-personality/', get: A.store.get, set: A.store.set, tabbar: '.tabbar' });
  function label(key) { return cur.key !== key ? 'Listen' : cur.playing ? 'Pause' : 'Resume'; }
  function mark() {   // button words, and the outline round the section being read
    var bs = document.querySelectorAll('[data-voice-key]'), old = main.querySelector('.sec.is-speaking'), el;
    for (var i = 0; i < bs.length; i++) { var l = label(bs[i].getAttribute('data-voice-key')), s = bs[i].querySelector('span'); if (s && s.textContent !== l) s.textContent = l; }
    if (cur.key && location.hash.indexOf('#/ch/' + parseInt(cur.key.slice(2), 10)) === 0 && /\/read$/.test(cur.key)) el = document.getElementById('sec-' + cur.section);
    if (old && old !== el) old.classList.remove('is-speaking');
    if (el) el.classList.add('is-speaking');
  }
  document.addEventListener('isabellavoice', function (e) { cur = e.detail; mark(); });
  return {
    mark: mark,
    attr: function (n, kind) { return ' data-voice-key="' + pad(n) + '/' + kind + '"'; },
    label: function (n, kind) { return label(pad(n) + '/' + kind); },
    toggle: function (n, kind) { V.toggle(track(n, kind)); },
    section: function (n, id) { var t = track(n, 'read'), i = 0; t.sections.forEach(function (s, k) { if (s.id === id) i = k; }); V.play(t, i); },
    settings: V.settings
  };
};
