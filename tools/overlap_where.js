// node where.js <app> <N> <txt>: print the path of every data string that shares a 13-word run with the book
const fs=require('fs');global.window={};const [A,N,T]=process.argv.slice(2);
require(A+'/data/ch'+String(N).padStart(2,'0')+'.js');const C=window.CH[N];
const words=s=>s.toLowerCase().replace(/[\u2018\u2019']/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/);
const book=words(fs.readFileSync(T,'utf8').replace(/\u00ad/g,'').replace(/-\n/g,''));const bs=new Set();for(let i=0;i+13<=book.length;i++)bs.add(book.slice(i,i+13).join(' '));
(function walk(o,p){if(typeof o==='string'){const w=words(o.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g,'$1').replace(/\*\*|\*|\[\[|\]\]/g,''));for(let i=0;i+13<=w.length;i++)if(bs.has(w.slice(i,i+13).join(' '))){console.log(p,'::',o.slice(0,400));break;}}else if(o&&typeof o==='object')for(const k in o)walk(o[k],p+'.'+(o[k]&&o[k].id?o[k].id:k));})(C,'');
