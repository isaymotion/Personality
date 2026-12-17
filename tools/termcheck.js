global.window={};const d=process.argv[2];for(const f of ['glossary','ch01','ch02','ch03','ch04'])require(d+'/data/'+f+'.js');
const g=window.GLOSSARY||window.BOOK_GLOSSARY;const keys=Object.keys(window).filter(k=>!['CH'].includes(k));
let gl=new Set();for(const k of keys){const v=window[k];if(Array.isArray(v))v.forEach(e=>e&&e.term&&gl.add(e.term.toLowerCase()));}
const c=window.CH[4];const t=new Set(Object.keys(c.terms).map(x=>x.toLowerCase()));let bad=[];
JSON.stringify(c.sections).replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,(m,a)=>{if(!t.has(a.toLowerCase())&&!gl.has(a.toLowerCase()))bad.push(a)});
const rest=JSON.stringify({...c,sections:0});console.log('glossary',gl.size,'unresolved',bad,'links outside sections',(rest.match(/\[\[/g)||[]).length);
const seen={};for(const n of [1,2,3,4])for(const dg of window.CH[n].diagrams||[]){if(seen[dg.id])console.log('dup diagram',dg.id);seen[dg.id]=1}
const ids={};for(const n of [1,2,3,4])for(const k of ['cases','drills','lookalikes'])for(const x of window.CH[n][k]||[]){const key=k+x.id;if(ids[key])console.log('dup',key,n);ids[key]=1}
