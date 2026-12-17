"""Add the Aa > Section list option (beside the text / drop-down bar) to the apps that share the .guide/.toc study guide
(Stahl, DSMVapp, KaplanStudy). Usage: patch_toc.py <app dir>"""
import sys,re,io
app=sys.argv[1]
def rd(p): return open(app+'/'+p,encoding='utf-8').read()
def wr(p,s): open(app+'/'+p,'w',encoding='utf-8').write(s)

# ---------- CSS
css=rd('css/app.css')
assert 'data-secnav' not in css
hdr='@media (min-width: 1000px) and (max-width: 1299px) {\n  html:not(.nav-collapsed) .guide {'
had_range = hdr in css
if had_range:
    i=css.index(hdr); j=css.index('\n}\n',i)
    block=css[i:j].split('\n')[1:]
    keep=[l for l in block if '.guide' in l or '.toc' in l]
    other=[l for l in block if l not in keep]
    new='@media (min-width: 1000px) and (max-width: 1299px) and (orientation: portrait), (min-width: 1000px) and (max-width: 1099px) {\n'+'\n'.join(keep)+'\n}\n'
    if other: new+='@media (min-width: 1000px) and (max-width: 1299px) {\n'+'\n'.join(other)+'\n}\n'
    css=css[:i]+new+css[j+3:]
css+='''
/* ---------- Section list placement (Aa > Section list) ----------
   Default: the section list sits beside the text on wide screens, including a tablet held sideways with the menu open.
   html[data-secnav="bar"]: the "Jump to a section" drop-down is used at every width instead. */
'''
if had_range:
    css+='''@media (min-width: 1100px) and (max-width: 1299px) and (orientation: landscape) {
  html:not(.nav-collapsed):not([data-secnav="bar"]) .guide { grid-template-columns: 232px minmax(0, 1fr); gap: 32px; }
}
'''
css+='''@media (min-width: 981px) {
  html[data-secnav="bar"] .guide { grid-template-columns: minmax(0, 1fr); gap: 0; padding-top: 22px; }
  html[data-secnav="bar"] .guide > .toc { display: none; }
  html[data-secnav="bar"] .guide > .reading { width: 100%; max-width: 800px; margin-left: auto; margin-right: auto; }
  html[data-secnav="bar"] .toc-mobile { display: block; position: sticky; top: var(--top); z-index: 10; background: var(--paper); padding: 10px 0; margin-bottom: 8px; }
  html[data-secnav="bar"] .toc-mobile details { background: var(--surface); border: 1px solid var(--rule); border-radius: var(--r-md); }
  html[data-secnav="bar"] .toc-mobile summary { padding: 12px 16px; font-weight: 700; cursor: pointer; }
  html[data-secnav="bar"] .toc-mobile .toc { display: block; position: static; max-height: 55vh; padding: 0 8px 8px; }
}
/* The drop-down slides away while reading down and returns on a small scroll up (same body class as the phone tab bar);
   it stays while its list is open or it has keyboard focus. */
.toc-mobile { transition: transform .22s ease; }
body.tabbar-hidden .toc-mobile:not(:focus-within):not(:has(details[open])) { transform: translateY(-115%); pointer-events: none; }
@media (prefers-reduced-motion: reduce) { .toc-mobile { transition: none; } }
@media print { .toc-mobile { transform: none; } }
'''
wr('css/app.css',css)

# ---------- JS
js=rd('js/app.js')
assert 'secNav' not in js
a="  function applyTextSize(v) {"
assert js.count(a)==1
js=js.replace(a,'''  /* Section list placement on study guide pages (Aa panel): 'side' (default, beside the text) or 'bar' (drop-down). */
  function applySecNav() { if (store.get('secNav', 'side') === 'bar') document.documentElement.setAttribute('data-secnav', 'bar'); else document.documentElement.removeAttribute('data-secnav'); }
  applySecNav();
  function secNavSeg() {
    if (!window.matchMedia || !window.matchMedia('(min-width: 981px)').matches) return '';   // narrower screens always use the drop-down
    var sn = store.get('secNav', 'side') === 'bar' ? 'bar' : 'side';
    return '<p class="text-size-panel__title">' + esc(t('secnav.title')) + '</p><div class="seg">' + ['side', 'bar'].map(function (m) {
      return '<label><input type="radio" name="secNav" value="' + m + '"' + (sn === m ? ' checked' : '') + '><span>' + esc(t('secnav.' + m)) + '</span></label>';
    }).join('') + '</div>';
  }
'''+a)
k=js.index("panel.id = 'textSizePanel'")
b="(window.Skins ? Skins.pickerHTML(t('skin.title')) : '')"
m=js.index(b,k); js=js[:m]+"secNavSeg() + "+js[m:]
c="    window.openDisplayPanel = function () { setTimeout(open, 0); };\n"
assert js.count(c)==1
js=js.replace(c,c+"    panel.addEventListener('change', function (e) { if (e.target.name === 'secNav') { if (e.target.value === 'bar') store.set('secNav', 'bar'); else store.del('secNav'); applySecNav(); } });\n")
d="    function hide() { if (barShown() && !body.classList.contains('tabbar-hidden')) body.classList.add('tabbar-hidden'); }"
if d in js:
    js=js.replace(d,"    function hide() { if (!body.classList.contains('tabbar-hidden')) body.classList.add('tabbar-hidden'); }   /* set at every width: the study guide's drop-down keys off it too */")
wr('js/app.js',js)

# ---------- strings
st=rd('data/strings.js')
for anchor,add in [("    'textsize.title': 'Text size',\n","    'secnav.title': 'Section list',\n    'secnav.side': 'Beside the text',\n    'secnav.bar': 'Drop-down bar',\n"),
                   ("    'textsize.title': 'Laki ng teksto',\n","    'secnav.title': 'Listahan ng mga seksyon',\n    'secnav.side': 'Katabi ng teksto',\n    'secnav.bar': 'Drop-down sa itaas',\n")]:
    assert st.count(anchor)==1,anchor
    st=st.replace(anchor,anchor+add)
wr('data/strings.js',st)
print('patched',app,'range rule' if had_range else 'no range rule')
