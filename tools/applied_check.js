// node applied_check.js <app folder, absolute> [book text file]: structure, theorist balance, length giveaways and copied text in data/applied.js
global.window={};const fs=require('fs'),A=process.argv[2]+'/data/';for(let n=1;n<=19;n++)require(A+'ch'+String(n).padStart(2,'0')+'.js');
require(A+'applied.js');const Q=window.APPLIED;let err=0;const E=(q,m)=>{err++;console.log('ERROR',q.id,m)};
const N={Freud:2,Adler:3,Jung:4,Klein:5,Horney:6,Erikson:7,Fromm:8,Maslow:9,Rogers:10,May:11,Allport:12,'McCrae and Costa':13,Eysenck:14,Buss:15,Skinner:16,Bandura:17,Rotter:18,Mischel:18,Kelly:19};
const ids={},right={},shown={},kinds={},L={lens:[0,0],names:[0,0]},pos=[0,0,0,0];
for(const q of Q){if(ids[q.id])E(q,'duplicate id');ids[q.id]=1;
 for(const k of ['kind','ch','sec','tag','q','choices','chs','why'])if(q[k]==null)E(q,'missing '+k);
 if(q.original!==true)E(q,'not marked original');
 if(q.choices.length!==4||new Set(q.choices).size!==4)E(q,'choices');if(q.chs.length!==4||new Set(q.chs).size!==4)E(q,'chs');
 if(q.chs[q.answer]!==q.ch)E(q,'ch is not the chapter of the answer');
 const c=window.CH[q.ch];if(!c.sections.some(s=>s.id===q.sec))E(q,'no section '+q.sec);
 const all=[q.q,q.why,...q.choices].join(' ');if(/—|PGY|\[\[/.test(all))E(q,'em dash, PGY or [[link');
 if(q.kind!=='lens')q.choices.forEach((x,i)=>{if(N[x]!==q.chs[i])E(q,'name/chapter mismatch '+x);shown[x]=(shown[x]||0)+1});
 else for(const nm in N)if(q.choices.some(x=>new RegExp('\\b'+nm+'\\b').test(x)))E(q,'names a theorist in a choice');
 if(q.kind!=='lens')for(const nm of q.choices)if(new RegExp('\\b'+nm+'\\b').test(q.q))E(q,'stem names '+nm);
 if(q.kind==='lens'){const l=q.choices.map(x=>x.length);if(Math.max(...l)>1.35*Math.min(...l))console.log('note',q.id,'lens lengths',l.join('/'))}
 const l=q.choices.map(x=>x.length),M=Math.max(...l),b=L[q.kind==='lens'?'lens':'names'];b[1]++;if(l[q.answer]===M)b[0]+=1/l.filter(x=>x===M).length;
 right[q.ch]=(right[q.ch]||0)+1;kinds[q.kind]=(kinds[q.kind]||0)+1;pos[q.answer]++;
 const w=q.q.split(/\s+/).length,y=q.why.split(/\s+/).length;if(w>100||y>95)console.log('note',q.id,'long: stem',w,'why',y);}
console.log('questions',Q.length,JSON.stringify(kinds),'answer index',pos.join('/'));
console.log('right answer per chapter',Object.keys(right).map(k=>k+':'+right[k]).join(' '));
console.log('shown as a name choice',Object.keys(shown).map(k=>k+':'+shown[k]).join(' '));
for(const k in L)console.log('pick-longest',k,(100*L[k][0]/L[k][1]).toFixed(1)+'%',L[k][0]/L[k][1]>.35?'HIGH':'');
if(process.argv[3]){const nz=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/-\s*\n\s*/g,'').replace(/[^a-z0-9']+/g,' ').trim().split(' ');const K=10,S=new Set(),b=nz(fs.readFileSync(process.argv[3],'utf8'));for(let i=0;i+K<=b.length;i++)S.add(b.slice(i,i+K).join(' '));let h=0;
 for(const q of Q)for(const t of [q.q,q.why,...q.choices]){const w=nz(t);for(let i=0;i+K<=w.length;i++)if(S.has(w.slice(i,i+K).join(' '))){h++;console.log('COPIED',q.id,w.slice(i,i+K).join(' '));break}}console.log(K+'-word overlaps:',h);err+=h}
console.log('ERRORS',err||'none');
