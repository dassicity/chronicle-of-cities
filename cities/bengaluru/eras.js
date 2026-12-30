/* Periods of rule, plus features drawn from written descriptions rather than survey. Coordinates are [lat, lon]. */
window.ERAS = [
  { from: 0,    to: 1004, name: 'Western Ganga country', short: 'Ganga', ruler: 'Gangavadi — Western Ganga dynasty of Talakad', color: '#7a6a3a' },
  { from: 1004, to: 1117, name: 'Chola rule', short: 'Chola', ruler: 'Chola governors from Thanjavur', color: '#a0522d' },
  { from: 1117, to: 1343, name: 'Hoysala rule', short: 'Hoysala', ruler: 'Hoysala kings of Dwarasamudra', color: '#6b7a3a' },
  { from: 1343, to: 1537, name: 'Vijayanagara empire', short: 'Vijayanagara', ruler: 'Yelahanka chiefs under Vijayanagara', color: '#b8862c' },
  { from: 1537, to: 1638, name: 'Kempe Gowda’s town', short: 'Kempe Gowda', ruler: 'Yelahanka Nadaprabhus — Kempe Gowda I and his heirs', color: '#c8791e' },
  { from: 1638, to: 1687, name: 'Bijapur and the Maratha jagir', short: 'Bijapur · Marathas', ruler: 'Adil Shahi sultanate; jagir of Shahaji and Ekoji Bhonsle', color: '#2e7d5b' },
  { from: 1687, to: 1690, name: 'Mughal interlude', short: 'Mughal', ruler: 'Aurangzeb’s general Khasim Khan', color: '#3f7a3f' },
  { from: 1690, to: 1759, name: 'Kingdom of Mysore', short: 'Wodeyars', ruler: 'Wodeyar kings of Mysore', color: '#8c6d1f' },
  { from: 1759, to: 1799, name: 'Hyder Ali and Tipu Sultan', short: 'Hyder · Tipu', ruler: 'Sultanate of Mysore', color: '#d08a1c' },
  { from: 1799, to: 1831, name: 'Restored Mysore and the Cantonment', short: 'Mysore · Cantonment', ruler: 'Krishnaraja Wodeyar III; British garrison from 1806–09', color: '#8c3b3b' },
  { from: 1831, to: 1881, name: 'British Commission', short: 'British Commission', ruler: 'Commissioners of Mysore — Mark Cubbon, Lewin Bowring', color: '#a02c2c' },
  { from: 1881, to: 1947, name: 'Princely Mysore · two cities', short: 'Princely Mysore', ruler: 'Wodeyar Maharajas in the City; British Civil & Military Station beside it', color: '#7a3f6a' },
  { from: 1947, to: 1956, name: 'Mysore State, India', short: 'Mysore State', ruler: 'Independent India — Bangalore City Corporation from 1949', color: '#3f6f8f' },
  { from: 1956, to: 1991, name: 'State capital · factory city', short: 'Capital · public sector', ruler: 'Capital of Mysore State (Karnataka from 1973)', color: '#2f7f8f' },
  { from: 1991, to: 2007, name: 'The software boom', short: 'IT boom', ruler: 'Bangalore Mahanagara Palike', color: '#1f8fb8' },
  { from: 2007, to: 2025.67, name: 'Bruhat Bengaluru', short: 'BBMP · Metro', ruler: 'Bruhat Bengaluru Mahanagara Palike — over 700 km²', color: '#7a4fc0' },
  { from: 2025.67, to: 9999, name: 'Greater Bengaluru', short: 'GBA', ruler: 'Greater Bengaluru Authority — five city corporations', color: '#c0507a' }
];

/* Walls and limits known from descriptions and old plans — positions approximate. */
window.WALLS = [
  { from: 1537, to: 1862, oval: [[12.9690, 77.5770], 0.80, 0.75], label: 'Pete — the walled town', minZ: 60 },
  { from: 1537, to: 1862, oval: [[12.9590, 77.5745], 0.27, 0.46], fill: true, label: 'Fort', minZ: 60 },
  { from: 1809, to: 1949, soft: true, fill: true, label: 'Civil & Military Station (approx.)', minZ: 28,
    pts: [[13.010, 77.615], [13.002, 77.632], [12.985, 77.640], [12.968, 77.638], [12.955, 77.625], [12.953, 77.606], [12.962, 77.594], [12.975, 77.590], [12.985, 77.590], [13.005, 77.598]] }
];

/* Tanks that were drained and built over. r = [east-west, north-south] half-widths in km. */
window.LOST_LAKES = [
  { n: 'Dharmambudhi tank', c: [12.9775, 77.5722], r: [0.36, 0.28], from: 1540, to: 1963, now: 'Kempegowda (Majestic) bus station' },
  { n: 'Sampangi tank', c: [12.9695, 77.5928], r: [0.33, 0.26], from: 1540, to: 1946, now: 'Sree Kanteerava Stadium' },
  { n: 'Siddikatte tank', c: [12.9632, 77.5772], r: [0.13, 0.10], from: 1540, to: 1921, now: 'K.R. Market' },
  { n: 'Shoolay tank', c: [12.9692, 77.6098], r: [0.16, 0.13], to: 1935, now: 'Bangalore Football Stadium' },
  { n: 'Akkithimmanahalli tank', c: [12.9588, 77.5988], r: [0.17, 0.14], to: 1970, now: 'Hockey stadium, Shanthinagar' },
  { n: 'Miller’s tank', c: [12.9905, 77.5945], r: [0.22, 0.14], from: 1873, to: 1975, now: 'Vasanth Nagar institutions' },
  { n: 'Koramangala tank', c: [12.9395, 77.6215], r: [0.33, 0.26], to: 1995, now: 'National Games Village' },
  { n: 'Challaghatta tank', c: [12.9505, 77.6445], r: [0.38, 0.30], to: 1978, now: 'Karnataka Golf Association course' }
];

/* Real water bodies and green areas that only exist from a known year. */
window.WATER_FROM = [[/Hesaraghatta/i, 1894], [/Sankey/i, 1882], [/Byramangala/i, 1942], [/Manchanabele/i, 1993], [/Kelavarapalli/i, 1993], [/Kempambudhi/i, 1540], [/Ulsoor|Halasuru/i, 1540]];
window.GREEN_FROM = [[/Lalbagh|Lal Bagh/i, 1760], [/Cubbon|Chamarajendra Park/i, 1870], [/Kempegowda International/i, 2008.4], [/HAL Airport/i, 1940.9], [/Golf/i, 1876], [/Freedom Park/i, 2008]];
