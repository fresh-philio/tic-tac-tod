// Eigene Grafiken: Möbel, Böden, Porträts (alles SVG, keine Dateien)
(function (G) {
const K = '#0b0a0d';
const o = (f, w = 3) => `fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const line = (d, c = K, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const rect = (x,y,w,h,f,r = 3,sw = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${o(f,sw)}/>`;
const circ = (x,y,r,f,sw = 3) => `<circle cx="${x}" cy="${y}" r="${r}" ${o(f,sw)}/>`;
const path = (d,f,sw = 3) => `<path d="${d}" ${o(f,sw)}/>`;
const shadow = `<ellipse cx="54" cy="89" rx="39" ry="7" fill="#000" opacity=".3"/>`;
const hatch = (x,y,n,l) => line([...Array(n).keys()].map(i => `M${x+i*5} ${y}l-${l} ${l}`).join(''), '#0007', 1.5);

const books = (y) => { let x = 19, s = ''; const C = ['#a8323e','#d9c07a','#3f6073','#6d7f5a','#d9d0bd','#7a4a6d'];
  [6,5,8,5,6,9,5,7,6].forEach((w,i) => { if (x + w > 81) return; const h = 17 + (i*7+y)%6;
    s += rect(x, y+22-h, w, h, C[(i+y)%C.length], 1, 2) + line(`M${x+2} ${y+25-h}h${w-4}`, '#0008', 1.5); x += w+1; }); return s; };

const ART = {
  stuhl: shadow + path('M29 60l-4 28M71 60l4 28M36 62l-1 20M64 62l1 20','none',5)
    + path('M28 10q22-8 44 0l-3 40H31z','#8b5a36') + line('M41 13v35M50 11v37M59 13v35',K,3) + line('M31 20q19-7 38 0', '#d79a63', 2)
    + path('M22 50h56l5 14H17z','#b0754a') + path('M17 64h66v6H17z','#6e4428') + line('M28 55h30','#e2ab74',2),
  sessel: shadow + path('M22 80v9M78 80v9','none',6)
    + path('M22 46V20q0-12 12-12h32q12 0 12 12v26z','#8c2f3c') + circ(38,24,2,'#4d141d',1) + circ(50,24,2,'#4d141d',1) + circ(62,24,2,'#4d141d',1) + circ(44,35,2,'#4d141d',1) + circ(56,35,2,'#4d141d',1)
    + rect(10,42,18,40,'#a53b48',9) + rect(72,42,18,40,'#a53b48',9) + rect(27,48,46,22,'#bb4a55',6) + rect(27,68,46,14,'#7a2632',3)
    + line('M15 50q4-5 9 0M76 50q4-5 9 0','#e07b80',2) + hatch(66,70,3,9),
  sofa: shadow + path('M16 80v8M84 80v8','none',6)
    + rect(10,22,80,36,'#2f5a5c',10) + line('M50 26v30',K,2.5) + circ(30,38,2,'#163031',1) + circ(70,38,2,'#163031',1)
    + rect(4,44,17,38,'#3b6f70',8) + rect(79,44,17,38,'#3b6f70',8) + rect(21,54,29,17,'#4a8485',4) + rect(50,54,29,17,'#4a8485',4) + rect(21,70,58,12,'#274b4d',2)
    + path('M24 34l17-3 3 18-17 3z','#d9b54a') + line('M30 37l8 10','#8a6d1f',2),
  bett: shadow + rect(14,4,72,22,'#4a2f22',8) + line('M22 11h56','#8a5b3c',3)
    + rect(17,18,66,74,'#e7dfcc',5) + rect(24,22,23,15,'#fff8ea',7,2.5) + rect(53,22,23,15,'#fff8ea',7,2.5)
    + path('M15 46q35-9 70 0v44q-35 6-70 0z','#42587a') + path('M15 46q35-9 70 0l-2 11q-33-8-66 0z','#cfc4a8',2.5)
    + line('M30 62q8 12 3 24M66 60q-6 14 2 26M48 70q5 6 3 16','#1f2c42',2.5) + line('M20 66v20','#7d94b8',2),
  tisch: shadow + path('M45 58h10l3 24q10 2 14 8H28q4-6 14-8z','#4a2d1c')
    + `<ellipse cx="50" cy="51" rx="43" ry="24" ${o('#5a3522')}/><ellipse cx="50" cy="44" rx="43" ry="24" ${o('#8a5433')}/>`
    + line('M18 42q14 8 30 4M55 58q18 0 28-10','#5f3720',2) + line('M16 36q14-13 40-13','#c28a5c',2.5)
    + `<ellipse cx="36" cy="44" rx="13" ry="7" ${o('#e7dfcc',2.5)}/><ellipse cx="36" cy="44" rx="7" ry="3.500" fill="#a8323e"/>`
    + path('M62 20h16q0 16-8 17-8-1-8-17z','#cfe0e4',2.5) + path('M64 27h12q-1 8-6 8t-6-8z','#8e1f2e',1) + line('M70 37v10M63 48h14',K,2.5),
  regal: shadow + rect(10,6,80,84,'#553321',2) + rect(16,12,68,72,'#241610',1,2) + books(14) + books(38) + books(62)
    + rect(14,36,72,5,'#7a4c2f',1,2) + rect(14,60,72,5,'#7a4c2f',1,2) + rect(14,84,72,6,'#7a4c2f',1,2) + rect(6,3,88,9,'#6d442b',2),
  pflanze: shadow + ['M50 62Q18 60 6 34q30-4 44 28z','M50 62Q82 58 95 30q-32-2-45 32z','M50 62Q26 40 28 8q26 16 22 54z','M50 62Q76 38 70 6 46 20 50 62z','M50 64Q20 76 10 62q18-14 40 2z','M50 64q28 14 42-4-20-12-42 4z']
      .map((d,i) => path(d, ['#2c6142','#35754e','#3f8a5a','#2c6142','#4a9666','#35754e'][i])).join('')
    + line('M50 62L16 40M50 62L84 36M50 62L33 18M50 62L66 16','#9fd1a5',1.5) + path('M31 63h38l-6 28H37z','#a85a30') + rect(27,59,46,10,'#c4713f',3) + hatch(58,73,3,10),
  klavier: shadow + path('M20 70v20M80 70v20M54 66v18','none',6)
    + path('M8 58V22q2-18 30-18 20 0 24 18 4 12 20 14 10 4 10 22z','#1d1b22') + path('M13 22q4-13 24-13 17 2 20 18 5 12 20 16','none',2) + line('M16 40q14-20 30-10','#6b6778',3)
    + path('M8 56h84v16H8z','#2a2731') + rect(13,59,74,10,'#efe8d6',1,2) + line([...Array(10).keys()].map(i => `M${20+i*7} 59v10`).join(''),K,1.2)
    + line([1,2,4,5,6,8,9].map(i => `M${16.5+i*7} 60v5`).join(''),K,3.5),
  statue: shadow + rect(22,78,56,13,'#4a4752',2) + rect(30,68,40,12,'#66626f',2)
    + path('M37 68q-2-24 6-32-3-3 1-6h14q3 4 0 6 10 8 5 32z','#c9c5cf') + line('M46 42q-6 12-3 26M55 40q6 14 2 28M50 50q-2 8 1 17','#77727f',2.5)
    + path('M58 34q16-2 14-22l-7 1q1 13-10 14z','#bab5c2') + circ(49,21,11,'#d8d4de') + path('M38 20q2-13 14-11 10 2 8 12-10-8-22-1z','#8f8a9a',2.5) + hatch(58,54,3,11),
  kamin: shadow + rect(10,20,80,70,'#6f5a55',2) + line('M10 34h80M10 48h16M74 48h16M10 62h16M74 62h16M10 76h16M74 76h16M30 20v14M55 20v14M75 20v14','#3b2d2a',2)
    + path('M26 90V52q24-18 48 0v38z','#120c0c') + path('M34 84q-4-16 8-24 0 9 6 10-3-15 9-24-2 14 8 20 8 9 1 18z','#e8722c',2.5) + path('M43 84q-3-10 7-17 1 9 7 11t0 6z','#f6d04d',1.5)
    + line('M30 86l40-6M30 80l40 6','#4a2a18',5) + rect(4,13,92,10,'#8c736c',2) + rect(72,1,9,13,'#d9b54a',2,2)
};

// Teppich über 1–3 Felder, liegend (w×1) oder hochkant
function rug(len, vertical) {
  const W = vertical ? 100 : len*100, H = vertical ? len*100 : 100;
  let f = ''; for (let i = 14; i < (vertical?W:H)-8; i += 9) f += vertical ? `M${i} 3v8M${i} ${H-11}v8` : `M3 ${i}h8M${W-11} ${i}h8`;
  let d = ''; for (let i = 0; i < len; i++) { const x = vertical ? 50 : 50+i*100, y = vertical ? 50+i*100 : 50;
    d += path(`M${x} ${y-22}l18 22-18 22-18-22z`,'#d9b54a',2.5) + path(`M${x} ${y-11}l9 11-9 11-9-11z`,'#2f5a5c',2); }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${line(f,'#d9d0bd',3)}${rect(9,9,W-18,H-18,'#86303a',4,3.5)}<rect x="17" y="17" width="${W-34}" height="${H-34}" fill="none" stroke="#d9b54a" stroke-width="3" stroke-dasharray="9 5"/>${d}</svg>`;
}

const url = s => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'>${s}</svg>`).replace(/'/g,'%27')}")`;
const FLOORS = {
  diele:   ['#6b5446', url(`<path d="M0 0v60M15 0v60M30 0v60M45 0v60M0 22h15M15 48h15M30 12h15M45 38h15" stroke="#000" stroke-opacity=".32" stroke-width="1.500" fill="none"/>`)],
  parkett: ['#70503c', url(`<path d="M0 0h30v30H0zM30 30h30v30H30zM10 0v30M20 0v30M40 30v30M50 30v30M30 10h30M30 20h30M0 40h30M0 50h30" stroke="#000" stroke-opacity=".3" stroke-width="1.300" fill="none"/>`)],
  kachel:  ['#77767c', url(`<path d="M0 0h30v30H0zM30 30h30v30H30z" fill="#000" fill-opacity=".22"/>`)],
  stein:   ['#59636a', url(`<path d="M0 20h60M0 42h60M22 0v20M44 20v22M14 42v18" stroke="#000" stroke-opacity=".32" stroke-width="1.500" fill="none"/><path d="M6 8h3M36 30h2M50 52h3" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`)],
  samt:    ['#5d3947', url(`<path d="M15 8l7 7-7 7-7-7zM45 38l7 7-7 7-7-7z" fill="#000" fill-opacity=".2"/><circle cx="45" cy="15" r="1.500" fill="#d9b54a" fill-opacity=".5"/><circle cx="15" cy="45" r="1.500" fill="#d9b54a" fill-opacity=".5"/>`)]
};

// Porträts: [Haarfarbe, Haut, Kleidung, Frisur, Extra]
const PEOPLE = {
  Ada:['#c9c6c2','#c99678','#2b2b33','locken','brille'], Bruno:['#2a2025','#e0b08c','#3d5a45','kurz','bart'],
  Cleo:['#17131a','#a9714e','#8c2f3c','bob','ohrring'], Dario:['#5a3421','#d9a37e','#38496b','tolle','schnauz'],
  Elsa:['#d9b25a','#efc7a8','#5d3d6e','lang',''], Fritz:['#8c8a90','#dcae90','#54442f','glatze','brille'],
  Greta:['#a8472a','#edc1a0','#2f5a5c','dutt',''], Hugo:['#1c1a1f','#8d5a3d','#6b6470','hut',''],
  Ines:['#2d1b14','#c68863','#a86a2a','lang','brille'], Jakob:['#b98a4e','#e8bb99','#2e4a58','tolle','']
};
function portrait(name) {
  const [hair, skin, cloth, style, extra] = PEOPLE[name] || PEOPLE.Ada;
  const back = {lang: path('M22 46q-4-36 28-36t28 36l4 34H18z',hair), bob: path('M23 66q-10-56 27-56t27 56q-13 4-14-6H37q-1 10-14 6z',hair),
    locken: [[28,30],[40,20],[56,19],[70,29],[75,45],[25,46],[27,60],[73,60]].map(([x,y]) => circ(x,y,12,hair)).join(''), dutt: circ(50,12,11,hair)}[style] || '';
  const top = {kurz: path('M29 40q-2-27 21-27t21 27q-6-13-21-13t-21 13z',hair), tolle: path('M28 42q-6-26 18-30 24-6 28 14-8-3-12 0 9 4 9 16-8-14-20-12-16 2-23 12z',hair),
    lang: path('M29 42q0-28 24-28 18 2 19 26-18-2-26-16-4 13-17 18z',hair), bob: path('M29 38q3-24 21-24t21 24q-21-10-42 0z',hair),
    locken: circ(40,28,9,hair) + circ(54,25,10,hair) + circ(65,32,8,hair), dutt: path('M29 42q-1-27 21-27t21 27q-8-15-21-16-13 1-21 16z',hair),
    glatze: path('M29 46q-5-8 0-16 1 8 4 10zM71 46q5-8 0-16-1 8-4 10z',hair) + line('M42 20q7-4 14-1','#fff8',3),
    hut: path('M30 29q0-22 20-20t20 20z','#2a2830') + rect(30,24,40,7,'#c4182b',1,2) + path('M15 33q35-9 70 0-35 8-70 0z','#2a2830')}[style];
  const x = {brille: `<circle cx="40" cy="45" r="8" fill="#cfe0e433" stroke="${K}" stroke-width="2.500"/><circle cx="60" cy="45" r="8" fill="#cfe0e433" stroke="${K}" stroke-width="2.500"/>` + line('M48 44h4',K,2.5),
    bart: path('M30 50q3 28 20 28t20-28q-6 9-12 8-8-5-16 0-6 1-12-8z',hair), schnauz: path('M37 60q7-8 13-2 6-6 13 2-7 4-13 1-6 3-13-1z',hair,1.5),
    ohrring: circ(28,57,3.5,'#d9b54a',1.5) + circ(72,57,3.5,'#d9b54a',1.5)}[extra] || '';
  return `<svg viewBox="0 0 100 100">${back}${path('M14 100q2-25 36-27 34 2 36 27z',cloth)}${path('M41 64h18v14q-9 8-18 0z',skin)}
<path d="M42 78l8 10 8-10" ${o('#e7dfcc',2)}/>${path('M29 42q0-25 21-25t21 25q0 30-21 30T29 42z',skin)}<path d="M62 24q14 16 6 36-6 12-18 12 19-12 12-48z" fill="#000" opacity=".18"/>
${line('M35 39q5-3 10 0M55 39q5-3 10 0',K,2.5)}<circle cx="40" cy="45" r="2.800" fill="${K}"/><circle cx="60" cy="45" r="2.800" fill="${K}"/>${line('M50 46l-3 10h5M43 63q7 3 14 0',K,2)}${top}${x}</svg>`;
}
const skull = `<svg viewBox="0 0 100 100">${path('M22 46q0-32 28-32t28 32q0 14-9 19v14H31V65q-9-5-9-19z','#e7dfcc',4)}${circ(39,46,8,K)}${circ(61,46,8,K)}${path('M50 55l-5 9h10z',K,2)}${line('M42 70v9M50 70v9M58 70v9',K,3)}</svg>`;
G.ART = {obj: id => `<svg viewBox="0 0 100 100" aria-label="${id}">${ART[id]}</svg>`, rug, FLOORS, portrait, skull};
})(self);
