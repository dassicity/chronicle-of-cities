/* Periods of rule, plus features drawn from written descriptions rather than survey. Coordinates are [lat, lon]. */
window.ERAS = [
  { from: 0,       to: 1576,    name: 'Bengal Sultanate', short: 'Sultanate', ruler: 'Sultans of Bengal — riverside villages below Saptagram', color: '#7a6a3a' },
  { from: 1576,    to: 1690.65, name: 'Mughal Bengal · three villages', short: 'Mughal Bengal', ruler: 'Mughal subahdars; Sabarna Roy Choudhury zamindars from c. 1608', color: '#3f7a3f' },
  { from: 1690.65, to: 1756.47, name: 'The Company’s settlement', short: 'Company settlement', ruler: 'English East India Company, under the Nawabs of Bengal', color: '#a0522d' },
  { from: 1756.47, to: 1757.01, name: 'Alinagar', short: 'Alinagar', ruler: 'Siraj ud-Daulah, Nawab of Bengal', color: '#2e7d5b' },
  { from: 1757.01, to: 1773,    name: 'Company town after Plassey', short: 'After Plassey', ruler: 'East India Company — Clive, then the Bengal Presidency', color: '#b8862c' },
  { from: 1773,    to: 1858.84, name: 'Capital of Company India', short: 'Company capital', ruler: 'Governors-General at Fort William', color: '#8c3b3b' },
  { from: 1858.84, to: 1911.95, name: 'Capital of the British Raj', short: 'Capital of the Raj', ruler: 'Viceroys of India, under the Crown', color: '#a02c2c' },
  { from: 1911.95, to: 1947.62, name: 'Capital of Bengal', short: 'Bengal · nationalist city', ruler: 'Governors of Bengal; an elected Calcutta Corporation from 1924', color: '#7a3f6a' },
  { from: 1947.62, to: 1977.47, name: 'West Bengal after partition', short: 'Partition city', ruler: 'State capital — Congress and United Front governments', color: '#3f6f8f' },
  { from: 1977.47, to: 2011.38, name: 'The Left Front years', short: 'Left Front', ruler: 'Left Front — Jyoti Basu, then Buddhadeb Bhattacharjee', color: '#b23b2e' },
  { from: 2011.38, to: 2026.35, name: 'The Trinamool years', short: 'Trinamool · metro', ruler: 'Trinamool Congress government — Mamata Banerjee', color: '#1f8fb8' },
  { from: 2026.35, to: 9999,    name: 'After the 2026 election', short: '2026 –', ruler: 'BJP government — Suvendu Adhikari, sworn in 9 May 2026', color: '#c8791e' }
];

/* Limits known from descriptions and old plans — positions approximate. */
window.WALLS = [
  { from: 1700, to: 1818, oval: [[22.5745, 88.3478], 0.10, 0.20], fill: true, label: 'Old Fort William', minZ: 70 },
  { from: 1742, to: 1799, open: true, label: 'Maratha Ditch (approx.)', minZ: 30,
    pts: [[22.6050, 88.3625], [22.6045, 88.3700], [22.6005, 88.3735], [22.5900, 88.3745], [22.5790, 88.3720], [22.5680, 88.3690], [22.5610, 88.3665], [22.5540, 88.3640]] },
  { from: 1799, to: 1888, soft: true, fill: true, label: 'Town of Calcutta (approx.)', minZ: 24,
    pts: [[22.6045, 88.3700], [22.6005, 88.3735], [22.5900, 88.3745], [22.5790, 88.3720], [22.5680, 88.3690], [22.5610, 88.3665], [22.5500, 88.3610], [22.5420, 88.3500], [22.5440, 88.3360], [22.5480, 88.3290], [22.5570, 88.3345], [22.5700, 88.3440], [22.5850, 88.3525], [22.5970, 88.3585], [22.6050, 88.3625]] }
];

/* Water that was filled in. r = [east-west, north-south] half-widths in km. */
window.LOST_LAKES = [
  { n: 'The Salt Lakes', c: [22.5850, 88.4150], r: [3.3, 2.9], to: 1964, now: 'Bidhannagar (Salt Lake City)' }
];

/* Real water bodies, canals and green areas that only exist from a known year. */
window.WATER_FROM = [[/Dhakuria Lake|Rabindra Sarobar/i, 1921], [/Kidderpore Dock/i, 1892], [/Netaji Subhas Dock/i, 1929], [/Eco Park/i, 2012], [/Kestopur|Keshtopur/i, 1910]];
window.CANAL_FROM = [[/Beli.gh.ta/i, 1810], [/Circular Canal/i, 1831], [/Kestopur|Krishnapur/i, 1910], [/Bagjola/i, 1880], [/Lead Canal|purbachal|Panchanangram/i, 1960], [/Enclosure|^Nala$/i, 9999]];
window.GREEN_FROM = [[/Vijay Durg/i, 1773], [/Maidan/i, 1758], [/Botanic/i, 1787], [/Royal Calcutta Golf/i, 1910], [/Eco Park/i, 2012],
  [/Netaji Subhash Chandra Bose International/i, 1924], [/Barrackpore Army/i, 1772], [/Barrackpore Air/i, 1942], [/Behala Airport/i, 1942]];
