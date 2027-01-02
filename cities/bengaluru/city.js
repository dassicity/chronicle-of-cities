/* Bengaluru: map settings and dating rules. History-derived features (eras, walls, lost lakes) are in eras.js. */
window.CITY = {
  id: 'bengaluru', name: 'Bengaluru', sub: 'Chronicle of a City', title: 'Bengaluru — Chronicle of a City, 890–2026',
  legendWater: 'lakes and tanks',
  waterNote: 'Today’s surviving tanks are drawn in every period; most were built between the 16th and 19th centuries. Tanks that were later drained and built over are drawn until the year they were lost.',
  about: 'The small building marks that spread across the map are a model of growth, not surveyed buildings: each neighbourhood fills outward from its founding date. Army routes, the old fort and pete walls, the Cantonment outline and pre-2007 extents are drawn schematically from written descriptions. Roads without a documented opening date appear at an estimated date.',
  center: [12.9660, 77.5760],              // the pete
  kx: 108.3, ky: 110.9,                    // km per degree lon / lat at 13°N
  bbox: [77.33, 12.74, 77.89, 13.28],      // W, S, E, N
  now: 2026.99,

  // look: the year each palette is fully in; the map blends between them
  pal: [[1790, 'parchment'], [1812, 'colonial'], [1947, 'colonial'], [1962, 'midcent'], [1990, 'midcent'], [1997, 'modern']],
  darkFrom: 1993.5,

  // roads with a known date, by OSM name; everything else is estimated from distance to the centre
  roadRules: [
    [/NICE/i, 2006], [/Outer Ring Road/i, 2002],
    [/Nelamangala Expressway|Goraguntepalya/i, 2010], [/Electronic City Flyover/i, 2010],
    [/Mysuru Expressway/i, 2023], [/Satellite Town|Dabaspete - Hosur Highway|Devanahalli Bypass|Devanahalli Highway/i, 2024],
    [/Chennai Expressway/i, 2024.95],
    [/^(Hosur Road|Old Madras Road|Mysore Road|Bengaluru - Mysuru Road|Tumkur Road|Ballari Road|Bellary Road|Pune Bangalore Highway|Magadi Road|Kanakapura Road)$/i, 1640],
    [/Bannerghatta|Doddaballapur|Kengeri Main|Varthur|Whitefield Road|Old Airport|Sarjapura|Hennur|Old Dabaspete/i, 1860]
  ],
  roadRings: [[4, 1870], [8, 1935], [14, 1972], [22, 1988], [Infinity, 1996]],
  dashedRoadsBefore: 1860,

  // opening year of the railway at a point (x = lon, y = lat)
  railYear(x, y, name) {
    if (/Mysuru/.test(name)) return 1882;
    if (/Hassan/.test(name)) return 2017;
    if (/Salem/.test(name)) return 1969;
    if (y > 13.11 && x > 77.60) return 1915;                 // Yelahanka–Devanahalli–Chikballapur light railway
    if (y > 13.035 && x > 77.50 && x < 77.612) return 1892;  // Yelahanka–Dodballapur–Guntakal
    if (y > 13.035 && x >= 77.612) return 1900;              // Yelahanka–Channasandra chord (undated)
    if (x < 77.565 && y > 12.985) return 1884;               // Yeshwanthpur–Tumkur
    if (x < 77.565) return 1882;                             // toward Mysore
    if (x < 77.597 && y < 13.0) return 1882;                 // City–Cantonment link
    if (y > 13.012 && x < 77.67) return 1900;                // northern chords (undated; shown from 1900)
    if (x > 77.62 && y < 12.978) return 1969;                // Baiyappanahalli–Hosur–Salem
    return 1864;                                             // Cantonment–K.R. Puram–Whitefield–Jolarpettai
  },

  // metro: re = OSM name, from = construction starts, open = year or (lon, lat) => year; 9999 = not open
  metro: [
    { re: /Reach 1$|Reach-1$/, line: 'Purple', c: '#b04fd0', from: 2007, open: 2011.80 },
    { re: /Reach 3$|Reach 3A/, line: 'Green', c: '#22b455', from: 2008, open: 2014.17 },
    { re: /Reach 3B/, line: 'Green', c: '#22b455', from: 2009, open: 2015.33 },
    { re: /Reach 2$/, line: 'Purple', c: '#b04fd0', from: 2009, open: 2015.88 },
    { re: /UG1/, line: 'Purple', c: '#b04fd0', from: 2010, open: 2016.33 },
    { re: /UG2|Reach 4$/, line: 'Green', c: '#22b455', from: 2010, open: 2017.46 },
    { re: /Reach 4B/, line: 'Green', c: '#22b455', from: 2016, open: 2021.04 },
    { re: /Reach 2A/, line: 'Purple', c: '#b04fd0', from: 2016, open: 2021.66 },
    { re: /Reach 1A/, line: 'Purple', c: '#b04fd0', from: 2017, open: x => x < 77.676 ? 2023.77 : 2023.23 },   // Baiyappanahalli–KR Puram gap closed Oct 2023
    { re: /Reach 1B/, line: 'Purple', c: '#b04fd0', from: 2017, open: 2023.23 },
    { re: /Reach 2B/, line: 'Purple', c: '#b04fd0', from: 2017, open: 2023.77 },
    { re: /Reach 3C/, line: 'Green', c: '#22b455', from: 2017, open: 2024.85 },
    { re: /Yellow/, line: 'Yellow', c: '#f5d000', from: 2017, open: 2025.61 },
    { re: /Pink/, line: 'Pink', c: '#ff5fb0', from: 2018, open: (x, y) => y > 12.9335 ? 9999 : 2026.87 },      // tunnel to Nagawara not yet open
    { re: /Phase 2A|Phase 2B/, line: 'Blue', c: '#3d8bff', from: 2021, open: 9999 }
  ],

  // when the surveyed outlines may be drawn
  boundaries: { city: { from: 2007.04 }, near: { from: 2025.67, label: true, suffix: ' CORP.' } },

  // background growth: [km from growthCenter, year built up]
  growthCenter: [12.972, 77.590],
  rad: [[0, 1860], [2, 1905], [4, 1950], [6.5, 1972], [10, 1992], [14, 2006], [19, 2021], [23, 2034]],

  runwayYear: (x, y, name) => /Kempegowda|^$/.test(name) && y > 13.15 ? 2008.4 : 1941,

  // timeline scale: [year, position 0..1] between the first junction and now
  tb: [[1500, .08], [1750, .18], [1900, .39], [1947, .52], [2000, .73]],
  yearLabels: [900, 1200, 1500, 1600, 1700, 1750, 1775, 1800, 1825, 1850, 1875, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2005, 2010, 2015, 2020, 2025]
};
