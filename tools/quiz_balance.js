// node quiz_balance.js <app folder, absolute>: score of "always pick the longest choice" per chapter (chance 25%; keep each chapter under 35%)
global.window={};const A=process.argv[2]+'/data/';let hit=0,N=0;const by=[];
for(let n=1;n<=19;n++){require(A+'ch'+String(n).padStart(2,'0')+'.js');let h=0;const Q=window.CH[n].quiz;for(const q of Q){const l=q.choices.map(x=>x.length),M=Math.max(...l);if(l[q.answer]===M)h+=1/l.filter(x=>x===M).length}hit+=h;N+=Q.length;by.push(n+':'+Math.round(100*h/Q.length)+'%'+(h/Q.length>.35?' HIGH':''))}
console.log('questions',N,'pick-longest',(100*hit/N).toFixed(1)+'%',by.join(' '));
