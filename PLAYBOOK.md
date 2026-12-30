# City atlas playbook

How to add a city to Chronicle of Cities. Bengaluru, Kolkata and Mumbai were built this way.
Hand this file to Claude with the line at the bottom ("The prompt") and a city name.

## What an atlas is

A real map of one city, drawn on a canvas from OpenStreetMap geometry, with a timeline under it.
Each stop on the timeline is a **junction**: one dated event with a short text, a photo, sources and a
diagram drawn on the map (arrows, zones, highlighted lines). Between junctions the map itself changes:
building marks spread, roads, railways and metro lines appear in their opening year, lost lakes vanish,
names change, and the colours shift from parchment to a lit night map.

Rules that do not bend:

1. **The map is measured.** Boundary, water, roads, rail, metro and parks come from OpenStreetMap. Anything
   drawn from written descriptions (old walls, army routes, former limits) is labelled approximate.
2. **Density.** From 1800 onward every decade has at least 4 junctions. Before 1800, one junction per
   documented event. A war or siege is a *group* of several junctions (advance, assault, fall, aftermath).
3. **Not text-heavy.** A junction text is 2–3 sentences, 45 words at most. The diagram carries the rest.
4. **Every claim has a source link**, and every date and place is checked against at least one source that
   is not the author's memory. Disputed dates say so in the text.
5. **History to the 1940s, city news after.** After independence the junctions are infrastructure, industry,
   institutions, disasters, politics that changed the city, and sport, up to the current year.
6. **No library, no build step.** Plain HTML, CSS and JS. Data files are plain `<script>` files that set globals.

## Files

```
index.html              homepage: search field, list of cities, large preview
atlas.html              the atlas page: atlas.html?city=<id>
js/boot.js              reads ?city=, loads that city's files, then js/app.js
js/app.js               the engine (city-agnostic; never put city facts here)
js/analytics.js         Google Analytics 4 + consent banner; the Measurement ID goes at the top. Add ?ga_debug to a URL to log events to the console
css/style.css home.css
cities/index.js         window.CITIES: the registry the homepage and boot.js read
cities/<id>/geo.js      window.GEO      map geometry (generated, do not edit by hand)
cities/<id>/thumb.js    window.THUMBS[id]  small outline for the homepage card (generated)
cities/<id>/city.js     window.CITY     map settings: centre, dating rules, palettes, timeline scale
cities/<id>/eras.js     window.ERAS, WALLS, LOST_LAKES, WATER_FROM, GREEN_FROM, CANAL_FROM
cities/<id>/places.js   window.PLACES   neighbourhoods
cities/<id>/events-N.js window.EVENTS1..N  junctions, one file per period
tools/fetch.sh          one Overpass query -> raw/<name>.json
tools/process.py        raw/*.json -> geo.js + thumb.js
tools/check.js          density, ordering, coordinates, Wikipedia titles
```

Coordinates in hand-written files are `[lat, lon]`. Generated geometry is flat `[lon, lat, lon, lat, ...]`.

## Steps

### 1. Decide the extent
Pick the municipal boundary relation in OpenStreetMap (admin_level 8 usually) and a bounding box that takes in
the whole metropolitan area people mean by the city's name: airport, satellite towns, the river or coast.
List neighbouring municipalities worth outlining.

```bash
tools/fetch.sh admin '[out:json];rel["boundary"="administrative"]["admin_level"~"^(5|6|7|8)$"](S,W,N,E);out tags;'
```

### 2. Fetch and process geometry
Run from a scratch folder that has a `raw/` directory. `B` is `S,W,N,E`.

```bash
tools/fetch.sh city   '[out:json][timeout:180];(rel(ID);rel(NEIGHBOUR_ID););out geom;'
tools/fetch.sh water  '[out:json][timeout:200];(way["natural"="water"](B);rel["natural"="water"](B);way["waterway"="riverbank"](B);rel["waterway"="riverbank"](B););out geom;'
tools/fetch.sh roads  '[out:json][timeout:200];way["highway"~"^(motorway|trunk|primary)$"](B);out geom;'
tools/fetch.sh rail   '[out:json][timeout:200];(way["railway"~"^(rail|subway)$"](B);rel["route"="subway"](B););out geom;'
tools/fetch.sh green  '[out:json][timeout:200];(way["leisure"~"park|golf_course"](B);rel["leisure"~"park|golf_course"](B);way["landuse"~"military|forest"](B);rel["landuse"~"military|forest"](B);way["aeroway"~"aerodrome|runway"](B);rel["aeroway"="aerodrome"](B);way["natural"="wetland"](B);rel["natural"="wetland"](B););out geom;'
tools/fetch.sh canals '[out:json][timeout:200];way["waterway"~"^(canal|river)$"](B);out geom;'
python3 tools/process.py raw cities/<id> --id <id> --lat <centre lat> --bbox W,S,E,N --city "<boundary name>" --near "<neighbour>" [--rivers]
```

For a city on the sea also fetch the coastline, a little wider than the box, before running `process.py`:

```bash
tools/fetch.sh coast '[out:json][timeout:200];way["natural"="coastline"](S-0.1,W-0.1,N+0.1,E+0.1);out geom;'
```

With `raw/coast.json` present the output gets `GEO.land`: the engine draws sea everywhere and the land on top, and
keeps building marks off the water. Add `"monorail"` to the rail query if the city has one.

Use `--rivers` for a river or estuary city. Read what `process.py` prints: the road names, rail names, metro
names and lake names are what the dating rules and the diagrams refer to.

### 3. `city.js`: settings and dating rules
Copy `cities/kolkata/city.js` and change every value. It holds:

- `id, name, sub, title, about` (the "what is a diagram" sentence for the ? dialog)
- `center [lat, lon]` (the historic core), `kx, ky` (km per degree), `bbox [W,S,E,N]`, `now`
- `pal`: the years the map changes look: parchment -> colonial -> midcent -> modern, and `darkFrom`
- `roadRules [[regex, year]]` for named roads with a known date; `roadRings [[km, year]]` is the fallback by distance
- `railYear(lon, lat, name)`: opening year of the railway at that point. Use round years; diagrams refer to them.
- `metro [{re, line, c, from, open}]`: `open` is a year or a function `(lon, lat) => year` for lines opened in stages; 9999 = not open
- `boundaries`: when the surveyed outline may be drawn (the year the city took roughly that shape)
- `rad [[km, year]]`: background growth by distance from `growthCenter`
- `tb`: timeline breakpoints `[[year, 0..1]]`; give dense recent decades more room. `yearLabels`.

Check the look in the browser at five or six years and adjust.

### 4. `eras.js`
- `ERAS`: every period of rule from the first record to today: `{from, to, name, short, ruler, color}`. No gaps.
- `WALLS`: schematic features with dates: `{from, to, oval:[[lat,lon], rxKm, ryKm] | pts:[[lat,lon]...], open, fill, soft, label, minZ}`
- `LOST_LAKES`: water that was filled in: `{n, c, r:[kmEW, kmNS], from, to, now}`
  or, for reclaimed sea and tidal flats, a polygon: `{n, pts:[[lat,lon]...], to, now}`. Ground inside is built on only after `to`.
- `WATER_FROM`, `GREEN_FROM`, `CANAL_FROM`: `[[regex on OSM name, year]]` for lakes, parks, docks, airports and canals that did not always exist.

### 5. Junctions: `events-N.js`
Split by period, one file each (for example to 1799, 1800–1899, 1900–1946, 1947–1999, 2000–now).
Each file is `(() => { ...; window.EVENTSn = [ ... ]; })();` sorted by date. One junction:

```js
{ date: '1756-06-20',            // 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD'. For uncertain dates use y: 1495, disp: 'c. 1495'
  t: 'The fort falls',           // title, 6 words or fewer
  k: 'battle',                   // icon: battle fort temple crown civic edu rail metro road water park industry tech air disaster people sport
  at: [22.5726, 88.3476],        // [lat, lon] of the real site
  d: 'Two or three sentences, 45 words at most. What happened and what it changed here.',
  wiki: 'Exact English Wikipedia article title',   // gives the photo and a source link. It must exist.
  src: [['Label — publisher', 'https://...']],     // at least one, checked
  g: 'Siege of Calcutta',        // optional: group name shared by the junctions of one war or campaign
  war: 1,                        // optional: red firelight, red tick
  major: 1,                      // optional: large tick; about one junction in six
  lm: 'Old Fort William',        // optional: label left on the map afterwards for a site that still matters
  until: 1758,                   // optional: year the landmark disappears
  span: 6,                       // optional: minimum km across when the map zooms to this junction
  whole: 1,                      // optional: show the whole city instead of zooming
  nophoto: 1,                    // optional: do not show the article's lead image (use when it is graphic)
  find: 'search words',          // optional: Wikipedia search link when no article exists (then omit wiki)
  fx: [ ... ] }                  // the diagram, see below
```

Diagram items (`c` is red, gold, blue, green, white, purple, pink, yellow, orange; `label` appears on the map and in the card key):

```js
{ arrow: [[lat,lon], [lat,lon], ...], c: 'red', label: 'Where it came from' }   // an advance; first point may be off the map edge
{ path:  [[lat,lon], ...], c: 'gold', label: 'A route, wall or new road', dash: 1 }
{ zone:  [lat, lon, radiusKm], c: 'red', label: 'Area affected' }
{ poly:  [[lat,lon], ...], c: 'blue', label: 'An exact area' }
{ mark:  [lat, lon], label: 'A point' }
{ road:  'regex on OSM road name', c: 'gold', label: '...' }      // highlights the real road
{ rail:  1854, c: 'gold', label: '...' }                           // highlights track that city.js dates to exactly that year
{ metro: 'regex on OSM metro name', where: ([lon, lat]) => lat > 22.6, label: '...' }
```

Every junction should draw something. Invasions and marches get an arrow from the true direction of approach.

### 6. Neighbourhoods: `places.js`
60–100 named places plus unlabelled infill, old core first, then outward:

```js
{ n: 'Name today', p: 1,                 // label priority: 1 always shown, 2 from medium zoom, 3 only close in
  c: [lat, lon],
  g: [[1690, 0.6, 60]],                  // growth pulses: [year building starts, radius km, years to fill]. Several allowed.
  names: [[1690, 'Sutanuti'], [1850, 'Name today']],   // only if the name changed
  w: 'Wikipedia article title',
  h: 'Two sentences of history.', today: 'One sentence on what it is and covers now.' }
{ x: 1, c: [lat, lon], g: [[1975, 1.3, 25]] }          // infill: buildings only, no label
```

The pulses are what make the city visibly grow, so the years matter: use the date the area was laid out,
settled or reclaimed. Pulses should together cover the built-up area by today.

### 7. Register and check
Add the city to `cities/index.js`, with `aka: [...]` for older names so the homepage search finds it by them. The homepage needs no other change: it lists every city in the registry and loads each `thumb.js` only when it is drawn. Then:

```bash
node tools/check.js <id>
```

Add `--links` to also check every Wikipedia title online, and `--stats` to print the counts for `cities/index.js`.
It must report: no decade from 1800 with fewer than 4 junctions, every coordinate inside the bbox (arrow tails
excepted), eras without gaps, every Wikipedia title existing and not a disambiguation page. Fix what it lists.
Then open `atlas.html?city=<id>` and step through at least: the first junction, each war group, the first
railway, the first metro, and the last junction, on desktop and phone widths.

### 8. Independent fact-check
A second pass that did not write the text re-checks every date, number, name and coordinate against sources,
period by period, and lists corrections. Apply them. Report to the user what was checked, what rests on a
single source, and what is a diagram rather than a survey.

## Research rules

- Start from the city's history article, its timeline article, and the articles for each ruler, war, institution
  and transport line. Follow their citations for anything surprising.
- For the current and previous year use news search; do not trust memory for openings, elections or disasters.
- A site's coordinates come from its Wikipedia article or OpenStreetMap, not from memory. Check them against the bbox.
- Where sources disagree, give the date most sources use and name the other in the text.
- Deaths, costs and counts are given as the source gives them ("officially", "about").
- Do not write about living private individuals; public figures only in their public role.

## The prompt

> Build the atlas for **<CITY>** by following PLAYBOOK.md in this folder, exactly as Kolkata was built.
> Research the map and the history yourself. Decide the extent, fetch and process the geometry, write
> city.js, eras.js, the junction files and places.js, register the city, run tools/check.js until it is clean,
> run an independent fact-check, and test the atlas in the browser. At least 4 junctions per decade from 1800,
> wars split into several junctions, everything up to this year. Tell me at the end what is measured, what is
> a diagram, and what you could not verify. Ask me only if a choice is mine to make.
