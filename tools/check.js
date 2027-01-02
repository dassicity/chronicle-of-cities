#!/usr/bin/env node
/* Checks one city's data.  usage: node tools/check.js <id> [--links] [--stats]
   Always: files parse, density (>= 4 per decade from 1800), coordinates inside the bbox,
   eras without gaps, text lengths.  --links: every Wikipedia title exists and is not a disambiguation page (slow, online).
   --stats: prints the stats line for cities/index.js. */
const path = require('path');
const id = process.argv[2], links = process.argv.includes('--links'), stats = process.argv.includes('--stats');
if (!id) { console.error('usage: node tools/check.js <id> [--links] [--stats]'); process.exit(2); }
global.window = {};
require(path.join(__dirname, '..', 'cities', 'index.js'));
const reg = window.CITIES.find(c => c.id === id); if (!reg) { console.error('not in cities/index.js:', id); process.exit(2); }
for (const f of reg.files) if (f !== 'geo') require(path.join(__dirname, '..', 'cities', id, f + '.js'));
const C = window.CITY, [W, S, E, N] = C.bbox;
const E_ = [].concat(...Object.keys(window).filter(k => /^EVENTS\d+$/.test(k)).map(k => window[k]));
const yr = e => e.y != null ? e.y : (() => { const [y, m, d] = e.date.split('-').map(Number); return y + ((m ? m - 1 : 0) * 30.5 + (d || 0)) / 366; })();
E_.sort((a, b) => yr(a) - yr(b));
let problems = 0; const bad = m => { problems++; console.log('  ✗', m); };
const inb = p => p && p[0] >= S && p[0] <= N && p[1] >= W && p[1] <= E;
console.log(`${C.name}: ${E_.length} junctions, ${window.ERAS.length} eras, ${window.PLACES.filter(p => !p.x).length} neighbourhoods (+${window.PLACES.filter(p => p.x).length} infill)`);
// every event must be reachable: its year has to lie on the timeline
for (const e of E_) if (yr(e) > C.now + .01 || yr(e) < 0) bad(`outside the timeline: ${e.disp || e.date || e.y} ${e.t}`);
// density
const dec = {}; E_.forEach(e => { const d = Math.floor(yr(e) / 10) * 10; dec[d] = (dec[d] || 0) + 1; });
const nowDec = Math.floor(C.now / 10) * 10;
for (let d = 1800; d <= nowDec; d += 10) if ((dec[d] || 0) < 4) bad(`decade ${d}s has ${dec[d] || 0} junctions (need 4)`);
console.log('  per decade from 1800:', Object.entries(dec).filter(([d]) => d >= 1800).map(([d, n]) => `${d}:${n}`).join(' '));
// events
const words = s => String(s).trim().split(/\s+/).length;
for (const e of E_) {
  const tag = `${e.disp || e.date || e.y} ${e.t}`;
  if (!e.t || !e.d || !e.k) bad(`missing t/d/k: ${tag}`);
  if (e.d && words(e.d) > 55) bad(`text too long (${words(e.d)} words): ${tag}`);
  if (!(e.src && e.src.length) && !e.wiki && !e.find) bad(`no source link: ${tag}`);   // a wiki title counts: the card links the article
  if (!e.wiki && !e.find) bad(`no wiki or find: ${tag}`);
  if (e.at && !inb(e.at)) bad(`site outside the map: ${tag} ${e.at}`);
  if (!e.at && !e.whole) bad(`no site and not whole: ${tag}`);
  for (const f of e.fx || []) {
    if (f.zone && !inb(f.zone)) bad(`zone outside: ${tag}`);
    if (f.mark && !inb(f.mark)) bad(`mark outside: ${tag}`);
    for (const p of f.poly || []) if (!inb(p)) bad(`poly point outside: ${tag}`);
    for (const p of f.path || []) if (!inb(p)) bad(`path point outside: ${tag}`);
    (f.arrow || []).forEach((p, i) => { if (i && i === f.arrow.length - 1 && !inb(p)) bad(`arrow head outside: ${tag}`); });
    if (f.road) try { new RegExp(f.road); } catch (err) { bad(`bad road regex: ${tag}`); }
  }
}
// eras
window.ERAS.forEach((e, i) => { if (i && Math.abs(e.from - window.ERAS[i - 1].to) > 1e-6) bad(`era gap before ${e.name}`); });
// places
for (const p of window.PLACES) { if (!inb(p.c)) bad(`place outside the map: ${p.n || 'infill'} ${p.c}`); if (!p.x && (!p.h || !p.w)) bad(`place without history or article: ${p.n}`); }
if (stats) console.log(`  stats: { events: ${E_.length}, eras: ${window.ERAS.length}, places: ${window.PLACES.filter(p => !p.x).length} }`);
(async () => {
  if (links) {
    const titles = [...new Set(E_.map(e => e.wiki).concat(window.PLACES.map(p => p.w)).filter(Boolean))];
    let noimg = 0;
    for (let i = 0; i < titles.length; i += 40) {
      const batch = titles.slice(i, i + 40);
      const u = 'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageprops|pageimages&titles=' + encodeURIComponent(batch.join('|'));
      let j = null;                                      // Wikipedia limits request rates: wait and retry
      for (let n = 0; n < 6 && !j; n++) {
        try { const r = await fetch(u, { headers: { 'User-Agent': 'atlas-link-check/1.0' } }); if (r.ok) j = await r.json(); } catch (e) {}
        if (!j) await new Promise(r => setTimeout(r, 15000 * (n + 1)));
      }
      if (!j) { bad(`Wikipedia did not answer for titles ${i + 1}-${i + batch.length}: run --links again later`); continue; }
      const norm = {}; for (const n of j.query.normalized || []) norm[n.from] = n.to; for (const r of j.query.redirects || []) norm[r.from] = r.to;
      const pages = Object.values(j.query.pages);
      for (const t of batch) {
        let to = norm[t] || t; to = norm[to] || to;
        const pg = pages.find(p => p.title === to);
        if (!pg || pg.missing !== undefined) bad(`Wikipedia article missing: ${t}`);
        else if (pg.pageprops && pg.pageprops.disambiguation !== undefined) bad(`Wikipedia disambiguation page: ${t}`);
        else if (!pg.thumbnail) noimg++;
      }
      await new Promise(r => setTimeout(r, 1500));
    }
    console.log(`  ${titles.length} Wikipedia titles checked; ${noimg} have no lead image (those cards show no photo)`);
  }
  console.log(problems ? `${problems} problem(s)` : 'all checks passed');
  process.exit(problems ? 1 : 0);
})();
