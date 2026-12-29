(() => {
const $ = id => document.getElementById(id);
const COLORS = ['#3f7ab5','#a35aa6','#3f9a6f','#c9732f','#7482ab','#b39128'];
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'}).format(new Date());
let P, key, state, sel = 0, xMode = false, history_ = [], size = 6, seed, done = false;

function load(n, sd) {
  size = TTT.CFG[n] ? n : 6; seed = sd;
  P = TTT.generate(size, seed);
  key = `ttt${TTT.VERSION}-${size}-${seed}`;
  const saved = store.get(key);
  state = saved || { pos: Array(size).fill(null), x: [] };
  history_ = []; sel = 0; xMode = false; done = false;
  location.replace(`#f${TTT.VERSION}-${size}-${seed}`);
  const d = seed.startsWith('tag-') ? `Tagesfall ${seed.slice(4).split('-').reverse().join('.')}` : `Akte ${seed}`;
  $('caption').textContent = `${d} · ${P.scene} · ${P.people[size-1][0]} ist tot. Wer war's?`;
  $('msg').textContent = '';
  render(); check();
}
const name = i => P.people[i][0];
const tok = i => i === size-1 ? `<span class="tok dead">${ART.skull}</span>`
  : `<span class="tok" style="--c:${COLORS[i]}">${ART.portrait(name(i))}<em>${name(i)[0]}</em></span>`;
const blocked = c => P.obj[c] && !TTT.OBJ[P.obj[c]].sit;

function render() {
  const b = $('board'), n = size;
  b.style.gridTemplateColumns = `14px repeat(${n},minmax(0,1fr))`;
  const at = (r,c,h=1,w=1) => `grid-area:${r+2}/${c+2}/span ${h}/span ${w}`;
  let h = [...Array(n)].map((_,c) => `<div class="coord" style="grid-area:1/${c+2}">${'ABCDEFG'[c]}</div><div class="coord" style="grid-area:${c+2}/1">${c+1}</div>`).join('');
  for (let c=0;c<n*n;c++) {
    const r = Math.floor(c/n), k = c%n, rm = P.room[c], who = state.pos.indexOf(c), [bg, tex] = ART.FLOORS[P.rooms[rm].floor];
    let inner = P.obj[c] && P.obj[c] !== 'teppich' ? ART.obj(P.obj[c]) : '';
    if (who >= 0) inner += tok(who);
    else if (!blocked(c)) {
      if (state.x.includes(c)) inner += '<span class="x">✕</span>';
      else if (state.pos.some(p => p !== null && (Math.floor(p/n) === r || p%n === k))) inner += '<span class="x auto">✕</span>';
    }
    const cls = ['cell', blocked(c)?'blocked':'', r && P.room[c-n]!==rm?'t':'', k && P.room[c-1]!==rm?'l':''].join(' ');
    h += `<div class="${cls}" data-c="${c}" style="${at(r,k)};background-color:${bg};background-image:${tex.replace(/"/g,"'")}">${inner}</div>`;
  }
  for (const run of P.rugs) {
    const r = Math.floor(run[0]/n), k = run[0]%n, v = run.length > 1 && run[1]-run[0] === n;
    h += `<div class="rug" style="${at(r,k,v?run.length:1,v?1:run.length)}">${ART.rug(run.length, v)}</div>`;
  }
  P.rooms.forEach((rm,i) => { // Raumname unten im Raum
    const cells = [...Array(n*n).keys()].filter(c => P.room[c] === i), r = Math.floor(Math.max(...cells)/n);
    const row = cells.filter(c => Math.floor(c/n) === r);
    h += `<div class="label" style="${at(r, row[0]%n, 1, row.length)}">${rm.name}</div>`;
  });
  b.innerHTML = h;
  $('legend').innerHTML = [...new Set(P.obj.filter(Boolean))].map(id => `<span>${id === 'teppich' ? ART.rug(1) : ART.obj(id)}${id[0].toUpperCase() + id.slice(1)}${TTT.OBJ[id].sit ? '' : ' ⊘'}</span>`).join('');
  $('general').innerHTML = P.general.map(g => `<p><b>Spurenlage</b>${g.text}</p>`).join('');
  $('cards').innerHTML = P.people.map((p,i) => `<li data-i="${i}" class="${i===sel?'sel':''} ${state.pos[i]!==null?'placed':''}">${tok(i)}<div><span class="name">${p[0]}${i===n-1?' (Opfer)':''}</span>${i===n-1
    ? `War mit ${p[1]==='w'?'ihrem':'seinem'} Mörder allein in einem Raum.` : P.clues[i].map(k=>k.text).join(' ')}</div></li>`).join('');
  $('mode').textContent = xMode ? '✕ Ausschließen' : '● Setzen';
  $('mode').classList.toggle('on', xMode);
  $('sizes').innerHTML = Object.entries(TTT.CFG).map(([g,c]) => `<button data-g="${g}" class="${+g===size?'on':''}">${c.label} ${g}×${g}</button>`).join('');
}
const snapshot = () => history_.push(JSON.stringify(state));
function save() { store.set(key, state); render(); check(); }

function place(c) {
  if (done || blocked(c)) return;
  const who = state.pos.indexOf(c);
  snapshot();
  if (xMode) {
    if (who >= 0) return;
    state.x = state.x.includes(c) ? state.x.filter(v => v!==c) : state.x.concat(c);
  } else if (who >= 0) { state.pos[who] = null; sel = who; }
  else {
    state.pos[sel] = c; state.x = state.x.filter(v => v!==c);
    const next = state.pos.indexOf(null); if (next >= 0) sel = next;
  }
  $('msg').textContent = ''; save();
}
// nennt die verletzte Aussage oder Regel
function problems() {
  const p = state.pos, out = [];
  P.clues.flat().forEach(k => { if (!(k.j === undefined ? k.f(p[k.i]) : k.f(p[k.i], p[k.j]))) out.push(`${name(k.i)}: „${k.text}“ stimmt nicht.`); });
  P.general.forEach(g => { if (p.filter(c => P.obj[c] === g.obj).length !== g.k) out.push(`„${g.text}“ stimmt nicht.`); });
  if (new Set(p.map(c => c % size)).size < size || new Set(p.map(c => Math.floor(c / size))).size < size) out.push('Zwei Personen teilen sich eine Zeile oder Spalte.');
  if (p.slice(0,-1).filter(c => P.room[c] === P.room[p[size-1]]).length !== 1) out.push('Das Opfer muss mit genau einer Person im Raum sein.');
  return [...new Set(out)].slice(0, 2);
}
function check() {
  if (state.pos.some(p => p === null)) return;
  const wrong = state.pos.filter((p,i) => p !== P.sol[i]).length;
  if (wrong) { $('msg').textContent = `Passt noch nicht. ${problems().join(' ')}`; return; }
  done = true;
  dialog(`<h2>WER WAR'S?</h2><p>Alle stehen richtig. Zeig auf den Mörder.</p>` +
    P.people.slice(0,-1).map((p,i) => `<button data-acc="${i}">${p[0]}</button>`).join(''));
}
function dialog(html) { $('dlgBody').innerHTML = html; if (!$('dlg').open) $('dlg').showModal(); }

function hint() {
  if (done) return check();
  const wrong = state.pos.findIndex((p,i) => p !== null && p !== P.sol[i]);
  snapshot();
  if (wrong >= 0) { state.pos[wrong] = null; sel = wrong; $('msg').textContent = `${name(wrong)} stand falsch.`; return save(); }
  // die Person mit den wenigsten möglichen Feldern laut eigenem Hinweis
  const D = [...Array(size).keys()];
  const open = D.filter(i => state.pos[i] === null);
  if (!open.length) return;
  const cl = P.clues.flat();
  
  const count = i => cl.filter(k => k.i === i && k.j === undefined).reduce((set,k) => set.filter(k.f), P.free).length;
  const i = open.sort((a,b) => (a===size-1) - (b===size-1) || count(a) - count(b))[0];
  state.pos[i] = P.sol[i]; state.x = state.x.filter(v => v !== P.sol[i]);
  $('msg').textContent = `Ein Informant verrät, wo ${name(i)} war.`;
  save();
}
const newSeed = () => Math.random().toString(36).slice(2,8).toUpperCase();

$('board').onclick = e => { const el = e.target.closest('.cell'); if (el) place(+el.dataset.c); };
$('cards').onclick = e => { const el = e.target.closest('li'); if (el) { sel = +el.dataset.i; render(); } };
$('mode').onclick = () => { xMode = !xMode; render(); };
$('undo').onclick = () => { if (history_.length) { state = JSON.parse(history_.pop()); done = false; save(); } };
$('reset').onclick = () => { snapshot(); state = {pos:Array(size).fill(null), x:[]}; done = false; $('msg').textContent=''; save(); };
$('hint').onclick = hint;
$('daily').onclick = () => load(size, 'tag-' + today());
$('random').onclick = () => load(size, newSeed());
$('sizes').onclick = e => { const g = e.target.dataset.g; if (g) load(+g, seed); };
$('share').onclick = async () => {
  const url = location.href;
  try { if (navigator.share) await navigator.share({title:'Tic-Tac-Tod', url}); else { await navigator.clipboard.writeText(url); $('msg').textContent = 'Link kopiert.'; } }
  catch (e) { if (e.name !== 'AbortError') dialog(`<h2>LINK</h2><p style="word-break:break-all">${url.replace(/[<>&]/g,'')}</p>`); }
};
$('help').onclick = () => dialog(`<h2>SO GEHT'S</h2><ul><li>In jeder Zeile und Spalte steht genau eine Person.</li><li>Auf Stühlen, Sofas, Betten und Teppichen kann jemand sein. Schraffierte Felder sind tabu.</li><li>„Neben“ heißt oben, unten, links oder rechts im selben Raum.</li><li>Nördlich ist oben, westlich ist links.</li><li>Der Mörder ist als einzige Person mit dem Opfer im selben Raum.</li></ul><p>Karte antippen, dann aufs Feld tippen. Nochmal tippen entfernt.</p>`);
$('close').onclick = () => $('dlg').close();
$('dlgBody').onclick = e => {
  const a = e.target.dataset.acc; if (a === undefined) return;
  if (+a === P.murderer) dialog(`<h2>ÜBERFÜHRT!</h2><p>${name(+a)} war allein mit ${name(size-1)} ${P.rooms[P.room[P.sol[+a]]].inn}. Fall geschlossen.</p>`);
  else { e.target.disabled = true; e.target.textContent = 'Alibi!'; }
};
function fromHash() {
  const [, v, gs, raw] = location.hash.match(/^#f(\d+)-(\d)-([\w-]{1,20})$/) || [];
  const sd = raw || '', g = +gs || 6;
  if (sd && (sd !== seed || g !== size)) load(g, sd); else if (!sd && !seed) load(6, 'tag-' + today());
  if (v && +v !== TTT.VERSION) $('msg').textContent = 'Der Link stammt aus einer anderen Version, der Fall kann abweichen.';
}
addEventListener('hashchange', fromHash);
fromHash();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.TTT_SINGLE) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
