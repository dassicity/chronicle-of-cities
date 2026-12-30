/* Periods of rule, plus features drawn from written descriptions rather than survey. Coordinates are [lat, lon]. */
window.ERAS = [
  { from: 0,       to: 810,     name: 'Early kingdoms of the Konkan', short: 'Early Konkan', ruler: 'Satavahanas, Traikutakas, Konkan Mauryas, Chalukyas, Rashtrakutas', color: '#7a6a3a' },
  { from: 810,     to: 1260,    name: 'The Silharas', short: 'Silharas', ruler: 'Silhara kings of north Konkan, from Thane (Sthanaka)', color: '#8a5a2a' },
  { from: 1260,    to: 1348,    name: 'Yadavas and Mahikavati', short: 'Mahikavati', ruler: 'Yadavas of Devagiri; Raja Bhimdev and his line at Mahim', color: '#3f7a3f' },
  { from: 1348,    to: 1534.98, name: 'Under Gujarat', short: 'Gujarat Sultanate', ruler: 'Governors from Gujarat; the Gujarat Sultans from 1407', color: '#2e7d5b' },
  { from: 1534.98, to: 1665.13, name: 'Portuguese Bombaim', short: 'Portuguese', ruler: 'Portuguese Estado da Índia, governed from Bassein', color: '#2f6f9f' },
  { from: 1665.13, to: 1668.73, name: 'The King’s island', short: 'Crown island', ruler: 'English Crown — Charles II, by the dowry of Catherine of Braganza', color: '#a0522d' },
  { from: 1668.73, to: 1687,    name: 'The Company’s island', short: 'Company island', ruler: 'English East India Company, governed from Surat', color: '#b8862c' },
  { from: 1687,    to: 1818,    name: 'Seat of the Western Presidency', short: 'Presidency seat', ruler: 'East India Company — Governors of Bombay', color: '#8c3b3b' },
  { from: 1818,    to: 1858.84, name: 'Company capital of western India', short: 'Company capital', ruler: 'East India Company — Bombay Presidency after the Maratha wars', color: '#9c4a2c' },
  { from: 1858.84, to: 1947.62, name: 'Bombay under the Crown', short: 'British Raj', ruler: 'Governors of Bombay under the Crown; a Municipal Corporation from 1873', color: '#a02c2c' },
  { from: 1947.62, to: 1960.33, name: 'Capital of Bombay State', short: 'Bombay State', ruler: 'Government of Bombay State, Republic of India', color: '#3f6f8f' },
  { from: 1960.33, to: 1995.85, name: 'Bombay, capital of Maharashtra', short: 'Maharashtra · Bombay', ruler: 'Government of Maharashtra; Bombay Municipal Corporation', color: '#7a3f6a' },
  { from: 1995.85, to: 9999,    name: 'Mumbai', short: 'Mumbai', ruler: 'Government of Maharashtra; Brihanmumbai Municipal Corporation', color: '#1f8fb8' }
];

/* Limits known from descriptions and old plans — positions approximate. */
window.WALLS = [
  { from: 1665, to: 1716, oval: [[18.9322, 72.8388], 0.12, 0.16], fill: true, label: 'Bombay Castle', minZ: 70 },
  { from: 1716, to: 1864, soft: true, fill: true, label: 'Fort walls (approx.)', minZ: 30,
    pts: [[18.9268, 72.8338], [18.9285, 72.8318], [18.9325, 72.8312], [18.9365, 72.8325], [18.9398, 72.8350], [18.9400, 72.8385], [18.9350, 72.8395], [18.9300, 72.8380], [18.9268, 72.8338]] }
];

/* Sea and tidal flats that were closed off or filled in. Shapes are approximate, drawn from descriptions and old charts of the
   seven islands over the present coast; `to` is the year the breach was closed or the reclamation finished.
   Mahim–Worli: embankments Parel–Mahim done by March 1711, Mahim–Worli by January 1712 (indianculture.gov.in, one source). Umarkhadi: filled
   “at the end of the seventeenth century” (TIFR Bombay pages), so c. 1700. Mazagaon–Parel 1800 and Eastern foreshore 1880 (Prince’s Dock) are estimates. */
window.LOST_LAKES = [
  { n: 'The Flats (Great Breach)', to: 1784, now: 'Mahalaxmi, Tardeo, Byculla and Lower Parel',
    pts: [[18.9760, 72.8085], [18.9830, 72.8105], [18.9900, 72.8135], [19.0000, 72.8200], [19.0060, 72.8280], [19.0000, 72.8325], [18.9880, 72.8320], [18.9780, 72.8325], [18.9680, 72.8315], [18.9600, 72.8260], [18.9585, 72.8190], [18.9630, 72.8140], [18.9700, 72.8120], [18.9745, 72.8085]] },
  { n: 'Mahim–Worli flats', to: 1712, now: 'Dadar, Prabhadevi and Matunga',
    pts: [[19.0120, 72.8220], [19.0200, 72.8270], [19.0260, 72.8340], [19.0240, 72.8430], [19.0160, 72.8460], [19.0080, 72.8420], [19.0060, 72.8320], [19.0080, 72.8250]] },
  { n: 'Umarkhadi inlet', to: 1700, now: 'Umarkhadi and Dongri',
    pts: [[18.9555, 72.8480], [18.9625, 72.8500], [18.9625, 72.8400], [18.9620, 72.8330], [18.9580, 72.8310], [18.9550, 72.8360]] },
  { n: 'Mazagaon–Parel inlet', to: 1800, now: 'Byculla East and Reay Road',
    pts: [[18.9750, 72.8530], [18.9900, 72.8580], [18.9900, 72.8460], [18.9860, 72.8380], [18.9780, 72.8360], [18.9760, 72.8430]] },
  { n: 'Colaba channels', to: 1838, now: 'Colaba Causeway',
    pts: [[18.9245, 72.8200], [18.9245, 72.8400], [18.9205, 72.8400], [18.9205, 72.8200]] },
  { n: 'Colaba channels', to: 1838, now: 'Colaba Causeway',
    pts: [[18.9125, 72.8120], [18.9125, 72.8300], [18.9095, 72.8300], [18.9095, 72.8120]] },
  { n: 'Eastern foreshore', to: 1880, now: 'Prince’s and Victoria docks',
    pts: [[18.9430, 72.8405], [18.9500, 72.8420], [18.9600, 72.8445], [18.9700, 72.8470], [18.9750, 72.8480], [18.9750, 72.8660], [18.9430, 72.8600]] },
  { n: 'Eastern foreshore (Mazagaon–Sewri)', to: 1912, now: 'the Port Trust lands to Sewri',
    pts: [[18.9750, 72.8480], [18.9850, 72.8500], [18.9980, 72.8530], [18.9980, 72.8700], [18.9750, 72.8660]] },
  { n: 'Mody Bay', to: 1918, now: 'Ballard Estate and Alexandra Dock',
    pts: [[18.9310, 72.8395], [18.9400, 72.8395], [18.9435, 72.8405], [18.9435, 72.8480], [18.9310, 72.8460]] },
  { n: 'Back Bay shore', to: 1929, now: 'Marine Drive and Churchgate',
    pts: [[18.9260, 72.8170], [18.9300, 72.8275], [18.9360, 72.8265], [18.9440, 72.8232], [18.9515, 72.8175], [18.9545, 72.8120], [18.9440, 72.8140], [18.9340, 72.8160]] },
  { n: 'Back Bay', to: 1972, now: 'Nariman Point and Cuffe Parade',
    pts: [[18.9300, 72.8160], [18.9305, 72.8262], [18.9250, 72.8245], [18.9180, 72.8215], [18.9110, 72.8185], [18.9050, 72.8160], [18.9030, 72.8100], [18.9150, 72.8120]] },
  { n: 'Mahim Creek marsh', to: 1977, now: 'Bandra Kurla Complex',
    pts: [[19.0520, 72.8460], [19.0600, 72.8520], [19.0700, 72.8620], [19.0720, 72.8760], [19.0640, 72.8800], [19.0560, 72.8700], [19.0500, 72.8560]] }
];

/* Real water bodies, canals and green areas that only exist from a known year. */
window.WATER_FROM = [[/Vihar Lake/i, 1860], [/Tulsi/i, 1879], [/Powai Lake/i, 1891], [/Ransai/i, 1981], [/Holding Pond|Seawoods|NRI Lake|Jewel|DPS Lake|Chanakya|Lake Homes|Lagoons/i, 1980]];
window.CANAL_FROM = [[/Central Nullah|^ganga$/i, 9999]];
window.GREEN_FROM = [[/Mumbai Naval Base/i, 1735], [/Willingdon/i, 1917], [/United Services Club|Defence Station Colaba/i, 1900], [/Shivaji Park/i, 1925],
  [/Bombay Presidency Golf/i, 1927], [/Juhu Aerodrome/i, 1928], [/Chhatrapati Shivaji Maharaj International/i, 1942], [/Navi Mumbai International/i, 2025.77],
  [/Kharghar Valley Golf|Central Park/i, 2010], [/Maharashtra Nature Park/i, 1994], [/Priyadarshini/i, 1985], [/Parsik/i, -1e9]];
