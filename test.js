// node test.js : prüft Eindeutigkeit per Brute Force gegen den Logik-Solver
require('./gen.js');
for (const n of [5,6,7]) {
  const N = n===7 ? 60 : 200; const mix={}; let gen=0, max=0, sum=0, bad=0, two=0, lv=[0,0,0,0];
  for (let s=0;s<N;s++) {
    const t=Date.now(), p=TTT.generate(n,'t'+s), d=Date.now()-t; sum+=d; max=Math.max(max,d); lv[p.level]++;
    two+=p.clues.filter(c=>c.length>1).length; gen+=p.general.length; p.clues.flat().forEach(c=>{const k=c.kind.split(':')[0];mix[k]=(mix[k]||0)+1});
    const cl=p.clues.flat().concat(p.general), free=[...Array(n*n).keys()].filter(i=>!p.obj[i]||TTT.OBJ[p.obj[i]].sit), a=[]; let found=0;
    (function bt(i){ if(i===n){ const v=a[n-1]; if(a.slice(0,-1).filter(c=>p.room[c]===p.room[v]).length!==1) return;
        if(cl.every(k=>k.kind==='anzahl'?a.filter(c=>p.obj[c]===k.obj).length===k.k:k.j===undefined?k.f(a[k.i]):k.f(a[k.i],a[k.j]))) found++; return; }
      for(const c of free) if(a.slice(0,i).every(b=>b%n!==c%n&&Math.floor(b/n)!==Math.floor(c/n))){a[i]=c;
        if(cl.every(k=>k.i!==i||k.j!==undefined||k.f(c))) bt(i+1);} })(0);
    if(found!==1) bad++;
  }
  console.log(`${n}x${n}: ${N} Fälle, nicht eindeutig ${bad}, Ø ${Math.round(sum/N)}ms, max ${max}ms, Level1-3 ${lv.slice(1)}, Doppelhinweise je Fall ${(two/N).toFixed(2)}, allgemeine ${gen}`, JSON.stringify(mix));
}
const a=TTT.generate(6,'x'), b=TTT.generate(6,'x');
console.log('Seed stabil:', JSON.stringify(a.sol)===JSON.stringify(b.sol));
console.log(a.general.map(k=>k.text).join(' ')); a.clues.forEach((c,i)=>console.log(a.people[i][0]+':', c.map(k=>k.text).join(' ')));
