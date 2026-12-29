// Tic-Tac-Tod Generator. Gleicher Seed + Größe + VERSION = gleicher Fall.
(function (G) {
const VERSION = 2;
function rng(str) {
  let h = 2166136261;
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const OBJ = {
  stuhl:{sit:1, ein:'einem Stuhl', auf:'auf einem Stuhl'},
  sofa:{sit:1, ein:'einem Sofa', auf:'auf einem Sofa'},
  bett:{sit:1, ein:'einem Bett', auf:'auf einem Bett'},
  teppich:{sit:1, ein:'einem Teppich', auf:'auf einem Teppich'},
  sessel:{sit:1, ein:'einem Sessel', auf:'in einem Sessel'},
  klavier:{sit:0, ein:'einem Klavier'},
  statue:{sit:0, ein:'einer Statue'},
  kamin:{sit:0, ein:'einem Kamin'},
  tisch:{sit:0, ein:'einem Tisch'},
  regal:{sit:0, ein:'einem Regal'},
  pflanze:{sit:0, ein:'einer Pflanze'}
};
const R = (name, inn, floor, obj) => ({name, inn, floor, obj});
const SCENES = [
 {name:'Villa Rabenstein', rooms:[R('Salon','im Salon','diele',['sofa','sessel','teppich','klavier','kamin']),R('Küche','in der Küche','kachel',['stuhl','tisch','regal']),R('Schlafzimmer','im Schlafzimmer','diele',['bett','teppich','sessel','regal']),R('Bibliothek','in der Bibliothek','parkett',['sessel','regal','teppich','kamin']),R('Wintergarten','im Wintergarten','stein',['pflanze','stuhl','statue','tisch']),R('Speisesaal','im Speisesaal','parkett',['stuhl','tisch','teppich'])]},
 {name:'Club Nachtschatten', rooms:[R('Bar','an der Bar','kachel',['stuhl','tisch','regal']),R('Lounge','in der Lounge','samt',['sofa','sessel','teppich','pflanze']),R('Bühne','auf der Bühne','diele',['stuhl','klavier','teppich']),R('Büro','im Büro','parkett',['sessel','tisch','regal']),R('Garderobe','in der Garderobe','stein',['regal','stuhl','teppich']),R('Separee','im Separee','samt',['sofa','tisch','bett','sessel'])]},
 {name:'Hotel Zum letzten Gast', rooms:[R('Foyer','im Foyer','kachel',['sofa','statue','teppich','pflanze']),R('Suite','in der Suite','samt',['bett','sofa','teppich','kamin']),R('Restaurant','im Restaurant','parkett',['stuhl','tisch','klavier']),R('Wäschekammer','in der Wäschekammer','stein',['regal','stuhl']),R('Zimmer 13','in Zimmer 13','diele',['bett','sessel','tisch','stuhl']),R('Kontor','im Kontor','diele',['sessel','regal','tisch'])]}
];
const NAMES = [['Ada','w'],['Bruno','m'],['Cleo','w'],['Dario','m'],['Elsa','w'],['Fritz','m'],['Greta','w'],['Hugo','m'],['Ines','w'],['Jakob','m']];
const VICTIMS = [['Viktor','m'],['Vera','w'],['Valentin','m'],['Viola','w']];
const CFG = {5:{rooms:3,label:'Leicht'},6:{rooms:4,label:'Knifflig'},7:{rooms:5,label:'Übel'}};

function world(n, rand) {
  const int = k => Math.floor(rand() * k), pick = a => a[int(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const scene = pick(SCENES);
  let rects = [[0,0,n,n]];
  while (rects.length < CFG[n].rooms) {
    rects.sort((a,b) => b[2]*b[3] - a[2]*a[3]);
    const i = rects.findIndex(r => r[2] >= 4 || r[3] >= 4);
    if (i < 0) return null;
    const [y,x,h,w] = rects.splice(i,1)[0];
    if (h >= 4 && (h > w || (h === w && rand() < .5) || w < 4)) { const c = 2 + int(h-3); rects.push([y,x,c,w],[y+c,x,h-c,w]); }
    else { const c = 2 + int(w-3); rects.push([y,x,h,c],[y,x+c,h,w-c]); }
  }
  const rooms = shuffle(scene.rooms).slice(0, rects.length);
  const room = [], obj = Array(n*n).fill(null), rugs = [];
  rects.forEach(([y,x,h,w], i) => {
    const cells = [];
    for (let r=y;r<y+h;r++) for (let c=x;c<x+w;c++) { room[r*n+c] = i; cells.push(r*n+c); }
    let quota = Math.max(2, Math.round(cells.length * .42));
    if (rooms[i].obj.includes('teppich') && rand() < .8) {
      const flat = w > 1 && (h < 2 || rand() < .6), len = Math.min(flat ? w : h, 2 + int(2));
      const r0 = y + int(flat ? h : h-len+1), c0 = x + int(flat ? w-len+1 : w);
      const run = [...Array(len).keys()].map(k => (r0 + (flat?0:k))*n + c0 + (flat?k:0));
      run.forEach(c => obj[c] = 'teppich'); rugs.push(run); quota -= 1;
    }
    const others = rooms[i].obj.filter(o => o !== 'teppich');
    shuffle(cells.filter(c => !obj[c])).slice(0, quota).forEach(c => obj[c] = pick(others));
  });
  const adj = [...Array(n*n).keys()].map(i => {
    const r = Math.floor(i/n), c = i%n;
    return [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([y,x]) => y>=0&&x>=0&&y<n&&x<n&&room[y*n+x]===room[i]).map(([y,x]) => y*n+x);
  });
  const free = [...Array(n*n).keys()].filter(i => !obj[i] || OBJ[obj[i]].sit);
  // Lösung: eine Person je Zeile/Spalte, genau ein Verdächtiger beim Opfer (Index n-1)
  // unter mehreren Lösungen die nehmen, bei der die meisten sitzen oder liegen
  let sol = null, bestSit = -1, found = 0;
  for (let t=0;t<1500 && found<12;t++) {
    const cols = shuffle([...Array(n).keys()]);
    const cells = cols.map((c,r) => r*n+c);
    if (!cells.every(i => free.includes(i))) continue;
    const vs = shuffle(cells).filter(v => cells.filter(i => i!==v && room[i]===room[v]).length === 1);
    if (!vs.length) continue;
    found++;
    const sit = cells.filter(c => obj[c] && c !== vs[0]).length;
    if (sit > bestSit) { bestSit = sit; sol = shuffle(cells.filter(i => i!==vs[0])).concat(vs[0]); }
  }
  if (!sol) return null;
  return {n, scene, rooms, room, obj, adj, free, rugs, sol, int, pick, shuffle};
}

// Allgemeine Hinweise: wie viele Personen (inkl. Opfer) auf einer Objektart waren
function generalClues(w) {
  const WORD = ['Niemand war','Genau eine Person war','Genau zwei Personen waren','Genau drei Personen waren'];
  return [...new Set(w.obj.filter(o => o && OBJ[o].sit))].map(o => {
    const k = w.sol.filter(c => w.obj[c] === o).length;
    return k < WORD.length && {kind:'anzahl', obj:o, k, text:`${WORD[k]} ${OBJ[o].auf}.`};
  }).filter(Boolean);
}

// Alle wahren Aussagen über Verdächtigen i
function clues(w, i, names) {
  const {n, room, obj, adj, sol, rooms} = w, me = sol[i], L = [];
  const row = c => Math.floor(c/n), col = c => c%n;
  const sie = names[i][1] === 'w' ? 'Sie' : 'Er';
  const un = (kind, text, f) => L.push({i, kind, text: sie+' '+text+'.', f});
  const bi = (kind, j, text, f) => L.push({i, j, kind, text: sie+' '+text+'.', f});
  rooms.forEach((rm, k) => {
    if (room[me] === k) un('raum', `war ${rm.inn}`, c => room[c] === k);
    else un('nraum', `war nicht ${rm.inn}`, c => room[c] !== k);
  });
  if (obj[me]) un('auf', `${{teppich:'stand',bett:'lag'}[obj[me]] || 'saß'} ${OBJ[obj[me]].auf}`, c => obj[c] === obj[me]);
  for (const o of new Set(adj[me].map(c => obj[c]).filter(Boolean)))
    un('neben:'+o, `war neben ${OBJ[o].ein}`, c => adj[c].some(a => obj[a] === o));
  const corner = c => { const h = adj[c].some(a => row(a)===row(c)-1) && adj[c].some(a => row(a)===row(c)+1); const v = adj[c].some(a => col(a)===col(c)-1) && adj[c].some(a => col(a)===col(c)+1); return !h && !v; };
  if (corner(me)) un('ecke', 'stand in einer Raumecke', corner);
  un('zeile', `war in Zeile ${row(me)+1}`, c => row(c) === row(me));
  un('spalte', `war in Spalte ${'ABCDEFG'[col(me)]}`, c => col(c) === col(me));
  for (let j=0;j<n-1;j++) {
    if (j === i) continue;
    const o = sol[j], nm = names[j][0], dr = row(o)-row(me), dc = col(o)-col(me);
    if (room[o] === room[me]) bi('mit', j, `war im selben Raum wie ${nm}`, (a,b) => room[a] === room[b]);
    if (Math.abs(dr) === 1) bi('zeile1', j, `war genau eine Zeile ${dr>0?'nördlich':'südlich'} von ${nm}`, (a,b) => row(b)-row(a) === dr);
    if (Math.abs(dc) === 1) bi('spalte1', j, `war genau eine Spalte ${dc>0?'westlich':'östlich'} von ${nm}`, (a,b) => col(b)-col(a) === dc);
    bi('ns', j, `war weiter ${dr>0?'nördlich':'südlich'} als ${nm}`, (a,b) => Math.sign(row(b)-row(a)) === Math.sign(dr));
    bi('wo', j, `war weiter ${dc>0?'westlich':'östlich'} als ${nm}`, (a,b) => Math.sign(col(b)-col(a)) === Math.sign(dc));
  }
  return L;
}

// Schlussfolgert wie ein Mensch (kein Raten). Sind am Ende alle Domänen einelementig,
// ist der Fall beweisbar eindeutig.
function deduce(w, cl) {
  const {n, room, free} = w, row = c => Math.floor(c/n), col = c => c%n;
  const D = [...Array(n)].map(() => new Set(free));
  const clash = (a,b) => row(a)===row(b) || col(a)===col(b);
  let level = 1, changed = true;
  const keep = (i, f) => { for (const c of D[i]) if (!f(c)) { D[i].delete(c); changed = true; } };
  cl.forEach(k => { if (k.i !== undefined && k.j === undefined) keep(k.i, k.f); });
  const counts = () => {
    for (const k of cl) if (k.kind === 'anzahl') {
      const on = c => w.obj[c] === k.obj, all = [...Array(n).keys()];
      const sure = all.filter(i => [...D[i]].every(on)), may = all.filter(i => [...D[i]].some(on));
      if (sure.length === k.k) all.filter(i => !sure.includes(i)).forEach(i => keep(i, c => !on(c)));
      else if (may.length === k.k) may.forEach(i => keep(i, on));
    }
  };
  const basic = () => {
    for (let i=0;i<n;i++) if (D[i].size === 1) { const [p] = D[i]; for (let j=0;j<n;j++) if (j!==i) keep(j, c => !clash(c,p)); }
    for (const line of [row,col]) for (let l=0;l<n;l++) {
      const who = D.map((d,i) => [...d].some(c => line(c)===l) ? i : -1).filter(i => i>=0);
      if (who.length === 1) keep(who[0], c => line(c)===l);
    }
  };
  const relations = () => {
    for (const k of cl) if (k.j !== undefined) {
      keep(k.i, a => [...D[k.j]].some(b => !clash(a,b) && k.f(a,b)));
      keep(k.j, b => [...D[k.i]].some(a => !clash(a,b) && k.f(a,b)));
    }
  };
  const murder = () => {
    const V = n-1;
    keep(V, v => {
      let can = 0, forced = 0;
      for (let i=0;i<V;i++) {
        const fit = [...D[i]].filter(c => !clash(c,v));
        if (!fit.length) return false;
        if (fit.some(c => room[c]===room[v])) can++;
        if (fit.every(c => room[c]===room[v])) forced++;
      }
      return can >= 1 && forced <= 1;
    });
    if (D[V].size === 1) {
      const [v] = D[V], with_ = [...Array(V).keys()].filter(i => [...D[i]].some(c => room[c]===room[v]));
      const sure = with_.filter(i => [...D[i]].every(c => room[c]===room[v]));
      if (sure.length === 1) for (let i=0;i<V;i++) if (i!==sure[0]) keep(i, c => room[c]!==room[v]);
      if (with_.length === 1) keep(with_[0], c => room[c]===room[v]);
    }
  };
  const groups = () => { // k Personen passen nur in k Linien
    for (const line of [row,col]) for (let m=1;m<(1<<n);m++) {
      const lines = i => [...D[i]].every(c => m & (1<<line(c)));
      const inside = [...Array(n).keys()].filter(lines);
      let size = 0; for (let b=m;b;b>>=1) size += b&1;
      if (size > 1 && size < n && inside.length === size)
        for (let i=0;i<n;i++) if (!inside.includes(i)) keep(i, c => !(m & (1<<line(c))));
    }
  };
  while (changed) {
    changed = false; basic(); if (changed) continue;
    relations(); if (changed) { level = Math.max(level,2); continue; }
    counts(); if (changed) { level = Math.max(level,2); continue; }
    murder(); if (changed) continue;
    groups(); if (changed) level = 3;
  }
  return {solved: D.every(d => d.size===1), score: D.reduce((s,d) => s+d.size, 0), D, level};
}

const REL = ['mit','zeile1','spalte1','ns','wo'];
const WEIGHT = {auf:6, raum:2.2, neben:.6, mit:.8, zeile1:.6, spalte1:.6, ecke:.6, nraum:.25, ns:.35, wo:.35, zeile:.12, spalte:.12};
function fair(set, n) {
  const c = {}; for (const k of set) { const g = REL.includes(k.kind) ? 'rel' : k.kind.split(':')[0]; c[g] = (c[g]||0)+1; }
  const max = {neben: n<6?1:2, rel:2, raum:2, nraum:1, zeile:1, spalte:1, ecke:1};
  return Object.keys(max).every(g => (c[g]||0) <= max[g]) && new Set(set.map(k => k.text.slice(3))).size === set.length;
}
// kleiner = schöner: wenig Doppelhinweise und Nachbarschaft, viel "saß auf"
const ugliness = r => r.set.reduce((s,c) => s + (c.length-1)*3 + c.reduce((t,k) => t + (k.kind==='auf' ? -2 : k.kind.startsWith('neben') ? 1.5 : REL.includes(k.kind) ? .7 : 0), 0), 0);

function attemptCase(w, n, rand, names) {
  const all = [...Array(n-1).keys()].map(i => clues(w, i, names));
  const draw = i => {
    const L = all[i], kinds = [...new Set(L.map(c => c.kind))], wt = k => WEIGHT[k.split(':')[0]] ?? .5;
    let x = rand() * kinds.reduce((s,k) => s + wt(k), 0), kind = kinds[0];
    for (const k of kinds) { x -= wt(k); if (x <= 0) { kind = k; break; } }
    return w.pick(L.filter(c => c.kind === kind));
  };
  const gens = generalClues(w), gen = gens.length && rand() < .75 ? [w.pick(gens)] : [];
  let set = all.map((_,i) => [draw(i)]), best = deduce(w, set.flat().concat(gen));
  for (let step=0; step<450 && !(best.solved && fair(set.flat(), n)); step++) {
    const i = w.int(n-1), next = set.slice();
    next[i] = step > 300 && rand() < .5 ? [set[i][0], draw(i)] : [draw(i)];
    if (!fair(next.flat(), n) && fair(set.flat(), n)) continue;
    const res = deduce(w, next.flat().concat(gen));
    if (res.score <= best.score) { set = next; best = res; }
  }
  if (!best.solved || !fair(set.flat(), n)) return null;
  // überflüssige Zweitsätze streichen
  set.forEach((c,i) => { if (c.length > 1) for (const one of c) { const next = set.slice(); next[i] = [one];
    const res = deduce(w, next.flat().concat(gen)); if (res.solved) { set = next; best = res; break; } } });
  const general = gen.filter(x => !deduce(w, set.flat()).solved);
  return {set, general, level: best.level};
}

function generate(n, seed) {
  const rand = rng(`${VERSION}|${n}|${seed}`);
  let top = null, hits = 0;
  for (let attempt=0; attempt<300 && hits<6; attempt++) {
    const w = world(n, rand); if (!w) continue;
    const names = w.shuffle(NAMES).slice(0, n-1);
    const victim = w.pick(VICTIMS);
    const r = attemptCase(w, n, rand, names);
    if (!r) continue;
    hits++;
    if (!top || ugliness(r) < ugliness(top.r)) top = {w, names, victim, r};
  }
  if (!top) throw new Error('Kein Fall gefunden');
  const {w, names, victim, r} = top;
  const murderer = [...Array(n-1).keys()].find(i => w.room[w.sol[i]] === w.room[w.sol[n-1]]);
  return {n, seed, scene:w.scene.name, rooms:w.rooms, room:w.room, obj:w.obj, adj:w.adj, free:w.free, rugs:w.rugs, sol:w.sol,
    people: names.concat([victim]), clues: r.set, general: r.general, murderer, level: r.level};
}
G.TTT = {VERSION, CFG, OBJ, generate, deduce};
})(typeof self !== 'undefined' ? self : globalThis);
