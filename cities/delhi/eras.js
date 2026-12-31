/* Periods of rule, plus features drawn from written descriptions rather than survey. Coordinates are [lat, lon]. */
window.ERAS = [
  { from: 0,       to: 736,     name: 'Before Dhillika', short: 'Early settlements', ruler: 'Villages on the Yamuna and the Ridge; the Indraprastha of tradition; Mauryan, Kushan and Gupta finds', color: '#7a6a3a' },
  { from: 736,     to: 1152,    name: 'The Tomaras · Dhillika', short: 'Tomaras', ruler: 'Tomara Rajputs, by tradition from 736 — Anangpal II builds Lal Kot, c. 1052', color: '#8c6d2f' },
  { from: 1152,    to: 1192,    name: 'The Chauhans', short: 'Chauhans', ruler: 'Chahamanas of Ajmer — Vigraharaja IV, Prithviraj III', color: '#a0522d' },
  { from: 1192,    to: 1206.48, name: 'The Ghurid conquest', short: 'Ghurids', ruler: 'Muhammad of Ghor; Qutb ud-Din Aibak as his governor', color: '#4f7a5a' },
  { from: 1206.48, to: 1290.45, name: 'Delhi Sultanate · Mamluks', short: 'Mamluks', ruler: 'Aibak, Iltutmish, Razia, Balban', color: '#2e7d5b' },
  { from: 1290.45, to: 1320.68, name: 'Delhi Sultanate · Khaljis', short: 'Khaljis', ruler: 'Jalal ud-Din and Alauddin Khalji — the city of Siri', color: '#3f7a3f' },
  { from: 1320.68, to: 1414.4,  name: 'Delhi Sultanate · Tughlaqs', short: 'Tughlaqs', ruler: 'Ghiyas ud-Din, Muhammad and Firoz Shah Tughlaq; Timur’s sack, 1398', color: '#5a7a2e' },
  { from: 1414.4,  to: 1451.3,  name: 'Delhi Sultanate · Sayyids', short: 'Sayyids', ruler: 'Khizr Khan and his successors', color: '#6f7a3a' },
  { from: 1451.3,  to: 1526.3,  name: 'Delhi Sultanate · Lodis', short: 'Lodis', ruler: 'Bahlul, Sikandar and Ibrahim Lodi', color: '#4a6f6f' },
  { from: 1526.3,  to: 1540.38, name: 'The first Mughals', short: 'Babur · Humayun', ruler: 'Babur, then Humayun — Dinpanah', color: '#2f6f8f' },
  { from: 1540.38, to: 1555.56, name: 'The Sur interlude', short: 'Surs', ruler: 'Sher Shah Suri and his heirs — Shergarh', color: '#7a5a8c' },
  { from: 1555.56, to: 1648.3,  name: 'Mughal empire · court at Agra and Lahore', short: 'Mughals', ruler: 'Humayun restored; Akbar, Jahangir, Shah Jahan', color: '#2f6f8f' },
  { from: 1648.3,  to: 1739.2,  name: 'Shahjahanabad · Mughal capital', short: 'Shahjahanabad', ruler: 'Shah Jahan, Aurangzeb and the later Mughals', color: '#1f5f9f' },
  { from: 1739.2,  to: 1803.7,  name: 'The broken empire', short: 'Invasions · Marathas', ruler: 'Mughal emperors under Persian, Afghan, Jat, Rohilla and Maratha power', color: '#8c5a2f' },
  { from: 1803.7,  to: 1857.36, name: 'Company Delhi', short: 'Company Residency', ruler: 'East India Company Residents; the Mughal king a pensioner in the fort', color: '#b8862c' },
  { from: 1857.36, to: 1857.72, name: 'The rebel capital', short: '1857', ruler: 'Bahadur Shah Zafar and the rebel sepoys', color: '#b23b2e' },
  { from: 1857.72, to: 1911.95, name: 'British Delhi · Punjab province', short: 'British Delhi', ruler: 'The Crown from 1858 — Commissioners of the Delhi Division', color: '#8c3b3b' },
  { from: 1911.95, to: 1947.62, name: 'Imperial capital · New Delhi', short: 'Capital of the Raj', ruler: 'Viceroys of India; Chief Commissioner’s Province of Delhi', color: '#a02c2c' },
  { from: 1947.62, to: 1956.83, name: 'Capital of independent India', short: 'After partition', ruler: 'Union capital; a Part C state with its own ministry, 1952–56', color: '#3f6f8f' },
  { from: 1956.83, to: 1993.92, name: 'Union Territory of Delhi', short: 'Union Territory', ruler: 'Centrally administered — Municipal Corporation 1958, Metropolitan Council 1966', color: '#4f6f5a' },
  { from: 1993.92, to: 2013.99, name: 'National Capital Territory', short: 'NCT · BJP, Congress', ruler: 'Elected assembly — BJP 1993–98, Congress under Sheila Dikshit 1998–2013', color: '#1f8fb8' },
  { from: 2013.99, to: 2025.14, name: 'The Aam Aadmi Party years', short: 'AAP', ruler: 'AAP governments — Arvind Kejriwal, then Atishi; President’s Rule 2014–15', color: '#2a5fb0' },
  { from: 2025.14, to: 9999,    name: 'After the 2025 election', short: '2025 –', ruler: 'BJP government — Rekha Gupta, sworn in 20 Feb 2025', color: '#c8791e' }
];

/* The older cities of Delhi and their walls, from descriptions and surviving stretches — positions approximate. */
window.WALLS = [
  { from: 1052, to: 1330, oval: [[28.5235, 77.1835], 1.25, 1.0], fill: true, label: 'Lal Kot · Qila Rai Pithora (approx.)', minZ: 18 },
  { from: 1303, to: 1545, oval: [[28.5520, 77.2215], 0.85, 0.75], fill: true, label: 'Siri (approx.)', minZ: 18 },
  { from: 1321, to: 1400, oval: [[28.5135, 77.2610], 1.5, 0.95], fill: true, label: 'Tughlaqabad', minZ: 18 },
  { from: 1327, to: 1400, soft: true, fill: true, label: 'Jahanpanah (approx.)', minZ: 20,
    pts: [[28.5440, 77.2260], [28.5460, 77.2130], [28.5400, 77.1990], [28.5330, 77.1900], [28.5290, 77.1950], [28.5300, 77.2080], [28.5330, 77.2200], [28.5390, 77.2280]] },
  { from: 1354, to: 1545, oval: [[28.6355, 77.2432], 0.45, 0.6], fill: true, label: 'Firozabad (approx.)', minZ: 24 },
  { from: 1533, to: 1650, oval: [[28.6095, 77.2437], 0.3, 0.42], fill: true, label: 'Dinpanah · Purana Qila', minZ: 24 },
  { from: 1648, to: 1870, label: 'Walls of Shahjahanabad (approx.)', minZ: 26,
    pts: [[28.6668, 77.2290], [28.6668, 77.2218], [28.6615, 77.2152], [28.6570, 77.2135], [28.6500, 77.2160], [28.6445, 77.2205], [28.6410, 77.2315], [28.6410, 77.2405], [28.6465, 77.2455], [28.6560, 77.2450], [28.6615, 77.2425], [28.6645, 77.2365], [28.6668, 77.2290]] },
  { from: 1870, to: 1930, soft: true, label: 'Old Delhi within its former walls', minZ: 26,
    pts: [[28.6668, 77.2290], [28.6668, 77.2218], [28.6615, 77.2152], [28.6570, 77.2135], [28.6500, 77.2160], [28.6445, 77.2205], [28.6410, 77.2315], [28.6410, 77.2405], [28.6465, 77.2455], [28.6560, 77.2450], [28.6615, 77.2425], [28.6645, 77.2365], [28.6668, 77.2290]] }
];

/* Water that is no longer there. Ovals: r = [east-west, north-south] half-widths in km. Polygons: pts. */
window.LOST_LAKES = [
  // the old channel under the fort walls, from Salimgarh south; its east side lies inside the present river so the two read as one
  { n: 'Old bank of the Yamuna (approx.)', to: 1900, now: 'Ring Road, Raj Ghat and Vijay Ghat',
    pts: [[28.6680, 77.2362], [28.6640, 77.2402], [28.6610, 77.2430], [28.6580, 77.2443], [28.6545, 77.2452], [28.6505, 77.2458], [28.6465, 77.2466], [28.6425, 77.2476], [28.6385, 77.2492], [28.6345, 77.2512], [28.6300, 77.2542],
          [28.6300, 77.2575], [28.6345, 77.2598], [28.6385, 77.2618], [28.6430, 77.2632], [28.6480, 77.2638], [28.6530, 77.2618], [28.6570, 77.2585], [28.6600, 77.2550], [28.6625, 77.2500], [28.6650, 77.2440], [28.6685, 77.2385]] }
];

/* Lakes, parks, airports and canals that did not always exist: [regex on the OSM name, year]. */
window.WATER_FROM = [
  [/Badkhal/i, 1947],                        // dammed just after independence (dry since about 2009)
  [/Sanjay Lake/i, 1982],                    // dug by the DDA in the 1970s, opened 1982
  [/Neeli Jheel|Bhati Mines/i, 1991]         // flooded quarry pits; Bhati was added to the sanctuary in 1991
];
window.GREEN_FROM = [
  [/Lines$|^Kirby Place$|Cariappa Parade Ground/i, 1914],   // Delhi Cantonment, established 1914
  [/Roshanara Bagh/i, 1650], [/Shalimar Bagh/i, 1653],      // Mughal gardens
  [/Safdarjung's Tomb/i, 1754], [/Coronation Park/i, 1911],
  [/^Delhi Golf Course$/i, 1931],            // the Lodhi Golf Club's course, laid out in the early 1930s
  [/Lodhi Gardens/i, 1936],                  // Lady Willingdon Park, 9 Apr 1936
  [/^Raj Ghat$/i, 1948], [/Buddha Jayanti Park/i, 1964], [/^Nehru Park$/i, 1969],
  [/Sanjay Lake Park/i, 1982], [/Mehrauli Archaeological Park/i, 1997],
  [/DLF Golf/i, 1999], [/Garden of Five Senses/i, 2003], [/Indraprastha Park/i, 2004],
  [/Bharat Vandana Park/i, 2019.96],         // under construction since 18 Dec 2019; not yet open to the public
  [/Safdarjung Airport/i, 1929],             // Willingdon Airfield
  [/Palam AFS|Indira Gandhi International/i, 1943],   // RAF Palam; the civil airport moved here in 1962
  [/Hindon Airport/i, 1965]                  // Hindon air base
];
window.CANAL_FROM = [
  [/Minor|Distributary|Harewali|Dariyapur Canal/i, 1819],   // channels of the Western Yamuna Canal system: not before the canal
  [/Western Yamuna Canal/i, 1819],           // Delhi Branch, 1819, on the line of Shah Jahan's dried-up canal of about 1640
  [/Agra Canal/i, 1874],                     // with the Okhla weir
  [/Gurgaon Canal/i, 1967]
];
