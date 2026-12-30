#!/usr/bin/env python3
"""Turn raw Overpass downloads into cities/<id>/geo.js (window.GEO) and thumb.js (homepage card map).

usage: process.py RAW_DIR OUT_DIR --id kolkata --lat 22.57 --bbox W,S,E,N --city "Kolkata" [--near "Howrah"] [--rivers] [--drop REGEX]

If RAW_DIR has coast.json (natural=coastline ways) the output gets GEO.land: the engine then draws sea
everywhere and the land on top of it.

RAW_DIR holds city.json, water.json, roads.json, rail.json, green.json and optionally canals.json
(see PLAYBOOK.md for the Overpass queries). All output coordinates are flat [lon, lat, lon, lat, ...].
"""
import json, math, sys, collections, argparse, os
ap = argparse.ArgumentParser()
ap.add_argument('raw'); ap.add_argument('out')
ap.add_argument('--id', required=True); ap.add_argument('--lat', type=float, required=True)
ap.add_argument('--bbox', required=True); ap.add_argument('--city', required=True)
ap.add_argument('--near', action='append', default=[]); ap.add_argument('--rivers', action='store_true')
ap.add_argument('--minwater', type=float, default=0.035)
ap.add_argument('--drop', default='', help='regex: water names to leave out (e.g. bays already covered by the coastline)')
A = ap.parse_args()
RAW = A.raw.rstrip('/') + '/'
KX = 111.32 * math.cos(math.radians(A.lat)); KY = 110.9
BW, BS, BE, BN = map(float, A.bbox.split(','))
PAD = 0.03
def clamp(pts): return [(min(max(x, BW - PAD), BE + PAD), min(max(y, BS - PAD), BN + PAD)) for x, y in pts]
def dedupe(pts):
    o = []
    for p in pts:
        if not o or o[-1] != p: o.append(p)
    return o
def dp(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop()
        ax, ay = pts[a]; bx, by = pts[b]; dx = bx - ax; dy = by - ay; L = dx * dx + dy * dy
        m = 0; mi = -1
        for i in range(a + 1, b):
            px, py = pts[i]
            if L == 0: d = math.hypot(px - ax, py - ay)
            else:
                t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / L))
                d = math.hypot(px - ax - t * dx, py - ay - t * dy)
            if d > m: m = d; mi = i
        if m > tol: keep[mi] = True; st.append((a, mi)); st.append((mi, b))
    return [p for p, k in zip(pts, keep) if k]
def G(e): return [(p['lon'], p['lat']) for p in e['geometry']]
def flat(pts):
    o = []
    for x, y in pts: o += [round(x, 5), round(y, 5)]
    return o
def area(pts):
    s = 0
    for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]): s += x1 * y2 - x2 * y1
    return abs(s) / 2 * KX * KY
def centroid(pts): return (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts))
def inbox(pts): return any(BW <= x <= BE and BS <= y <= BN for x, y in pts)
def stitch(ways):
    ways = [list(w) for w in ways if len(w) > 1]; rings = []
    while ways:
        cur = ways.pop(0)
        while cur[0] != cur[-1]:
            for i, w in enumerate(ways):
                if w[0] == cur[-1]: cur += w[1:]; ways.pop(i); break
                if w[-1] == cur[-1]: cur += w[-2::-1]; ways.pop(i); break
                if w[-1] == cur[0]: cur = w + cur[1:]; ways.pop(i); break
                if w[0] == cur[0]: cur = w[::-1] + cur[1:]; ways.pop(i); break
            else: break
        rings.append(cur)
    return rings
def outers(e):
    return stitch([[(p['lon'], p['lat']) for p in m['geometry']] for m in e['members'] if m['type'] == 'way' and m.get('role') in ('outer', '') and 'geometry' in m])
def polys(e):
    if e['type'] == 'way': return [G(e)] if 'geometry' in e else []
    return outers(e)
def load(n):
    p = RAW + n + '.json'
    return json.load(open(p))['elements'] if os.path.exists(p) else []
geo = {}
# city boundary and neighbouring municipalities
city = {}
for e in load('city'):
    nm = e['tags'].get('name:en') or e['tags'].get('name')
    city[nm] = [flat(dp(r, 0.0003)) for r in outers(e) if len(r) > 20]
geo['city'] = city[A.city]
geo['corps'] = [{'n': k, 'r': city[k]} for k in A.near if k in city]
# sea coast: coast.json (natural=coastline ways, land on the left) -> land polygons clipped to the padded bbox
def clipseg(a, b, R):
    (x0, y0), (x1, y1) = a, b; dx = x1 - x0; dy = y1 - y0; t0 = 0.0; t1 = 1.0
    for p, q in ((-dx, x0 - R[0]), (dx, R[2] - x0), (-dy, y0 - R[1]), (dy, R[3] - y0)):
        if p == 0:
            if q < 0: return None
        else:
            t = q / p
            if p < 0:
                if t > t1: return None
                t0 = max(t0, t)
            else:
                if t < t0: return None
                t1 = min(t1, t)
    return (x0 + t0 * dx, y0 + t0 * dy), (x0 + t1 * dx, y0 + t1 * dy), t0 > 0, t1 < 1
def coast_land(ways, R):
    x0, y0, x1, y1 = R
    def inside(p): return x0 <= p[0] <= x1 and y0 <= p[1] <= y1
    def pos(p):                                  # distance along the box edge, counter-clockwise from the SW corner
        x, y = p; e = 1e-7
        if abs(y - y0) < e: return x - x0
        if abs(x - x1) < e: return (x1 - x0) + (y - y0)
        if abs(y - y1) < e: return (x1 - x0) + (y1 - y0) + (x1 - x)
        return 2 * (x1 - x0) + (y1 - y0) + (y1 - y)
    per = 2 * (x1 - x0) + 2 * (y1 - y0)
    corners = [(0, (x0, y0)), (x1 - x0, (x1, y0)), (x1 - x0 + y1 - y0, (x1, y1)), (2 * (x1 - x0) + y1 - y0, (x0, y1))]
    pieces = []; rings = []
    for ch in stitch(ways):
        closed = ch[0] == ch[-1]
        if closed and all(inside(p) for p in ch): rings.append(ch); continue
        if closed:                               # start a closed ring from a point outside the box
            k = next(i for i, p in enumerate(ch) if not inside(p)); ch = ch[k:-1] + ch[:k + 1]
        cur = None
        for a, b in zip(ch, ch[1:]):
            c = clipseg(a, b, R)
            if not c: cur = None; continue
            p, q, entered, left = c
            if cur is None or entered: cur = [p]; pieces.append(cur)
            cur.append(q)
            if left: cur = None
    pieces = [p for p in pieces if len(p) > 1 and not (inside(p[0]) and min(abs(p[0][0]-x0),abs(p[0][0]-x1),abs(p[0][1]-y0),abs(p[0][1]-y1)) > 1e-7)]
    starts = sorted((pos(p[0]), i) for i, p in enumerate(pieces)); used = set(); out = []
    for i0 in range(len(pieces)):
        if i0 in used: continue
        poly = []; i = i0
        while True:
            used.add(i); poly += pieces[i]
            e = pos(pieces[i][-1])
            nxt = min(starts, key=lambda s: (s[0] - e) % per)   # next entry point counter-clockwise: land is on the left
            d = (nxt[0] - e) % per
            for cp, cxy in sorted(corners, key=lambda c: (c[0] - e) % per):
                if 0 < (cp - e) % per < d: poly.append(cxy)
            i = nxt[1]
            if i == i0: break
            if i in used: break
        out.append(poly)
    return out + rings
if os.path.exists(RAW + 'coast.json'):
    R = (BW - PAD, BS - PAD, BE + PAD, BN + PAD)
    land = coast_land([G(e) for e in load('coast')], R)
    geo['land'] = [flat(dp(dedupe(r), 0.00012)) for r in land if len(r) > 3 and area(r) > 0.004]
    print('land polygons', len(geo['land']), 'largest km2', sorted((round(area(r), 1) for r in land), reverse=True)[:8])
# water
import re as _re
DROP = _re.compile(A.drop, _re.I) if A.drop else None
W = []
for e in load('water'):
    t = e.get('tags', {})
    river = t.get('water') in ('river', 'canal') or t.get('waterway') == 'riverbank'
    if t.get('water') in ('stream', 'drain', 'ditch'): continue
    if river and not A.rivers: continue
    if DROP and DROP.search(t.get('name:en') or t.get('name', '')): continue
    if e.get('tags', {}).get('natural') == 'bay': continue
    for r in polys(e):
        if len(r) < 4 or not inbox(r): continue
        if river: r = dedupe(clamp(r))
        a = area(r)
        if a < A.minwater: continue
        s = dp(r, 0.00012 if river else 0.00015); c = centroid(r)
        W.append({'n': t.get('name:en') or t.get('name', ''), 'a': round(a, 3), 'c': [round(c[0], 4), round(c[1], 4)], 'p': flat(s), **({'river': 1} if river else {})})
W.sort(key=lambda w: -w['a']); geo['water'] = W
# canals and small rivers as lines (named only)
C = collections.defaultdict(list)
for e in load('canals'):
    t = e['tags']; n = t.get('name:en') or t.get('name', '')
    if n: C[n].append(G(e))
geo['canals'] = [{'n': n, 'l': [flat(dp(clamp(w), 0.0002)) for w in stitch(ws)]} for n, ws in C.items()]
# roads
R = collections.defaultdict(list)
for e in load('roads'):
    t = e['tags']; n = t.get('name:en') or t.get('name', '')
    R[(t['highway'], n, t.get('ref', ''))].append(dp(G(e), 0.00025))
geo['roads'] = [{'k': h[0], 'n': n, 'ref': ref, 'l': [flat(dp(w, 0.00025)) for w in stitch(ws)]} for (h, n, ref), ws in R.items()]
# rail + metro
RL = collections.defaultdict(list); M = collections.defaultdict(list)
for e in load('rail'):
    if e['type'] != 'way': continue
    t = e['tags']
    if t.get('service') in ('yard', 'siding', 'spur', 'crossover'): continue
    if t['railway'] == 'monorail': M['Monorail'].append(G(e))
    elif t['railway'] == 'rail': RL[t.get('name:en') or t.get('name', '')].append(G(e))
    elif t['railway'] == 'subway': M[t.get('name:en') or t.get('name', '')].append(G(e))
geo['rail'] = [{'n': n, 'l': [flat(dp(w, 0.0003)) for w in stitch(ws)]} for n, ws in RL.items()]
geo['metro'] = [{'n': n, 'l': [flat(dp(w, 0.0002)) for w in stitch(ws)]} for n, ws in M.items()]
st = {}
for e in load('rail'):
    if e['type'] != 'relation': continue
    line = e['tags'].get('ref') or e['tags'].get('name')
    for m in e['members']:
        if m['type'] == 'node' and 'lat' in m and m.get('role', '').startswith('stop'): st[m['ref']] = [round(m['lon'], 5), round(m['lat'], 5), line]
geo['stops'] = list(st.values())
# green
Gr = []
for e in load('green'):
    t = e.get('tags', {})
    if t.get('aeroway') == 'runway':
        Gr.append({'k': 'runway', 'n': t.get('name', ''), 'p': flat(G(e))}); continue
    if t.get('aeroway') == 'aerodrome': kind = 'air'; mn = 0.3
    elif t.get('leisure') in ('park', 'golf_course'): kind = 'park'; mn = 0.06
    elif t.get('landuse') == 'military': kind = 'mil'; mn = 0.25
    elif t.get('landuse') == 'forest' or t.get('natural') in ('wood', 'wetland'): kind = 'forest'; mn = 0.4
    else: continue
    for r in polys(e):
        if len(r) < 4 or r[0] != r[-1] or not inbox(r): continue
        a = area(r)
        if a < mn: continue
        c = centroid(r)
        Gr.append({'k': kind, 'n': t.get('name:en') or t.get('name', ''), 'a': round(a, 2), 'c': [round(c[0], 4), round(c[1], 4)], 'p': flat(dp(r, 0.0002))})
geo['green'] = Gr
os.makedirs(A.out, exist_ok=True)
s = json.dumps(geo, separators=(',', ':'))
open(os.path.join(A.out, 'geo.js'), 'w').write('window.GEO=' + s + ';\n')
# homepage thumbnail: coarse outline, big water, trunk roads, rail, metro
def coarse(f, tol):
    pts = dp(list(zip(f[0::2], f[1::2])), tol); o = []
    for x, y in pts: o += [round(x, 4), round(y, 4)]
    return o
th = {'kx': round(KX, 2), 'ky': KY,
      'city': [coarse(r, 0.0012) for r in geo['city']],
      'water': [coarse(w['p'], 0.0008) for w in W if w['a'] > 0.25],
      **({'land': [coarse(r, 0.001) for r in geo['land'] if len(r) > 40]} if 'land' in geo else {}),
      'roads': [coarse(l, 0.0008) for r in geo['roads'] if r['k'] in ('m', 't') for l in r['l'] if len(l) > 6],
      'rail': [coarse(l, 0.0008) for r in geo['rail'] for l in r['l'] if len(l) > 8],
      'metro': [coarse(l, 0.0006) for r in geo['metro'] if 'epot' not in r['n'] for l in r['l'] if len(l) > 6]}
t = json.dumps(th, separators=(',', ':'))
open(os.path.join(A.out, 'thumb.js'), 'w').write('(window.THUMBS=window.THUMBS||{})[%s]=%s;\n' % (json.dumps(A.id), t))
print('geo bytes', len(s), 'thumb bytes', len(t), 'KX', round(KX, 2))
for k, v in geo.items(): print(' ', k, len(v), len(json.dumps(v)))
print('city rings', [len(r) // 2 for r in geo['city']])
print('water', [(w['n'], w['a']) for w in W[:30]])
print('green', [(g['n'], g['k'], g['a']) for g in Gr if g['k'] != 'runway' and g['a'] > 0.5][:40])
print('metro', [(m['n'], len(m['l'])) for m in geo['metro']])
print('rail', [(m['n'], len(m['l'])) for m in geo['rail']])
print('canals', [(m['n'], len(m['l'])) for m in geo['canals']])
print('roads m/t', sorted(set(r['n'] for r in geo['roads'] if r['k'] in ('m', 't') and r['n'])))
print('roads p', sorted(set(r['n'] for r in geo['roads'] if r['k'] == 'p' and r['n'])))
print('stops', len(geo['stops']), sorted(set(str(s[2]) for s in geo['stops'])))
