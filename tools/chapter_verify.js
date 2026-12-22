const fs=require('fs');
global.window={};
// Full check of one drafted chapter. Usage: node chapter_verify.js <app folder> <chapter number> <extracted text file>
// (ids, sections covered, quiz keys, drills, diagrams inside the canvas and not overlapping, links, ids unique across chapters,
//  match cues, timeline order, counts, em dashes, runs of 13+ words shared with the book text). Ends with the error list.
const APP=process.argv[2]||'/home/claude/personality', N=+process.argv[3], TXT=process.argv[4]||('/tmp/ch'+N+'.txt');
if(!N){console.error('usage: node chapter_verify.js <app folder> <chapter number> <extracted text file>');process.exit(2);}
const D=APP.replace(/\/$/,'')+'/data/', NN='ch'+String(N).padStart(2,'0');
const PREV=[];for(let i=1;i<N;i++)PREV.push(i);
for (const f of PREV.map(i=>'ch'+String(i).padStart(2,'0')).concat([NN,'glossary'])) require(D+f+'.js');
const C=window.CH[N], G=window.GLOSSARY;
const errs=[], warn=[];
const ONLY=process.env.OVERLAP_ONLY==='1';   // OVERLAP_ONLY=1: skip the structure checks (Ch1 has no theorist/match and one drill without items) and report copied runs only
if(!ONLY){
const E=m=>errs.push(m);
const uniq=(arr,name)=>{const s=new Set();for(const x of arr){if(s.has(x))E('dup id '+name+': '+x);s.add(x);}};
// ids unique per array
uniq(C.sections.map(s=>s.id),'sections');uniq(C.cards.map(s=>s.id),'cards');uniq(C.quiz.map(s=>s.id),'quiz');
uniq(C.explain.map(s=>s.id),'explain');uniq(C.discuss.map(s=>s.id),'discuss');uniq(C.lookalikes.map(s=>s.id),'lookalikes');
uniq(C.drills.map(s=>s.id),'drills');uniq(C.cases.map(s=>s.id),'cases');uniq(C.diagrams.map(s=>s.id),'diagrams');uniq(C.hy.map(h=>h.t),'hy');
for(const d of C.drills) uniq(d.items.map(i=>i.id),'drill '+d.id);
const secIds=new Set(C.sections.map(s=>s.id));
for(const a of ['cards','quiz','explain']) for(const x of C[a]) if(!secIds.has(x.sec)) E(a+' '+x.id+' bad sec '+x.sec);
for(const s of C.sections){const nc=C.cards.filter(c=>c.sec===s.id).length, nq=C.quiz.filter(c=>c.sec===s.id).length; if(nc<2||nq<1) E('section '+s.id+' cards '+nc+' quiz '+nq);}
const dist=[0,0,0,0];
for(const q of C.quiz){ if(q.choices.length!==4) E('quiz choices '+q.id); if(!(q.answer>=0&&q.answer<=3)) E('quiz ans '+q.id); else dist[q.answer]++; }
console.log('answer dist',dist);
for(const d of C.drills){ if(d.options.length>=6 && !d.grid) E('grid missing '+d.id); if(d.options.length<6 && d.grid) E('grid on small '+d.id);
 for(const i of d.items) if(!(Number.isInteger(i.a)&&i.a>=0&&i.a<d.options.length)) E('drill a '+d.id+' '+i.id); }
const diagIds=new Set(C.diagrams.map(d=>d.id));
for(const s of C.sections) if(s.diagram && !diagIds.has(s.diagram)) E('sec diagram missing '+s.diagram);
for(const d of C.diagrams){ const nid=new Set(d.nodes.map(n=>n.id));
 for(const e of d.edges) if(!nid.has(e.from)||!nid.has(e.to)) E('edge bad '+d.id+' '+e.from+'>'+e.to);
 for(const n of d.nodes){ if(n.x-n.w/2<0||n.x+n.w/2>d.w||n.y-n.h/2<0||n.y+n.h/2>d.h) E('node outside '+d.id+' '+n.id);}
 for(let i=0;i<d.nodes.length;i++)for(let j=i+1;j<d.nodes.length;j++){const a=d.nodes[i],b=d.nodes[j];
  if(Math.abs(a.x-b.x)<(a.w+b.w)/2 && Math.abs(a.y-b.y)<(a.h+b.h)/2) E('overlap '+d.id+' '+a.id+'/'+b.id);}
}
// links
const termKeys=Object.keys(C.terms);
for(const k of termKeys) if(k!==k.toLowerCase()) E('term key not lowercase '+k);
const gl=new Set(G.map(g=>g.term.toLowerCase())); const tk=new Set(termKeys.map(k=>k.toLowerCase()));
const linkRe=/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g; const used={};
for(const s of C.sections) for(const p of s.body){ let m; while((m=linkRe.exec(p))){const t=m[1].toLowerCase(); used[t]=(used[t]||0)+1; if(!tk.has(t)&&!gl.has(t)) E('unresolved link '+m[1]+' in '+s.id); if(!tk.has(t)) { const ws=G.filter(g=>g.term.toLowerCase()===t).map(g=>g.who); if(ws.length>1||ws.some(w=>w&&!/Klein|Mahler|Kohut|object relations/.test(w))) warn.push('glossary link '+t+' who='+JSON.stringify(ws)); } } }
// links outside bodies
const strip=JSON.parse(JSON.stringify(C)); strip.sections.forEach(s=>delete s.body);
if(/\[\[/.test(JSON.stringify(strip))) E('link outside section body');
const unusedTerms=termKeys.filter(k=>!used[k]); console.log('unlinked terms',unusedTerms);
// term clash with earlier chapters
for(const n of PREV){ const ok=Object.keys(window.CH[n].terms||{}).map(k=>k.toLowerCase()); for(const k of termKeys) if(ok.includes(k)) E('term clash ch'+n+' '+k);}
// cross chapter ids
for(const f of ['diagrams','cases','drills','lookalikes']){ for(const n of PREV){ const ids=new Set((window.CH[n][f]||[]).map(x=>x.id)); for(const x of C[f]) if(ids.has(x.id)) E(f+' id clash ch'+n+' '+x.id);} }
// match
if(C.match.length!==20) E('match count '+C.match.length);
const norm=s=>s.toLowerCase().replace(/[^a-z ]/g,'').trim();
for(const n of PREV.filter(n=>n>=2)) for(const m of window.CH[n].match) for(const x of C.match){ const a=norm(m.cue), b=norm(x.cue); const sh=a.length<b.length?a:b, lg=a.length<b.length?b:a; if(a===b||(sh.split(' ').length>=3&&lg.includes(sh))||(' '+lg+' ').includes(' '+sh+' ')&&sh.split(' ').length>=2) E('match dup ch'+n+': '+x.cue+' ~ '+m.cue);}
const WHO=(C.theorist&&C.theorist.name||'').split(' ').pop(); for(const x of C.match) if(x.group!=='theorist'||(WHO&&x.a!==WHO&&x.a!==C.match[0].a)) E('match field '+x.cue);
// timeline
let prev=0; for(const t of C.theorist.timeline){ const m=/^(\d{4})/.exec(t.y); if(!m) E('timeline y '+t.y); else { if(+m[1]<prev) E('timeline order '+t.y); prev=+m[1]; } }
// counts
// count ranges are the Ch5 targets: adjust per chapter
const R={sections:[16,19],cards:[60,70],quiz:[36,40],hy:[24,26],lookalikes:[9,10],drills:[4,4],cases:[3,3],diagrams:[4,4],explain:[10,10],discuss:[6,6],match:[20,20],objectives:[10,10]};
if(N===18){R.sections=[22,22];R.cards=[70,76];R.quiz=[42,42];}   // two theories in one chapter
if(N===19){R.sections=[21,21];R.cards=[64,72];}
for(const k in R){ const n=C[k].length; console.log(k,n); if(n<R[k][0]||n>R[k][1]) E('count '+k+' '+n);}
const nt=termKeys.length; console.log('terms',nt); if(nt<35||nt>(N===18?48:45)) E('terms count '+nt);
for(const d of C.drills){ console.log('drill',d.id,d.items.length); if(d.items.length<10||d.items.length>12) E('drill items '+d.id);}
console.log('timeline',C.theorist.timeline.length,'influences',C.theorist.influences.length,'relations',C.relations.length);
// em dash
const raw=fs.readFileSync(D+NN+'.js','utf8'); if(/\\u2014|\u2014/.test(raw)) E('em dash present');
}
// 13-word overlap
const words=s=>s.toLowerCase().replace(/\\u[0-9a-f]{4}/g,' ').replace(/[\u2018\u2019']/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/);
const book=words(fs.readFileSync(TXT,'utf8').replace(/\u00ad/g,'').replace(/-\n/g,''));
const RUN=13, bs=new Set(); for(let i=0;i+RUN<=book.length;i++) bs.add(book.slice(i,i+RUN).join(' '));
const strs=[]; (function walk(o){ if(typeof o==='string') strs.push(o); else if(o&&typeof o==='object') for(const k in o) walk(o[k]); })(C);
const hits=new Set(); for(const s of strs){ const w=words(s.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g,'$1').replace(/\*\*|\*|\[\[|\]\]/g,''));  /* a [[target|label]] link reads as its label; bold marks removed without a gap (fixed for Ch8: the old version hid runs that crossed a labelled link) */ for(let i=0;i+RUN<=w.length;i++){const g=w.slice(i,i+RUN).join(' '); if(bs.has(g)) hits.add(g);} }
console.log('13-word overlaps:',hits.size); for(const h of hits) console.log('  >',h);
console.log('WARN',warn); console.log('ERRORS',errs.length); errs.forEach(e=>console.log(' -',e));
