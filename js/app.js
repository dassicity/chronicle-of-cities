/* Chronicle of Cities — the atlas engine. Plain JS, one canvas, no libraries.
   Nothing here is about one city: everything city-specific comes from window.CITY (cities/<id>/city.js). */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const GEO = window.GEO, ERAS = window.ERAS, PLACES = window.PLACES, CITY = window.CITY;
const KX = CITY.kx, KY = CITY.ky;           // km per degree lon / lat at this latitude
const CENTER = [CITY.center[1], CITY.center[0]];   // historic core, as [lon, lat]
let NOW = CITY.now || 2026.99;
const BBOX = CITY.bbox;                     // [W, S, E, N]

/* ---------- events ---------- */
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function parseDate(e) {
  if (e.y != null) return { y: e.y, disp: e.disp || (e.y < 1000 ? `c. ${Math.floor(e.y)} CE` : String(Math.floor(e.y))) };
  const [Y, M, D] = e.date.split('-').map(Number);
  const y = Y + ((M ? M - 1 : 0) * 30.5 + (D || (M ? 1 : 0))) / 366;
  const disp = e.disp || (D ? `${D} ${MONTHS[M - 1]} ${Y}` : M ? `${MONTHS[M - 1]} ${Y}` : String(Y));
  return { y, disp };
}
const EVENTS = [].concat(...Object.keys(window).filter(k => /^EVENTS\d+$/.test(k)).map(k => window[k]))
  .map(e => Object.assign(e, parseDate(e))).sort((a, b) => a.y - b.y);
// The timeline finds the current event by its date, so no two may share one: events of the same day keep their order in the
// data file and are set about two hours apart. `tie` is an event's place among those of its day (0 = first).
for (let i = 1, y0 = EVENTS[0].y; i < EVENTS.length; i++) {
  const e = EVENTS[i]; EVENTS[0].tie = 0;
  if (e.y - y0 < 1e-6) { e.tie = EVENTS[i - 1].tie + 1; e.y = y0 + e.tie * 2e-4; } else { e.tie = 0; y0 = e.y; }
}
NOW = Math.max(NOW, EVENTS[EVENTS.length - 1].y);   // the timeline always reaches the last event
const ll = p => [p[1], p[0]];               // data files use [lat, lon]; canvas code uses [lon, lat]

/* ---------- era palettes (lighting) ---------- */
const PAL = {
  parchment: { land:'#dcc9a0', land2:'#c9b182', water:'#7d9e98', shore:'#4f6f6a', forest:'#a9b07c', mil:'#c9b182', bld:'#6e4423', bldNew:'#b3541e', road:'#8a6a45', rail:'#2b2118', line:'#7a1f12', label:'#3d2a17', halo:'#ecdeba', vig:'#46280a', vigA:.55 },
  colonial:  { land:'#ece5cf', land2:'#ddd3b6', water:'#9fc3cf', shore:'#5b8794', forest:'#bccb9a', mil:'#e0d3b0', bld:'#a8523c', bldNew:'#e03a1e', road:'#8f8470', rail:'#1f1f1f', line:'#a02c2c', label:'#2f3644', halo:'#f0ead6', vig:'#3c321e', vigA:.42 },
  midcent:   { land:'#e3e8e1', land2:'#d0d8d0', water:'#79aed0', shore:'#3f7ea8', forest:'#a8c79a', mil:'#d6d8c4', bld:'#7f858f', bldNew:'#e0662b', road:'#a59f92', rail:'#30343a', line:'#b23b2e', label:'#22303c', halo:'#ebf0ea', vig:'#14283c', vigA:.36 },
  modern:    { land:'#0f1722', land2:'#0a1018', water:'#16506e', shore:'#2a86b0', forest:'#14301f', mil:'#161f2b', bld:'#b98a3c', bldNew:'#fff3b0', road:'#4d6280', rail:'#8a94a3', line:'#ff6b4a', label:'#e6edf5', halo:'#0a1018', vig:'#000000', vigA:.62 }
};
const PKEYS = [[-1e9, CITY.pal[0][1]], ...CITY.pal, [1e9, CITY.pal[CITY.pal.length - 1][1]]];
const hex = h => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
function mixPal(y) {
  let i = 0; while (PKEYS[i + 1][0] < y) i++;
  const a = PAL[PKEYS[i][1]], b = PAL[PKEYS[i + 1][1]];
  const t = Math.max(0, Math.min(1, (y - PKEYS[i][0]) / (PKEYS[i + 1][0] - PKEYS[i][0])));
  const o = {};
  for (const k in a) {
    if (typeof a[k] === 'number') { o[k] = a[k] + (b[k] - a[k]) * t; continue; }
    if (k === 'label' || k === 'halo') { o[k] = `rgb(${hex(t < .5 ? a[k] : b[k]).join(',')})`; continue; }   // text never goes muddy mid-blend
    const A = hex(a[k]), B = hex(b[k]);
    o[k] = `rgb(${A.map((v, j) => Math.round(v + (B[j] - v) * t)).join(',')})`;
  }
  o.dark = y > (CITY.darkFrom || 1993.5);
  return o;
}
const rgba = (c, a) => c.replace('rgb(', 'rgba(').replace(')', `,${a})`);

/* ---------- dated infrastructure ---------- */
function centroidFlat(l) { let x = 0, y = 0, n = l.length / 2; for (let i = 0; i < l.length; i += 2) { x += l[i]; y += l[i + 1]; } return [x / n, y / n]; }
const distKm = (a, b) => Math.hypot((a[0] - b[0]) * KX, (a[1] - b[1]) * KY);

for (const r of GEO.roads) {
  r.y = null;
  for (const [re, y] of CITY.roadRules || []) if (re.test(r.n)) { r.y = y; break; }
  r.sub = r.l.map(l => {
    if (r.y != null) return r.y;
    const d = distKm(centroidFlat(l), CENTER);             // undated roads: estimated by distance from the core
    for (const [km, y] of CITY.roadRings) if (d < km) return y;
    return CITY.roadRings[CITY.roadRings.length - 1][1];
  });
}
// cut a polyline into runs over which fn(lon, lat) gives the same value
function splitBy(l, fn) {
  const out = []; let cur = null, val;
  for (let i = 0; i < l.length; i += 2) {
    const v = fn(l[i], l[i + 1]);
    if (!cur || v !== val) { if (cur) { cur.l.push(l[i], l[i + 1]); out.push(cur); } cur = { l: [], v }; val = v; }
    cur.l.push(l[i], l[i + 1]);
  }
  if (cur) out.push(cur);
  return out.filter(o => o.l.length >= 4);
}
// railways: each stretch gets the opening year city.js gives for where it runs
for (const r of GEO.rail) {
  const lines = [], sub = [];
  for (const l of r.l) for (const o of splitBy(l, (x, y) => CITY.railYear(x, y, r.n))) { lines.push(o.l); sub.push(o.v); }
  r.l = lines; r.sub = sub;
}
// metro: a rule's `open` is a year, or a function of position for lines opened in stages
const metroSegs = [];
for (const m of GEO.metro) {
  const rule = (CITY.metro || []).find(r => r.re.test(m.n)); if (!rule) continue;
  for (const l of m.l) {
    const add = (line, open) => metroSegs.push({ l: line, n: m.n, line: rule.line, c: rule.c, from: rule.from, open });
    if (typeof rule.open === 'function') splitBy(l, rule.open).forEach(o => add(o.l, o.v)); else add(l, rule.open);
  }
}
// `from` is when work on the line began: later stages show as under construction only for the five years before they opened
for (const s of metroSegs) if (s.open < 9000 && s.open > Math.min(...metroSegs.filter(o => o.line === s.line && o.n === s.n).map(o => o.open))) s.from = Math.max(s.from, s.open - 5);

/* features drawn from written descriptions (schematic) */
function oval(c, rx, ry, rot = 0, n = 40) { // c=[lat,lon], radii in km -> flat lon,lat
  const o = [];
  for (let i = 0; i <= n; i++) {
    const a = i / n * 2 * Math.PI, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
    o.push(c[1] + (x * Math.cos(rot) - y * Math.sin(rot)) / KX, c[0] + (x * Math.sin(rot) + y * Math.cos(rot)) / KY);
  }
  return o;
}
const WALLS = (window.WALLS || []).map(w => Object.assign({}, w, { p: w.oval ? oval(...w.oval) : w.pts.flatMap(ll) }));
// the coastline data stops at the edge of the surveyed box (bbox plus a margin): carry land that reaches the edge on outward,
// so that a mainland does not end in open sea
if (GEO.land) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const r of GEO.land) for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); }
  // water polygons that make up the sea or a tidal river need no outline of their own: the coast is already drawn
  const inLand = (x, y) => GEO.land.some(f => { let c = false; for (let i = 0, j = f.length - 2; i < f.length; j = i, i += 2) if ((f[i + 1] > y) !== (f[j + 1] > y) && x < (f[j] - f[i]) * (y - f[i + 1]) / (f[j + 1] - f[i + 1]) + f[i]) c = !c; return c; });
  for (const w of GEO.water) if (w.a > .02) { let k = 0, t = 0; const st = 2 * Math.max(1, Math.floor(w.p.length / 80)); for (let i = 0; i < w.p.length; i += st) { t++; if (inLand(w.p[i], w.p[i + 1])) k++; } w.sea = k < t * .8; }
  // CITY.edgeFill = km: bays narrower than this on the east edge are closed beyond the box instead of running on as long inlets
  // CITY.farLand = [[lat, lon]...]: a rough outline of land beyond the box that the edge alone cannot show
  GEO.caps = (CITY.farLand || []).map(r => r.flatMap(ll));
  if (CITY.edgeFill) {
    const ys = []; for (const r of GEO.land) for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i] > x1 - 2e-4 && r[j] > x1 - 2e-4) ys.push([Math.min(r[i + 1], r[j + 1]), Math.max(r[i + 1], r[j + 1])]);
    ys.sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < ys.length; i++) { const lo = ys[i - 1][1], hi = ys[i][0]; if (hi > lo && (hi - lo) * KY < CITY.edgeFill) GEO.caps.push([x1 + .0015, lo - .002, x1 + 4, lo - .002, x1 + 4, hi + .002, x1 + .0015, hi + .002]); }
  }
  const far = 4, e = 2e-4, side = v => Math.max(BBOX[0] - v[0], v[0] - BBOX[2], BBOX[1] - v[1], v[1] - BBOX[3]) > .02;
  const out = (x, y) => [x < x0 + e ? x - far : x > x1 - e ? x + far : x, y < y0 + e ? y - far : y > y1 - e ? y + far : y];
  GEO.land = GEO.land.map(r => {
    const n = r.length / 2, o = [];
    for (let i = 0; i < n; i++) {
      const x = r[2 * i], y = r[2 * i + 1], [ax, ay] = out(x, y);
      if ((ax === x && ay === y) || !side([x, y])) { o.push(x, y); continue; }
      const on = j => { const k = (j + n) % n, q = out(r[2 * k], r[2 * k + 1]); return q[0] !== r[2 * k] || q[1] !== r[2 * k + 1]; };
      if (!on(i - 1)) o.push(x, y);
      o.push(ax, ay);
      if (!on(i + 1)) o.push(x, y);
    }
    return o;
  });
}
const LOST = (window.LOST_LAKES || []).map(l => Object.assign({}, l, { p: l.pts ? l.pts.flatMap(ll) : oval(l.c, l.r[0], l.r[1], l.rot || 0, 24) }));
const waterFrom = w => (window.WATER_FROM || []).reduce((y, [re, yr]) => re.test(w.n) ? yr : y, -1e9);
GEO.water.forEach(w => { w.from = waterFrom(w); });
const greenFrom = g => (window.GREEN_FROM || []).reduce((y, [re, yr]) => re.test(g.n) ? yr : y, g.k === 'park' ? 1950 : g.k === 'mil' ? 1942 : g.k === 'air' ? 1940 : -1e9);
GEO.green.forEach(g => { g.from = greenFrom(g); });
(GEO.canals || []).forEach(k => { k.from = (window.CANAL_FROM || []).reduce((y, [re, yr]) => re.test(k.n) ? yr : y, -1e9); });

/* ---------- growth model: building marks ---------- */
let DOTS = null; // {x: Float32Array lon, y: lat, b: birth year} sorted by birth
function buildDots() {
  const bb = CITY.growthBox || BBOX, step = 0.0019;
  const blocks = [];
  const addBlock = flat => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < flat.length; i += 2) { x0 = Math.min(x0, flat[i]); x1 = Math.max(x1, flat[i]); y0 = Math.min(y0, flat[i + 1]); y1 = Math.max(y1, flat[i + 1]); } blocks.push({ flat, x0, y0, x1, y1 }); };
  GEO.water.forEach(w => addBlock(w.p));
  GEO.green.forEach(g => { if ((g.k === 'forest' || g.k === 'park' || g.k === 'air') && g.p.length > 6) addBlock(g.p); });
  const inPoly = (f, x, y) => { let c = false; for (let i = 0, j = f.length - 2; i < f.length; j = i, i += 2) { if ((f[i + 1] > y) !== (f[j + 1] > y) && x < (f[j] - f[i]) * (y - f[i + 1]) / (f[j + 1] - f[i + 1]) + f[i]) c = !c; } return c; };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const RAD = CITY.rad, GC = CITY.growthCenter || CITY.center, maxKm = RAD[RAD.length - 1][0];
  const inside = GEO.city.concat(...(CITY.growthNear ? GEO.corps.map(k => k.r) : []));
  const pulses = [];
  for (const p of PLACES) for (const g of p.g) pulses.push({ x: p.c[1], y: p.c[0], f: g[0], r: g[1], s: g[2] || 35 });
  const out = [];
  for (let y = bb[1]; y < bb[3]; y += step) for (let x = bb[0]; x < bb[2]; x += step * KY / KX) {
    const px = x + (rnd() - .5) * step * .9, py = y + (rnd() - .5) * step * .9, j = rnd();
    let birth = Infinity;
    for (const q of pulses) {
      const dx = (px - q.x) * KX; if (dx > q.r || dx < -q.r) continue;
      const dy = (py - q.y) * KY; const d = Math.hypot(dx, dy); if (d > q.r) continue;
      const u = d / q.r;
      if (j > 1.06 - u * u * .4) continue;                              // thinner toward the edge
      const b = q.f + q.s * Math.pow(u, 1.5) + j * q.s * .25;
      if (b < birth) birth = b;
    }
    // background: the city also thickens roughly radially; sparse marks inside the surveyed boundary
    const dc = Math.hypot((px - GC[1]) * KX, (py - GC[0]) * KY);
    if (dc < maxKm && rnd() < (dc < maxKm / 2 ? .5 : .36) && inside.some(r => inPoly(r, px, py))) {
      let k = 0; while (k < RAD.length - 2 && dc > RAD[k + 1][0]) k++;
      const rb = RAD[k][1] + (RAD[k + 1][1] - RAD[k][1]) * (dc - RAD[k][0]) / (RAD[k + 1][0] - RAD[k][0]) + j * 12;
      if (rb < birth) birth = rb;
    }
    if (birth > NOW) continue;
    let blocked = false;
    if (GEO.land && !GEO.land.some(r => inPoly(r, px, py))) continue;                       // not in the sea
    for (const w of LOST) if (birth < w.to && inPoly(w.p, px, py)) birth = w.to + 2 + j * 30;   // reclaimed ground is built on afterwards
    for (const b of blocks) if (px > b.x0 && px < b.x1 && py > b.y0 && py < b.y1 && inPoly(b.flat, px, py)) { blocked = true; break; }
    if (!blocked) out.push([px, py, birth]);
  }
  out.sort((a, b) => a[2] - b[2]);
  DOTS = { x: new Float32Array(out.map(o => o[0])), y: new Float32Array(out.map(o => o[1])), b: new Float32Array(out.map(o => o[2])), n: out.length };
}

/* ---------- view ---------- */
const cv = $('#map'), ctx = cv.getContext('2d');
const base = document.createElement('canvas'), bx = base.getContext('2d');
let W = 0, H = 0, DPR = 1;
const view = { cx: CENTER[0], cy: CENTER[1], s: 18 };      // s = px per km
let fly = null, dirty = true;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const PX = lon => W / 2 + (lon - view.cx) * KX * view.s;
const PY = lat => H / 2 - (lat - view.cy) * KY * view.s;
const unproject = (x, y) => [view.cx + (x - W / 2) / (KX * view.s), view.cy - (y - H / 2) / (KY * view.s)];
function insets() {
  // measured from the panels actually on screen, so every layout (desktop, tablet, phone) fits the map into the free area
  const c = $('#card').getBoundingClientRect(), tl = $('#timeline').getBoundingClientRect(), tools = $('#tools').getBoundingClientRect();
  const sheet = c.width > innerWidth * .7, closed = $('#card').classList.contains('closed');
  const t = tools.top < innerHeight / 2 ? tools.bottom + 14 : 70, b = innerHeight - (sheet ? c.top : tl.top) + 16;
  if (sheet || closed) return { l: 20, t, r: 20, b };
  // card at the side: put the map beside it or below it, whichever leaves the larger square
  const r = innerWidth - c.left + 16, t2 = c.bottom + 14;
  const beside = Math.min(innerWidth - 20 - r, innerHeight - t - b), below = Math.min(innerWidth - 40, innerHeight - t2 - b);
  return below > beside ? { l: 20, t: t2, r: 20, b } : { l: 20, t, r, b };
}
function fitBounds(x0, y0, x1, y1, animate = true) {
  const m = insets(), w = Math.max(100, W - m.l - m.r), h = Math.max(100, H - m.t - m.b);
  const s = Math.min(w / ((x1 - x0) * KX), h / ((y1 - y0) * KY));
  const cx = (x0 + x1) / 2 + ((m.r - m.l) / 2) / (KX * s), cy = (y0 + y1) / 2 - ((m.b - m.t) / 2) / (KY * s);
  if (animate && !calm.matches) fly = { from: { ...view }, to: { cx, cy, s }, t0: performance.now(), dur: 400 };
  else { Object.assign(view, { cx, cy, s }); dirty = true; }
}
let cityBB = null;
function fitCity(animate) {
  if (!cityBB) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const r of GEO.city) for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); y0 = Math.min(y0, r[i + 1]); y1 = Math.max(y1, r[i + 1]); } cityBB = [x0, y0, x1, y1]; }
  fitBounds(cityBB[0] - .01, cityBB[1] - .01, cityBB[2] + .01, cityBB[3] + .01, animate);
}
function eventPoints(e) {
  const pts = []; if (e.at) pts.push(ll(e.at));
  for (const f of e.fx || []) {
    if (f.arrow) f.arrow.forEach(p => pts.push(ll(p)));
    if (f.path) f.path.forEach(p => pts.push(ll(p)));
    if (f.poly) f.poly.forEach(p => pts.push(ll(p)));
    if (f.mark) pts.push(ll(f.mark));
    if (f.zone) { const [la, lo, r] = f.zone; pts.push([lo - r / KX, la - r / KY], [lo + r / KX, la + r / KY]); }
    if (f.metro) { const re = new RegExp(f.metro); metroSegs.filter(s => re.test(s.n) && (!f.where || f.where(centroidFlat(s.l)))).forEach(s => { for (let i = 0; i < s.l.length; i += 8) pts.push([s.l[i], s.l[i + 1]]); }); }
    if (f.road) { const re = new RegExp(f.road, 'i'); GEO.roads.filter(r => re.test(r.n)).forEach(r => r.l.forEach(l => { for (let i = 0; i < l.length; i += 8) pts.push([l[i], l[i + 1]]); })); }
  }
  return pts;
}
function fitEvent(e) {
  if (e.whole) return fitCity(true);
  const pts = eventPoints(e); if (!pts.length) return fitCity(true);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const minKm = e.span || (e.y < 1800 ? 5 : e.y < 1950 ? 9 : 16);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const w = Math.max((x1 - x0) * KX * 1.5, minKm), h = Math.max((y1 - y0) * KY * 1.5, minKm * .7);
  x0 = Math.max(cx - w / 2 / KX, BBOX[0] - .15); x1 = Math.min(cx + w / 2 / KX, BBOX[2] + .15); y0 = Math.max(cy - h / 2 / KY, BBOX[1] - .15); y1 = Math.min(cy + h / 2 / KY, BBOX[3] + .15);
  fitBounds(x0, y0, x1, y1, true);
}

/* ---------- drawing helpers ---------- */
function trace(c, f, close) { c.moveTo(PX(f[0]), PY(f[1])); for (let i = 2; i < f.length; i += 2) c.lineTo(PX(f[i]), PY(f[i + 1])); if (close) c.closePath(); }
function visible(f) { // cheap reject using first/mid/last
  const n = f.length, m = (n >> 2) << 1;
  const xs = [PX(f[0]), PX(f[m]), PX(f[n - 2])], ys = [PY(f[1]), PY(f[m + 1]), PY(f[n - 1])];
  const pad = 400;
  return !(Math.max(...xs) < -pad || Math.min(...xs) > W + pad || Math.max(...ys) < -pad || Math.min(...ys) > H + pad);
}

/* ---------- state ---------- */
let Y = EVENTS[0].y, cur = 0, showLabels = true, follow = true, playing = null;
let hitList = [];   // [{x,y,r,kind,ref}]
let labelBoxes = [];

function eraAt(y) { return ERAS.find(e => y >= e.from && y < e.to) || ERAS[ERAS.length - 1]; }
function placeName(p, y) { let n = null; for (const [yr, nm] of p.names || []) if (y >= yr) n = nm; return n || p.n; }
const placeFrom = p => Math.min(...p.g.map(g => g[0]), ...(p.names || []).map(n => n[0]));

/* ---------- base render (everything that does not animate) ---------- */
function renderBase() {
  const c = bx, P = mixPal(Y), z = view.s;
  c.setTransform(DPR, 0, 0, DPR, 0, 0);
  // ground
  const g = c.createRadialGradient(PX(CENTER[0]), PY(CENTER[1]), 0, PX(CENTER[0]), PY(CENTER[1]), Math.max(W, H) * .9);
  g.addColorStop(0, P.land); g.addColorStop(1, P.land2);
  if (GEO.land) {                                           // coastal city: sea everywhere, then the land on top
    c.fillStyle = P.water; c.fillRect(0, 0, W, H);
    c.beginPath(); for (const r of GEO.land) trace(c, r, true);
    c.fillStyle = g; c.fill(); c.strokeStyle = rgba(P.shore, .7); c.lineWidth = 1; c.stroke();
    for (const r of GEO.caps) { c.beginPath(); trace(c, r, true); c.fill(); }
  } else { c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // forest, parks, military, airfields
  for (const f of GEO.green) {
    if (f.k === 'runway' || f.from > Y || !visible(f.p)) continue;
    c.beginPath(); trace(c, f.p, true);
    c.fillStyle = f.k === 'mil' || f.k === 'air' ? rgba(P.mil, .8) : rgba(P.forest, f.k === 'park' ? .95 : .6); c.fill();
    if (f.k === 'air') { c.strokeStyle = rgba(P.label, .35); c.lineWidth = 1; c.setLineDash([4, 3]); c.stroke(); c.setLineDash([]); }
  }
  for (const f of GEO.green) if (f.k === 'runway' && Y >= (CITY.runwayYear ? CITY.runwayYear(f.p[0], f.p[1], f.n) : 1941)) { c.beginPath(); trace(c, f.p); c.strokeStyle = rgba(P.label, .55); c.lineWidth = Math.max(1.5, z * .05); c.stroke(); }
  // water
  c.lineWidth = 1;
  for (const w of GEO.water) {
    if (w.from > Y || !visible(w.p)) continue;
    if (w.a < .12 && z < 14) continue;
    c.beginPath(); trace(c, w.p, true); c.fillStyle = P.water; c.fill(); if (!w.sea) { c.strokeStyle = rgba(P.shore, .7); c.stroke(); }
  }
  for (const k of GEO.canals || []) {                       // canals and small rivers, as lines
    if (k.from > Y) continue;
    for (const l of k.l) { if (!visible(l)) continue; c.beginPath(); trace(c, l); c.strokeStyle = P.water; c.lineWidth = Math.max(1.4, Math.min(z / 14, 4)); c.stroke(); }
  }
  for (const w of LOST) {
    if (Y < (w.from || -1e9) || Y >= w.to) continue;
    c.beginPath(); trace(c, w.p, true); c.fillStyle = P.water; c.fill(); if (!GEO.land && !w.pts) { c.strokeStyle = rgba(P.shore, .7); c.stroke(); }   // polygons merge with the sea or river beside them
  }
  // buildings (growth model)
  if (DOTS) {
    let lo = 0, hi = DOTS.n; while (lo < hi) { const m = (lo + hi) >> 1; if (DOTS.b[m] <= Y) lo = m + 1; else hi = m; }
    const n = lo, sz = Math.max(1.3, Math.min(z * .1, 9)), fresh = Y < 1900 ? 25 : 9;
    const [lx0, ly1] = unproject(-10, -10), [lx1, ly0] = unproject(W + 10, H + 10);
    for (let pass = 0; pass < 2; pass++) {
      c.beginPath();
      for (let i = 0; i < n; i++) {
        const x = DOTS.x[i], y = DOTS.y[i]; if (x < lx0 || x > lx1 || y < ly0 || y > ly1) continue;
        const isNew = Y - DOTS.b[i] < fresh; if (isNew !== (pass === 1)) continue;
        c.rect(PX(x) - sz / 2, PY(y) - sz / 2, sz, sz);
      }
      c.fillStyle = pass ? P.bldNew : rgba(P.bld, P.dark ? .8 : .85);
      if (P.dark && pass) { c.shadowColor = '#ffd772'; c.shadowBlur = 5; }
      c.fill(); c.shadowBlur = 0;
    }
  }
  // roads
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const pass of ['p', 't', 'm']) for (const r of GEO.roads) {
    if (r.k !== pass) continue;
    for (let i = 0; i < r.l.length; i++) {
      if (r.sub[i] > Y || !visible(r.l[i])) continue;
      c.beginPath(); trace(c, r.l[i]);
      const old = Y < (CITY.dashedRoadsBefore || 1860);
      c.setLineDash(old ? [3, 4] : []);
      c.strokeStyle = r.k === 'm' && P.dark ? '#f0a03c' : rgba(P.road, r.k === 'p' ? .75 : 1);
      c.lineWidth = (r.k === 'p' ? .9 : r.k === 't' ? 1.5 : 2) * Math.max(1, Math.min(z / 22, 3)) * (old ? .8 : 1);
      c.stroke();
    }
  }
  c.setLineDash([]);
  // railways
  for (const r of GEO.rail) for (let i = 0; i < r.l.length; i++) {
    if (r.sub[i] > Y || !visible(r.l[i])) continue;
    c.beginPath(); trace(c, r.l[i]); c.strokeStyle = P.rail; c.lineWidth = Math.max(1.6, Math.min(z / 16, 3.5)); c.stroke();
    c.strokeStyle = P.dark ? P.land : P.halo; c.lineWidth *= .45; c.setLineDash([5, 5]); c.stroke(); c.setLineDash([]);
  }
  // metro
  for (const s of metroSegs) {
    if (Y < s.from || !visible(s.l)) continue;
    const open = Y >= s.open;
    c.beginPath(); trace(c, s.l); c.strokeStyle = open ? s.c : rgba('rgb(' + hex(s.c).join(',') + ')', .8);
    c.lineWidth = Math.max(2, Math.min(z / 9, 5)) * (open ? 1 : .6); c.setLineDash(open ? [] : [3, 4]);
    if (open && P.dark) { c.shadowColor = s.c; c.shadowBlur = 8; }
    c.stroke(); c.shadowBlur = 0; c.setLineDash([]);
  }
  // walls, cantonment, pre-2007 extents (schematic)
  for (const w of WALLS) {
    if (Y < w.from || Y >= w.to || !visible(w.p)) continue;
    c.beginPath(); trace(c, w.p, !w.open);
    if (w.fill) { c.fillStyle = rgba(P.line, .08); c.fill(); }
    c.strokeStyle = rgba(P.line, w.soft ? .55 : .95); c.lineWidth = w.soft ? 1.5 : Math.max(2, Math.min(z / 8, 6)); c.setLineDash(w.soft ? [7, 5] : []); c.stroke(); c.setLineDash([]);
    if (w.label && z > (w.minZ || 0)) labelAt(c, P, w.label, w.p[0], w.p[1], 11, true, 'left');
  }
  // municipal boundary (surveyed)
  const BD = CITY.boundaries || {};
  if (BD.city && Y >= BD.city.from) {
    c.beginPath(); for (const r of GEO.city) trace(c, r, true);
    c.strokeStyle = rgba(P.line, .9); c.lineWidth = 2; c.setLineDash([10, 4, 2, 4]); c.stroke(); c.setLineDash([]);
  }
  if (BD.near && Y >= BD.near.from) for (const k of GEO.corps) { c.beginPath(); for (const r of k.r) trace(c, r, true); c.strokeStyle = rgba(P.line, .55); c.lineWidth = 1.2; c.stroke(); }

  // landmarks left by past junctions
  hitList = []; labelBoxes = [];
  for (let i = 0; i < EVENTS.length; i++) {
    const e = EVENTS[i]; if (e.y > Y) break; if (!e.lm || !e.at || i === cur) continue; if (e.until && Y >= e.until) continue;
    const x = PX(e.at[1]), y = PY(e.at[0]); if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    drawIcon(c, e.k, x, y, z > 40 ? 9 : 6.5, P, false);
    hitList.push({ x, y, r: 10, kind: 'event', ref: i });
    if (z > 55) labelAt(c, P, e.lm, e.at[1], e.at[0], 10.5, false, 'right', 9);
  }
  // place names
  if (showLabels) {
    const order = PLACES.filter(p => !p.x && placeFrom(p) <= Y).sort((a, b) => (a.p || 2) - (b.p || 2));
    for (const p of order) {
      const pr = p.p || 2;
      if ((pr === 3 && z < 30) || (pr === 2 && z < 15)) continue;
      const x = PX(p.c[1]), y = PY(p.c[0]); if (x < -50 || x > W + 50 || y < -20 || y > H + 20) continue;
      const fs = pr === 1 ? 13 : 11.5;
      if (labelAt(c, P, placeName(p, Y), p.c[1], p.c[0], fs, pr === 1, 'center')) hitList.push({ x, y, r: 16 + placeName(p, Y).length * 2.6, ry: 11, kind: 'place', ref: p });
    }
    if (BD.near && BD.near.label && Y >= BD.near.from && z < 30) for (const k of GEO.corps) { const r = k.r[0], cc = centroidFlat(r); labelAt(c, P, k.n.toUpperCase() + (BD.near.suffix || ''), cc[0], cc[1], 10, false, 'center', 0, .6); }
  }
}
function labelAt(c, P, text, lon, lat, fs, bold, align, dx = 0, alpha = 1) {
  const x = PX(lon) + dx, y = PY(lat);
  c.font = `${bold ? '600 ' : ''}${fs}px "Palatino Linotype", Palatino, Georgia, serif`;
  const w = c.measureText(text).width, bxx = align === 'center' ? x - w / 2 : x, box = [bxx - 2, y - fs / 2 - 2, bxx + w + 2, y + fs / 2 + 2];
  for (const b of labelBoxes) if (box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) return false;
  labelBoxes.push(box);
  c.textAlign = align === 'center' ? 'center' : 'left'; c.textBaseline = 'middle';
  c.lineWidth = 3.5; c.strokeStyle = rgba(P.halo, .9 * alpha); c.lineJoin = 'round'; c.strokeText(text, x, y);
  c.fillStyle = rgba(P.label, alpha); c.fillText(text, x, y);
  return true;
}

/* icons: small drawn glyphs on a shield */
const KIND_COL = { battle:'#c8321e', fort:'#8a5a2b', temple:'#c8791e', crown:'#b8902c', civic:'#3f6fa8', edu:'#3f8f8a', rail:'#3a3f48', road:'#6a6f78', water:'#2a7fb0', park:'#4e8a3c', industry:'#7a5a8c', tech:'#1f9fb8', air:'#4a78c8', disaster:'#d8452b', metro:'#9a3fc0', people:'#b06a8a', sport:'#3c9a5a' };
function drawIcon(c, k, x, y, r, P, active) {
  const col = KIND_COL[k] || '#888';
  c.save(); c.translate(x, y);
  if (active) { c.shadowColor = col; c.shadowBlur = 16; }
  c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = col; c.fill(); c.shadowBlur = 0;
  c.lineWidth = active ? 2 : 1.2; c.strokeStyle = active ? '#fff' : (P.dark ? '#0a1018' : '#fff8e0'); c.stroke();
  c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = Math.max(1, r * .17); c.lineCap = 'round'; c.lineJoin = 'round';
  const u = r * .55; c.beginPath();
  switch (k) {
    case 'battle': c.moveTo(-u, -u); c.lineTo(u, u); c.moveTo(u, -u); c.lineTo(-u, u); c.stroke(); break;
    case 'fort': c.rect(-u, -u * .3, 2 * u, u * 1.2); c.rect(-u, -u, u * .5, u * .7); c.rect(-u * .25, -u, u * .5, u * .7); c.rect(u * .5, -u, u * .5, u * .7); c.fill(); break;
    case 'temple': c.moveTo(0, -u * 1.1); c.lineTo(u, u * .2); c.lineTo(-u, u * .2); c.closePath(); c.rect(-u * .8, u * .35, u * 1.6, u * .5); c.fill(); break;
    case 'crown': c.moveTo(-u, u * .7); c.lineTo(-u, -u * .5); c.lineTo(-u * .4, u * .1); c.lineTo(0, -u * .9); c.lineTo(u * .4, u * .1); c.lineTo(u, -u * .5); c.lineTo(u, u * .7); c.closePath(); c.fill(); break;
    case 'civic': case 'edu': c.moveTo(-u, -u * .3); c.lineTo(0, -u); c.lineTo(u, -u * .3); c.closePath(); c.fill(); c.beginPath(); for (const q of [-.65, 0, .65]) { c.moveTo(u * q, -u * .1); c.lineTo(u * q, u * .7); } c.moveTo(-u, u * .9); c.lineTo(u, u * .9); c.stroke(); break;
    case 'rail': case 'metro': c.moveTo(-u * .6, -u); c.lineTo(-u * .6, u); c.moveTo(u * .6, -u); c.lineTo(u * .6, u); for (const q of [-.6, 0, .6]) { c.moveTo(-u, u * q); c.lineTo(u, u * q); } c.stroke(); break;
    case 'road': c.moveTo(-u * .7, u); c.lineTo(-u * .25, -u); c.moveTo(u * .7, u); c.lineTo(u * .25, -u); c.stroke(); break;
    case 'water': c.moveTo(0, -u * 1.1); c.bezierCurveTo(u * 1.3, u * .3, u * .6, u * 1.1, 0, u * 1.1); c.bezierCurveTo(-u * .6, u * 1.1, -u * 1.3, u * .3, 0, -u * 1.1); c.fill(); break;
    case 'park': c.arc(0, -u * .3, u * .8, 0, 7); c.fill(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, u * 1.1); c.stroke(); break;
    case 'industry': c.moveTo(-u, u); c.lineTo(-u, -u * .2); c.lineTo(-u * .3, u * .3); c.lineTo(-u * .3, -u * .2); c.lineTo(u * .4, u * .3); c.lineTo(u * .4, -u); c.lineTo(u, -u); c.lineTo(u, u); c.closePath(); c.fill(); break;
    case 'tech': c.rect(-u * .6, -u * .6, u * 1.2, u * 1.2); c.fill(); c.beginPath(); for (const q of [-.3, .3]) { c.moveTo(u * q, -u * 1.1); c.lineTo(u * q, u * 1.1); c.moveTo(-u * 1.1, u * q); c.lineTo(u * 1.1, u * q); } c.stroke(); break;
    case 'air': c.moveTo(0, -u * 1.1); c.lineTo(u * .3, -u * .1); c.lineTo(u * 1.1, u * .4); c.lineTo(u * .3, u * .4); c.lineTo(u * .4, u); c.lineTo(-u * .4, u); c.lineTo(-u * .3, u * .4); c.lineTo(-u * 1.1, u * .4); c.lineTo(-u * .3, -u * .1); c.closePath(); c.fill(); break;
    case 'disaster': c.moveTo(0, -u * 1.1); c.lineTo(u * 1.05, u * .85); c.lineTo(-u * 1.05, u * .85); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(0, -u * .35); c.lineTo(0, u * .25); c.stroke(); break;
    case 'sport': c.arc(0, 0, u * .9, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-u * .9, 0); c.lineTo(u * .9, 0); c.stroke(); break;
    default: c.arc(0, 0, u * .5, 0, 7); c.fill();
  }
  c.restore();
}

/* ---------- animated overlay for the current junction ---------- */
const FXCOL = { red:'#e23a1e', gold:'#e0a72a', blue:'#3d8bff', green:'#2faa55', white:'#ffffff', purple:'#b04fd0', pink:'#ff5fb0', yellow:'#f5d000', orange:'#ff8a2a' };
function smooth(pts) { // Catmull-Rom through screen points
  if (pts.length < 3) return pts;
  const o = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let t = 0; t < 1; t += .1) { const t2 = t * t, t3 = t2 * t; o.push([.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3), .5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); }
  }
  o.push(pts[pts.length - 1]); return o;
}
function fxLabel(c, P, text, x, y, col) {
  c.font = '600 11.5px -apple-system, "Segoe UI", sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
  const w = c.measureText(text).width;
  c.fillStyle = 'rgba(20,14,8,.88)'; c.fillRect(x + 8, y - 9, w + 10, 18); c.fillStyle = col; c.fillRect(x + 8, y - 9, 3, 18);
  c.fillStyle = '#fff'; c.fillText(text, x + 15, y);
}
function renderFx(t) {
  const e = EVENTS[cur]; if (!e || e.y > Y + 1e-6) return;
  const c = ctx, P = mixPal(Y), ph = t / 1000;
  for (const f of e.fx || []) {
    const col = FXCOL[f.c] || f.c || (e.war ? FXCOL.red : FXCOL.gold);
    if (f.zone) {
      const [la, lo, r] = f.zone, x = PX(lo), y = PY(la), R = r * view.s;
      const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, col + '55'); g.addColorStop(1, col + '08');
      c.beginPath(); c.arc(x, y, R, 0, 7); c.fillStyle = g; c.fill();
      c.setLineDash([6, 5]); c.lineDashOffset = -ph * 10; c.strokeStyle = col; c.lineWidth = 1.6; c.stroke(); c.setLineDash([]);
      const pr = (ph * .5) % 1; c.beginPath(); c.arc(x, y, R * pr, 0, 7); c.strokeStyle = col + Math.round((1 - pr) * 160).toString(16).padStart(2, '0'); c.stroke();
      if (f.label) fxLabel(c, P, f.label, x + R * .7, y - R * .7, col);
    }
    if (f.poly) {
      c.beginPath(); trace(c, f.poly.flatMap(ll), true); c.fillStyle = col + '33'; c.fill();
      c.setLineDash([6, 5]); c.lineDashOffset = -ph * 10; c.strokeStyle = col; c.lineWidth = 1.8; c.stroke(); c.setLineDash([]);
      if (f.label) fxLabel(c, P, f.label, PX(f.poly[0][1]), PY(f.poly[0][0]), col);
    }
    if (f.arrow || f.path) {
      const raw = (f.arrow || f.path).map(p => [PX(p[1]), PY(p[0])]), pts = f.straight ? raw : smooth(raw);
      c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts) c.lineTo(p[0], p[1]);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = f.arrow ? 7 : 5; c.stroke();
      c.strokeStyle = col; c.lineWidth = f.arrow ? 4 : 3; c.setLineDash(f.arrow ? [12, 8] : (f.dash ? [5, 6] : [])); c.lineDashOffset = -ph * 26; c.stroke(); c.setLineDash([]);
      if (f.arrow) {
        const a = pts[pts.length - 1], b = pts[Math.max(0, pts.length - 4)], ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
        c.save(); c.translate(a[0], a[1]); c.rotate(ang); c.beginPath(); c.moveTo(9, 0); c.lineTo(-9, -9); c.lineTo(-5, 0); c.lineTo(-9, 9); c.closePath(); c.fillStyle = col; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 1; c.fill(); c.stroke(); c.restore();
      }
      if (f.label) { const m = pts[Math.floor(pts.length * (f.at || .35))]; fxLabel(c, P, f.label, m[0], m[1] - 14, col); }
    }
    if (f.metro || f.road || f.rail) {
      const pulse = .55 + .45 * Math.sin(ph * 3);
      c.lineCap = 'round'; c.lineJoin = 'round';
      const lines = [];
      if (f.metro) { const re = new RegExp(f.metro); metroSegs.forEach(s => { if (re.test(s.n) && (!f.where || f.where(centroidFlat(s.l)))) lines.push([s.l, s.c]); }); }
      if (f.road) { const re = new RegExp(f.road, 'i'); GEO.roads.forEach(r => { if (re.test(r.n)) r.l.forEach(l => { if (!f.where || f.where(centroidFlat(l))) lines.push([l, col]); }); }); }
      if (f.rail) GEO.rail.forEach(r => r.l.forEach((l, i) => { if (r.sub[i] === f.rail || (f.railName && new RegExp(f.railName).test(r.n))) lines.push([l, col]); }));
      for (const [l, lc] of lines) { if (!visible(l)) continue; c.beginPath(); trace(c, l); c.strokeStyle = lc; c.globalAlpha = .35 * pulse; c.lineWidth = 12; c.stroke(); c.globalAlpha = 1; c.lineWidth = 3.5; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 1; c.globalAlpha = pulse; c.stroke(); c.globalAlpha = 1; }
    }
    if (f.mark) { const x = PX(f.mark[1]), y = PY(f.mark[0]); c.beginPath(); c.arc(x, y, 5, 0, 7); c.fillStyle = col; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); if (f.label) fxLabel(c, P, f.label, x, y, col); }
  }
  if (e.at) {
    const x = PX(e.at[1]), y = PY(e.at[0]), pr = (ph * .7) % 1, col = KIND_COL[e.k] || '#fff';
    c.beginPath(); c.arc(x, y, 12 + pr * 26, 0, 7); c.strokeStyle = col; c.globalAlpha = 1 - pr; c.lineWidth = 2; c.stroke(); c.globalAlpha = 1;
    drawIcon(c, e.k, x, y, 12, P, true);
  }
}
function renderLight(t) {
  const c = ctx, P = mixPal(Y), e = EVENTS[cur];
  const g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .75);
  g.addColorStop(0, rgba(P.vig, 0)); g.addColorStop(1, rgba(P.vig, P.vigA));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (e && e.war && e.y <= Y + 1e-6) { // firelight
    const f = .16 + .05 * Math.sin(t / 170) + .03 * Math.sin(t / 53);
    const w = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .7);
    w.addColorStop(0, 'rgba(200,40,10,0)'); w.addColorStop(1, `rgba(170,30,5,${f + .22})`);
    c.fillStyle = w; c.fillRect(0, 0, W, H);
  }
  const era = eraAt(Y); c.fillStyle = era.color; c.globalAlpha = .07; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
}
function frame(t) {
  if (fly) {
    const k = Math.min(1, (t - fly.t0) / fly.dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    view.cx = fly.from.cx + (fly.to.cx - fly.from.cx) * e; view.cy = fly.from.cy + (fly.to.cy - fly.from.cy) * e;
    view.s = Math.exp(Math.log(fly.from.s) + (Math.log(fly.to.s) - Math.log(fly.from.s)) * e);
    dirty = true; if (k >= 1) fly = null;
  }
  if (dirty) { renderBase(); dirty = false; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(base, 0, 0);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  renderFx(t); renderLight(t);
  requestAnimationFrame(frame);
}
function resize() {
  DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  for (const k of [cv, base]) { k.width = W * DPR; k.height = H * DPR; }
  dirty = true;
}

/* ---------- timeline ---------- */
const TB = [[EVENTS[0].y - 12, 0], ...CITY.tb, [Math.floor(NOW) + 1, 1]];
function y2t(y) { for (let i = 0; i < TB.length - 1; i++) if (y <= TB[i + 1][0]) return TB[i][1] + (TB[i + 1][1] - TB[i][1]) * (y - TB[i][0]) / (TB[i + 1][0] - TB[i][0]); return 1; }
function t2y(t) { t = Math.max(0, Math.min(1, t)); for (let i = 0; i < TB.length - 1; i++) if (t <= TB[i + 1][1]) return TB[i][0] + (TB[i + 1][0] - TB[i][0]) * (t - TB[i][1]) / (TB[i + 1][1] - TB[i][1]); return TB[TB.length - 1][0]; }
const pct = y => (y2t(y) * 100).toFixed(3) + '%';
const eraClass = e => 'era-' + (ERAS.indexOf(e) % 6 + 1);
const eraLabel = e => e.short || e.name;
const compact = matchMedia('(max-width: 767px), (max-height: 499px)');
let tlZoom = 1;
// narrow screens: never squeeze the events tighter than a ~1100px strip; the strip scrolls sideways instead
const panelW = () => $('#timeline').clientWidth || 1100;
const minZoom = () => Math.max(1, 1100 / panelW());
function sizeTimeline() { $('#timeline').classList.toggle('stretched', tlZoom > 1.001); $('#tlInner').style.width = tlZoom > 1.001 ? Math.round(tlZoom * panelW()) + 'px' : ''; }
function fitTimeline() { if (tlZoom < minZoom() || tlZoom === fitTimeline.last) { tlZoom = minZoom(); } fitTimeline.last = minZoom(); sizeTimeline(); }
let bands = [], years = [];
function buildTimeline() {
  const from = e => Math.max(e.from, TB[0][0]), to = e => Math.min(e.to, TB[TB.length - 1][0]);
  $('#tlEras').innerHTML = ERAS.map(e => `<div class="${eraClass(e)}" style="left:${pct(from(e))};width:calc(${pct(to(e))} - ${pct(from(e))})"><span class="off">${esc(eraLabel(e))}</span></div>`).join('');
  bands = [...document.querySelectorAll('#tlEras span')].map((el, i) => ({ el, a: y2t(from(ERAS[i])), b: y2t(to(ERAS[i])) }));
  $('#tlTicks').innerHTML = EVENTS.map(e => `<b${e.war ? ' class="war"' : e.major ? ' class="major"' : ''} style="left:${pct(e.y)}"></b>`).join('');
  const yrs = CITY.yearLabels.filter(y => y > TB[0][0]);
  $('#tlYears').innerHTML = yrs.map(y => `<span class="off" style="left:${pct(y)}">${y}</span>`).join('');
  years = [...document.querySelectorAll('#tlYears span')].map((el, i) => ({ el, y: yrs[i], t: y2t(yrs[i]), rank: [100, 50, 20, 10].findIndex(n => yrs[i] % n === 0) }));
  for (const l of years) if (l.rank < 0) l.rank = 9;
  const k = $('#tlTrack'); k.setAttribute('aria-valuemin', Math.floor(TB[0][0])); k.setAttribute('aria-valuemax', Math.floor(NOW));
  measureTimeline();
}
function measureTimeline() { for (const l of bands.concat(years)) l.w = l.el.offsetWidth; }     // again once the fonts are in
/* Places what depends on the strip's width and scroll: an era's name shows only where all of it fits in the visible part of its
   band, year labels keep 44px from each other and clear of the marker's flag, and the flag stays inside the panel. */
function layoutTimeline() {
  const tr = $('#tlTrack'), sc = $('#tlScroll'), flag = $('#tlHandleYear');
  const w = tr.offsetWidth, pad = parseFloat(getComputedStyle($('#tlInner')).paddingLeft), lo = sc.scrollLeft - pad, hi = lo + sc.clientWidth, fw = flag.offsetWidth;
  const x = y2t(Y) * w, shift = Math.max(3 - pad - (x - fw / 2), 0) + Math.min(w + pad - 3 - (x + fw / 2), 0), fx = x + shift;
  $('#tlHandle').style.transform = `translateX(${x}px)`; flag.style.transform = `translateX(calc(-50% + ${shift}px))`;
  for (const b of bands) {
    const x0 = Math.max(b.a * w, lo), x1 = Math.min(b.b * w, hi), fits = x1 - x0 >= b.w + 17;
    if (fits !== b.on) { b.on = fits; b.el.classList.toggle('off', !fits); }
    if (fits) { const k = Math.round(x0 - b.a * w + 8); if (k !== b.k) { b.k = k; b.el.style.transform = `translateX(${k}px)`; } }
  }
  if (layoutTimeline.w !== w) {                       // rounder years claim their place first
    layoutTimeline.w = w; const kept = [];
    for (const l of [...years].sort((a, b) => a.rank - b.rank || a.y - b.y)) { l.keep = kept.every(t => Math.abs(t - l.t) * w >= 44); if (l.keep) kept.push(l.t); }
  }
  for (const l of years) {
    const c = l.t * w, on = l.keep && Math.abs(c - fx) > (fw + l.w) / 2 + 2 && c - l.w / 2 > lo + 2 && c + l.w / 2 < hi - 2;
    if (on !== l.on) { l.on = on; l.el.classList.toggle('off', !on); }
  }
  $('#tlLeft').classList.toggle('on', sc.scrollLeft > 8); $('#tlRight').classList.toggle('on', sc.scrollWidth - sc.scrollLeft - sc.clientWidth > 8);
}
function trackRect() { return $('#tlTrack').getBoundingClientRect(); }
function yearFromClientX(x) { const r = trackRect(); return t2y((x - r.left) / r.width); }
function fmtYear(y) { return y < 1000 ? Math.floor(y) + ' CE' : String(Math.floor(y)); }

function setYear(y, opts = {}) {
  Y = Math.max(TB[0][0], Math.min(NOW, y));
  let i = -1; for (let k = 0; k < EVENTS.length; k++) { if (EVENTS[k].y <= Y + 1e-6) i = k; else break; }
  const changed = i !== cur; cur = i;
  dirty = true;
  // chrome
  const era = eraAt(Y), flag = fmtYear(Y);
  if (flag !== setYear.flag) { setYear.flag = flag; $('#year').innerHTML = Y < 1000 ? `${Math.floor(Y)}<small>CE</small>` : Math.floor(Y); $('#tlHandleYear').textContent = flag; }
  if (era !== setYear.era || opts.force) {
    setYear.era = era; $('#era').className = eraClass(era); $('#eraRuler').textContent = era.ruler || '';
    const n = $('#eraName'); n.textContent = era.name; if (compact.matches && n.scrollWidth > n.clientWidth) n.textContent = eraLabel(era);
  }
  const track = $('#tlTrack'); track.setAttribute('aria-valuenow', Math.floor(Y)); track.setAttribute('aria-valuetext', `${flag}, ${/^\d/.test(eraLabel(era)) ? era.name : eraLabel(era)}`);
  if (changed || opts.force) { showCard(); if (follow && !opts.noFly && cur >= 0) fitEvent(EVENTS[cur]); }
  $('#tlCount').innerHTML = cur >= 0 ? `<b>${cur + 1}</b> of ${EVENTS.length}` : '';
  $('#btnPrev').disabled = cur < 0 || (cur === 0 && Y - EVENTS[0].y < 1e-3); $('#btnNext').disabled = cur >= EVENTS.length - 1;
  if (!opts.noHash) { clearTimeout(setYear.h); setYear.h = setTimeout(() => history.replaceState(null, '', '#y=' + (cur >= 0 && Math.abs(EVENTS[cur].y - Y) < 1e-6 ? +Y.toFixed(6) : Y.toFixed(2))), 300); }
  if (opts.reveal && tlZoom > 1.001) {                // a phone keeps the year in the middle; a wide strip moves only when the marker nears its edge
    const sc = $('#tlScroll'), t = $('#tlTrack'), hx = y2t(Y) * t.offsetWidth + t.offsetLeft - $('#tlInner').offsetLeft;
    if (compact.matches || hx < sc.scrollLeft + 40 || hx > sc.scrollLeft + sc.clientWidth - 40) sc.scrollLeft = hx - sc.clientWidth / 2;
  }
  layoutTimeline();
}
function go(i, opts) { i = Math.max(0, Math.min(EVENTS.length - 1, i)); cur = -2; setYear(EVENTS[i].y, Object.assign({ reveal: true }, opts)); }

/* ---------- card ---------- */
const photoCache = new Map();
async function loadPhoto(title) {
  if (photoCache.has(title)) return photoCache.get(title);
  const p = fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title)).then(r => r.ok ? r.json() : null).then(j => j && j.thumbnail ? { src: j.thumbnail.source, page: j.content_urls.desktop.page, title: j.title } : null).catch(() => null);
  photoCache.set(title, p); return p;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const srcList = src => (src || []).map(([l, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l.replace(/ — Wikipedia$/, ' on Wikipedia'))}</a></li>`).join('');
// analytics (js/analytics.js): an event counts as read once its card has stayed up for three seconds
const cityId = window.CITY_ID;
const tr = (name, params) => { if (window.track) window.track(name, Object.assign({ city: cityId }, params)); };
function showCard() {
  const e = EVENTS[cur]; if (!e) return;
  clearTimeout(showCard.t); showCard.t = setTimeout(() => tr('event_view', { event_title: e.t, event_year: Math.floor(e.y), decade: Math.floor(e.y / 10) * 10, era: eraAt(e.y).name }), 3000);
  let grp = '';
  if (e.g) { const all = EVENTS.filter(x => x.g === e.g); grp = `${e.g}. ${all.indexOf(e) + 1} of ${all.length}`; }
  $('#cardGroup').textContent = grp;
  $('#cardDate').textContent = e.disp;
  $('#cardTitle').textContent = e.t;
  $('#cardText').textContent = e.d;
  const wurl = e.wiki && 'https://en.wikipedia.org/wiki/' + encodeURIComponent(e.wiki.replace(/ /g, '_'));
  $('#cardSrc').innerHTML = srcList((e.src || []).concat(e.find ? [['Search Wikipedia: ' + e.find, 'https://en.wikipedia.org/w/index.php?search=' + encodeURIComponent(e.find)]] : []).concat(e.wiki && !(e.src || []).some(s => decodeURIComponent(s[1]).replace(/_/g, ' ').endsWith('/' + e.wiki)) ? [[e.wiki + ' — Wikipedia', wurl]] : []));
  $('#cardKey').innerHTML = (e.fx || []).filter(f => f.label || f.key).map(f => {
    const col = FXCOL[f.c] || f.c || (f.metro ? (metroSegs.find(s => new RegExp(f.metro).test(s.n)) || {}).c : null) || (e.war ? FXCOL.red : FXCOL.gold);
    return `<li><i class="${f.zone || f.poly ? 'zone' : f.mark ? 'dot' : ''}" style="--c:${col}"></i>${esc(f.key || f.label)}</li>`;
  }).join('');
  const img = $('#cardPhoto'), fig = $('#cardFig'); fig.hidden = true;
  if (e.wiki && !e.nophoto) { const want = e; loadPhoto(e.wiki).then(p => { if (!p || EVENTS[cur] !== want) return; img.onload = () => { fig.hidden = false; updateMore(); }; img.src = p.src; img.alt = p.title; $('#cardPhotoLink').href = p.page; $('#cardPhotoCredit').textContent = `, “${p.title}” — click for source and licence`; }); }
  $('#cardBody').scrollTop = 0; requestAnimationFrame(updateMore);
}
// show the "more" cue only while the card still has text below the fold
function updateMore() { const b = $('#cardBody'); $('#cardMore').classList.toggle('on', b.scrollHeight - b.scrollTop - b.clientHeight > 14); }

/* ---------- tooltip ---------- */
const tip = $('#tip'); let pinned = false;
function placeTip(p) {
  const nm = placeName(p, Y), names = (p.names || []).filter(n => n[0] <= NOW);
  const first = Math.min(...p.g.map(g => g[0]));
  return `<h3>${esc(nm)}</h3>` + (nm !== p.n ? `<div class="then">today: ${esc(p.n)}</div>` : '') +
    (names.length > 1 || (names[0] && names[0][1] !== p.n) ? `<ul class="names">${names.map(([y, n]) => `<li>${y < 1000 ? 'c. ' + y : 'from ' + y}: <b>${esc(n)}</b></li>`).join('')}${names[names.length - 1][1] !== p.n ? `<li>today: <b>${esc(p.n)}</b></li>` : ''}</ul>` : '') +
    `<p>${esc(p.h)}</p>` + (p.today ? `<p><b>Today:</b> ${esc(p.today)}</p>` : '') +
    `<div class="then">${first < 1700 ? 'Recorded by' : 'Laid out / settled from'} ${first < 1000 ? 'c. ' + first + ' CE' : first}</div>` +
    `<ul class="src">${srcList((p.src || []).concat(p.w ? [['Wikipedia: ' + p.w, 'https://en.wikipedia.org/wiki/' + encodeURIComponent(p.w.replace(/ /g, '_'))]] : []))}</ul>` + (pinned ? '' : `<div class="hint">click to pin and open links</div>`);
}
function eventTip(i) { const e = EVENTS[i]; return `<h3>${esc(e.lm || e.t)}</h3><div class="then">${esc(e.disp)} — ${esc(e.t)}</div><div class="hint">click to go to this event</div>`; }
function hitAt(x, y, pad = 0) { for (let i = hitList.length - 1; i >= 0; i--) { const h = hitList[i]; if (Math.abs(x - h.x) < h.r + pad && Math.abs(y - h.y) < (h.ry || h.r) + pad) return h; } return null; }
const tlTop = () => $('#timeline').getBoundingClientRect().top;
function showTip(h, x, y) {
  tip.innerHTML = h.kind === 'place' ? placeTip(h.ref) : eventTip(h.ref);
  tip.style.display = 'block';
  const r = tip.getBoundingClientRect();
  tip.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, x + 16)) + 'px'; tip.style.top = Math.max(8, Math.min(tlTop() - r.height - 8, y + 14)) + 'px';
}
function hideTip() { if (!pinned) tip.style.display = 'none'; }

/* ---------- input ---------- */
function wire() {
  let drag = null, moved = false, pinch = null;
  const pts = new Map();                              // active pointers, for pinch-zoom on touch screens
  const startDrag = (x, y) => { drag = { x, y, cx: view.cx, cy: view.cy }; };
  cv.addEventListener('pointerdown', e => {
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); fly = null;
    if (pts.size === 1) { startDrag(e.clientX, e.clientY); moved = false; }
    else if (pts.size === 2) {
      const [a, b] = [...pts.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: view.s, at: unproject(mx, my) }; drag = null; moved = true; hideTip();
    }
  });
  cv.addEventListener('pointermove', e => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size >= 2) {
      const [a, b] = [...pts.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      view.s = Math.max(6, Math.min(900, pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d));
      view.cx = pinch.at[0] - (mx - W / 2) / (KX * view.s); view.cy = pinch.at[1] + (my - H / 2) / (KY * view.s); dirty = true;
      return;
    }
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > (e.pointerType === 'mouse' ? 4 : 9)) moved = true;
      if (moved) { view.cx = drag.cx - dx / (KX * view.s); view.cy = drag.cy + dy / (KY * view.s); dirty = true; cv.classList.add('drag'); hideTip(); }
      return;
    }
    if (pinned || e.pointerType !== 'mouse') return;
    const h = hitAt(e.clientX, e.clientY); cv.classList.toggle('point', !!h);
    if (h) showTip(h, e.clientX, e.clientY); else hideTip();
  });
  const release = e => {
    const had = pts.delete(e.pointerId); if (!had) return;
    cv.classList.remove('drag');
    if (pinch) { pinch = null; drag = null; if (pts.size === 1) { const p = [...pts.values()][0]; startDrag(p.x, p.y); } return; }   // one finger left: keep panning
    if (!moved && e.type === 'pointerup') {
      const h = hitAt(e.clientX, e.clientY, e.pointerType === 'mouse' ? 0 : 10);
      pinned = false; tip.classList.remove('pin');
      if (h && h.kind === 'event') { hideTip(); go(h.ref); }
      else if (h) { pinned = true; tip.classList.add('pin'); showTip(h, e.clientX, e.clientY); if (h.kind === 'place') tr('place_view', { place: h.ref.n }); }
      else hideTip();
    }
    drag = null;
  };
  cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
  cv.addEventListener('wheel', e => {
    e.preventDefault(); fly = null;
    const [lon, lat] = unproject(e.clientX, e.clientY), k = Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016));
    view.s = Math.max(6, Math.min(900, view.s * k));
    view.cx = lon - (e.clientX - W / 2) / (KX * view.s); view.cy = lat + (e.clientY - H / 2) / (KY * view.s); dirty = true;
  }, { passive: false });
  cv.addEventListener('dblclick', e => { const [lon, lat] = unproject(e.clientX, e.clientY); fly = { from: { ...view }, to: { cx: lon, cy: lat, s: Math.min(900, view.s * 2) }, t0: performance.now(), dur: 400 }; });

  // timeline
  // The whole track drags with a mouse. A press that does not move opens the event under it, or the first event of an era's band.
  // Touch: a swipe scrolls the strip, a tap is a press, and the marker itself drags.
  const tl = $('#tlTrack'), card = $('#card'); let tdrag = false, tap = null;
  const live = () => card.setAttribute('aria-live', playing || tdrag ? 'off' : 'polite');
  const snap = (y, reach = 7) => { const r = trackRect(); let best = null, bd = reach; EVENTS.forEach((e, i) => { const d = Math.abs((y2t(e.y) - y2t(y)) * r.width); if (d < bd) { bd = d; best = i; } }); return best; };
  const markAt = (e, reach = 7) => {                  // the mark under the pointer; larger marks reach further, and marks of one day open the first
    const r = trackRect(), x = e.clientX - r.left; let best = -1, bd = reach;
    EVENTS.forEach((v, i) => { const d = Math.abs(y2t(v.y) * r.width - x) - (v.war ? 4 : v.major ? 5 : 0); if (d < bd) { bd = d; best = i; } });
    return best < 0 ? -1 : best - EVENTS[best].tie;
  };
  const eraBand = e => e.clientY - trackRect().top < 28 ? eraAt(yearFromClientX(e.clientX)) : null;
  const press = (e, reach) => {
    stop(); const era = eraBand(e), i = era ? EVENTS.findIndex(x => x.y >= era.from) : markAt(e, reach);
    if (i >= 0) go(i); else { setYear(yearFromClientX(e.clientX), { noFly: true }); if (follow && cur >= 0) fitEvent(EVENTS[cur]); }
  };
  tl.addEventListener('pointerdown', e => {
    if (e.button) return;
    tap = { x: e.clientX, y: e.clientY, drag: e.pointerType === 'mouse' || !!e.target.closest('#tlHandle') };
    if (tap.drag) { try { tl.setPointerCapture(e.pointerId); } catch (_) {} }
  });
  tl.addEventListener('pointermove', e => {
    if (tap && tap.drag && !tdrag && Math.abs(e.clientX - tap.x) > 2) { tdrag = true; live(); stop(); hideTip(); }
    if (tdrag) { setYear(yearFromClientX(e.clientX), { noFly: true }); return; }
    if (e.pointerType !== 'mouse') return;
    const era = eraBand(e), y = e.clientY - trackRect().top, i = !era && y < 64 ? markAt(e, 3) : -1;
    if (!era && i < 0) return hideTip();
    pinned = false; tip.classList.remove('pin');
    tip.innerHTML = era ? `<h3>${esc(era.name)}</h3><div class="then">${era.from <= 0 ? 'until ' + Math.floor(era.to) : Math.floor(era.from) + ' to ' + (era.to > NOW ? 'today' : Math.floor(era.to))}</div>` : `<h3>${esc(EVENTS[i].t)}</h3><div class="then">${esc(EVENTS[i].disp)}</div>`;
    tip.style.display = 'block'; const r = tip.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, e.clientX - r.width / 2)) + 'px'; tip.style.top = (tlTop() - 8 - r.height) + 'px';
  });
  tl.addEventListener('pointerleave', hideTip);
  tl.addEventListener('pointercancel', () => { tap = null; tdrag = false; live(); });
  tl.addEventListener('pointerup', e => {
    const was = tap; tap = null; if (!was) return;
    if (!tdrag) { if (Math.abs(e.clientX - was.x) + Math.abs(e.clientY - was.y) < 10) press(e, e.pointerType === 'mouse' ? 4 : 14); return; }
    tdrag = false; const s = snap(yearFromClientX(e.clientX)); if (s != null) go(s); else if (follow && cur >= 0) fitEvent(EVENTS[cur]);
    live();
  });
  $('#tlScroll').addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;   // native horizontal scroll
    e.preventDefault();
    const sc = $('#tlScroll'), r = trackRect(), anchor = (e.clientX - r.left) / r.width;
    tlZoom = Math.max(minZoom(), Math.min(Math.max(12, minZoom() * 4), tlZoom * Math.exp(-e.deltaY * .003)));
    sizeTimeline();
    const r2 = trackRect(); sc.scrollLeft += (r2.left + anchor * r2.width) - e.clientX;
    setYear(Y, { noFly: true, noHash: true });
  }, { passive: false });

  const stop = () => { if (playing) { clearInterval(playing); playing = null; playUi(); } };
  const playUi = () => { const b = $('#btnPlay'); b.classList.toggle('playing', !!playing); b.setAttribute('aria-label', playing ? 'Pause' : 'Play'); live(); };
  $('#btnPrev').onclick = () => { stop(); go(Math.abs(EVENTS[Math.max(cur, 0)].y - Y) > 1e-3 ? cur : cur - 1); };
  $('#btnNext').onclick = () => { stop(); go(cur + 1); };
  $('#btnPlay').onclick = () => { if (playing) return stop(); tr('play_start', { event_year: Math.floor(Y) }); playing = setInterval(() => { if (cur >= EVENTS.length - 1) return stop(); go(cur + 1); }, 4200); playUi(); if (cur >= EVENTS.length - 1) go(0); else go(cur + 1); };
  $('#btnCity').onclick = () => fitCity(true);
  $('#chkFollow').onchange = e => { follow = e.target.checked; };
  $('#chkLabels').onchange = e => { showLabels = e.target.checked; dirty = true; };
  // the ? panel
  const about = $('#about'), ask = $('#btnAbout');
  const showAbout = on => { if (on === !about.hidden) return; about.hidden = !on; ask.setAttribute('aria-expanded', on); if (on) { about.scrollTop = 0; about.focus(); uncoach(); } else if (about.contains(document.activeElement) || document.activeElement === document.body) ask.focus({ preventScroll: true }); };
  const placeAbout = () => {                         // above the controls; under the year panel if that leaves enough height, otherwise beside it
    about.style.cssText = ''; if (compact.matches) return;
    const p = $('#plaque').getBoundingClientRect(), t = $('#tools').getBoundingClientRect(), side = card.getBoundingClientRect().left - p.right - 24, room = t.top - p.bottom - 24;
    if (room >= 300) about.style.maxHeight = room + 'px'; else if (side >= 300) { about.style.left = p.right + 12 + 'px'; about.style.width = Math.min(420, side) + 'px'; }
  };
  ask.onclick = () => { placeAbout(); showAbout(about.hidden); };
  $('#btnAboutClose').onclick = () => showAbout(false);
  addEventListener('pointerdown', e => { if (!about.hidden && !about.contains(e.target) && !ask.contains(e.target)) showAbout(false); }, true);
  // hints
  const glide = () => calm.matches ? 'auto' : 'smooth';
  $('#cardBody').addEventListener('scroll', updateMore, { passive: true });
  $('#cardMore').onclick = () => { const b = $('#cardBody'); b.scrollBy({ top: b.clientHeight * .75, behavior: glide() }); };
  let queued = 0; $('#tlScroll').addEventListener('scroll', () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; layoutTimeline(); }); }, { passive: true });
  $('#tlLeft').onclick = () => $('#tlScroll').scrollBy({ left: -$('#tlScroll').clientWidth * .7, behavior: glide() });
  $('#tlRight').onclick = () => $('#tlScroll').scrollBy({ left: $('#tlScroll').clientWidth * .7, behavior: glide() });
  const touch = matchMedia('(pointer: coarse)').matches, coach = $('#coach');
  coach.innerHTML = touch ? '<b>Drag</b> to move, <b>pinch</b> to zoom, <b>tap a name</b> for its history' : '<b>Drag</b> to move, <b>scroll</b> to zoom, <b>hover a name</b> for its history';
  let coached = false; const uncoach = () => { coached = true; coach.classList.remove('on'); };
  setTimeout(() => { if (!coached) coach.classList.add('on'); }, 900); setTimeout(uncoach, 11000);
  for (const k of ['pointerdown', 'wheel', 'keydown']) addEventListener(k, uncoach, { passive: true, capture: true });
  $('#cardToggle').onclick = e => {
    const closed = card.classList.toggle('closed'), b = e.currentTarget; b.setAttribute('aria-expanded', !closed); b.setAttribute('aria-label', closed ? 'Unfold the story' : 'Fold the story');
    updateMore(); if (follow && cur >= 0) fitEvent(EVENTS[cur]);
  };
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') return;
    const on = e.target.closest ? e.target : document.body;
    if (e.metaKey || e.ctrlKey || e.altKey || (e.key === ' ' && on.closest('button, a, input, #about, #cardBody'))) return;   // space works the control that has the focus
    if (on === tl && { Home: 1, End: 1, ArrowUp: 1, ArrowDown: 1 }[e.key]) { e.preventDefault(); stop(); if (e.key === 'Home') go(0); else if (e.key === 'End') go(EVENTS.length - 1); else $(e.key === 'ArrowUp' ? '#btnNext' : '#btnPrev').click(); return; }
    if (e.key === 'ArrowRight') { $('#btnNext').click(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { $('#btnPrev').click(); e.preventDefault(); }
    else if (e.key === ' ') { $('#btnPlay').click(); e.preventDefault(); }
    else if (e.key === '0') fitCity(true);
    else if (e.key === 'Escape') { if (!about.hidden) showAbout(false); else { pinned = false; hideTip(); } }
  });
  let lastW = innerWidth;
  const onResize = () => {
    if (!about.hidden) placeAbout();
    resize(); fitTimeline(); updateMore(); pinned = false; hideTip(); setYear.era = null; setYear(Y, { noFly: true, noHash: true, reveal: true });
    if (Math.abs(innerWidth - lastW) > 40) { lastW = innerWidth; if (follow && cur >= 0) fitEvent(EVENTS[cur]); else fitCity(true); }   // rotated or re-laid out
  };
  addEventListener('resize', onResize);
  if (window.visualViewport) visualViewport.addEventListener('resize', onResize);
}
function buildLegend() {
  $('#legend').innerHTML = [
    ['sq', '#b3541e', 'buildings — growth model'],
    ['poly', '#7fb0c8', CITY.legendWater || 'water'],
    ['', '#8f8470', 'main roads'],
    ['dash', '#3a2c1c', 'railways'],
    ['thick', '#b04fd0', (CITY.legendMetro || 'metro') + ' (dotted = being built)'],
    ['dash', '#a02c2c', 'walls and city limits']
  ].map(([k, c, t]) => `<li><i class="${k}" style="--c:${c}"></i>${esc(t)}</li>`).join('');
}

/* ---------- boot ---------- */
if (!window.CITY_ID) document.title = CITY.title;   // city pages carry their own search title
document.querySelector('#plaque .city').textContent = CITY.name;
$('#map').setAttribute('aria-label', 'Historical map of ' + CITY.name);
if (CITY.about) $('#aboutDiagram').textContent = CITY.about;
if (CITY.waterNote) $('#aboutWater').textContent = CITY.waterNote;
resize(); buildTimeline(); fitTimeline(); buildLegend(); wire();
fitCity(false);
buildDots();
const m = location.hash.match(/y=([\d.]+)/);
if (m) {
  // a link that names an event to within a rounding error opens that event; otherwise the map opens at that year
  const y = +m[1]; let best = -1, d = .0051; EVENTS.forEach((e, i) => { const k = Math.abs(e.y - y); if (k < d - 1e-9) { d = k; best = i; } });
  if (best >= 0) go(best); else { cur = -2; setYear(y, { force: true, reveal: true }); }
} else { follow = false; go(0); follow = true; }
if (document.fonts) { const fonts = () => { measureTimeline(); setYear.era = null; setYear(Y, { noFly: true, noHash: true, reveal: true }); updateMore(); }; document.fonts.ready.then(fonts); document.fonts.addEventListener('loadingdone', fonts); }
requestAnimationFrame(frame);
window.__atlas = { EVENTS, PLACES, view, go, setYear, get Y() { return Y; }, get dots() { return DOTS.n; }, metroSegs };
})();
