#!/usr/bin/env node
/* Makes cities/<id>/thumb.js (the homepage card map) from an existing geo.js + city.js.
   process.py already writes it for new cities; use this to rebuild after hand changes.  usage: node tools/thumb.js <id> */
const fs = require('fs'), path = require('path');
const id = process.argv[2], dir = path.join(__dirname, '..', 'cities', id);
global.window = {}; require(path.join(dir, 'geo.js')); require(path.join(dir, 'city.js'));
const G = window.GEO, C = window.CITY;
const dp = (pts, tol) => {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(), [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let m = 0, mi = -1;
    for (let i = a + 1; i < b; i++) { const [px, py] = pts[i]; const t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0; const d = Math.hypot(px - ax - t * dx, py - ay - t * dy); if (d > m) { m = d; mi = i; } }
    if (m > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
};
const coarse = (f, tol) => { const p = []; for (let i = 0; i < f.length; i += 2) p.push([f[i], f[i + 1]]); return dp(p, tol).flatMap(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]); };
const th = {
  kx: C.kx, ky: C.ky,
  city: G.city.map(r => coarse(r, .0012)),
  water: G.water.filter(w => w.a > .25).map(w => coarse(w.p, .0008)),
  ...(G.land ? { land: G.land.filter(r => r.length > 40).map(r => coarse(r, .001)) } : {}),
  roads: G.roads.filter(r => r.k === 'm' || r.k === 't').flatMap(r => r.l.filter(l => l.length > 6).map(l => coarse(l, .0008))),
  rail: G.rail.flatMap(r => r.l.filter(l => l.length > 8).map(l => coarse(l, .0008))),
  metro: G.metro.filter(m => !/epot/.test(m.n)).flatMap(m => m.l.filter(l => l.length > 6).map(l => coarse(l, .0006)))
};
const out = `(window.THUMBS=window.THUMBS||{})[${JSON.stringify(id)}]=${JSON.stringify(th)};\n`;
fs.writeFileSync(path.join(dir, 'thumb.js'), out); console.log(id, 'thumb bytes', out.length);
