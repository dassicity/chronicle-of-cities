/* Delhi: map settings and dating rules. History-derived features (eras, the walls of the older cities, lost water) are in eras.js. */
window.CITY = {
  id: 'delhi', name: 'Delhi', sub: 'Chronicle of a City', title: 'Delhi — Chronicle of a City',
  about: 'The small building marks that spread across the map are a model of growth, not surveyed buildings: each neighbourhood fills outward from its founding date. The walls of the older cities (Lal Kot, Siri, Tughlaqabad, Jahanpanah, Firozabad, Dinpanah, Shahjahanabad), army routes and the former riverbank are drawn schematically from written descriptions and surviving stretches. The Yamuna is drawn on its present course. Roads and railway stretches without a documented opening date appear at an estimated date.',
  center: [28.6506, 77.2303],              // Chandni Chowk, Shahjahanabad
  kx: 97.7, ky: 110.9,                     // km per degree lon / lat at 28.63°N
  bbox: [76.82, 28.38, 77.50, 28.90],      // W, S, E, N
  now: 2026.99,

  // look: the year each palette is fully in; the map blends between them
  pal: [[1803, 'parchment'], [1830, 'colonial'], [1947, 'colonial'], [1962, 'midcent'], [1990, 'midcent'], [1997, 'modern']],
  darkFrom: 1993.5,

  // roads with a known date, by OSM name; everything else is estimated from distance to the centre
  roadRules: [
    [/^(Grand Trunk Road|G\.?T\.? Road|Mathura Road)$/i, 1545],   // Sher Shah's road, Agra–Delhi–Lahore
    [/^(Ring Road|Mahatma Gandhi (Marg|Road)( Bridge)?)$/i, 1955],   // the (inner) Ring Road, built through the 1950s
    [/^ITO Flyover$/i, 1982], [/^Hanuman Mandir Flyover$/i, 1996],   // I.P. Estate flyover; Hanuman Setu (PWD list)
    [/^(IIT|Chirag Delhi) Flyover$/i, 1992], [/Loni Road Flyover/i, 1991], [/^Shahdara Flyover$/i, 1999],
    [/^DND-KMP Expressway$/i, 2024.87], [/^DND KMP Expressway$/i, 2026.64],   // Delhi–Mumbai Expressway link: Mithapur–Faridabad 12 Nov 2024; DND–Mithapur 23 Aug 2026
    [/^DND|Delhi-Noida Direct/i, 2001.1],                           // DND Flyway, to the public 7 Feb 2001
    [/^(Bikaji Cama Place|Moti Bagh|Raja Garden|Savitri|Nehru Place|Okhla Estate Marg) Flyover$/i, 2001],
    [/^Ashram Flyover$/i, 2001.83],                                 // 30 Oct 2001 (extension to the DND 6 Mar 2023)
    [/^South Extension Flyover$/i, 2002], [/Noida-Greater Noida Expressway/i, 2002],
    [/^AIIMS Flyover$/i, 2003], [/^(Kalkaji|Khelgaon|Ch Brahm Prakash) Flyover$/i, 2004],
    [/^(Raj Nagar|Moti Nagar) Flyover$/i, 2005], [/^(Lajpat Nagar Flyover|Moolchand Underpass)$/i, 2006],
    [/Delhi-Gurugram Expressway|^Mahipalpur Flyover$/i, 2008.06],   // Delhi–Gurgaon Expressway, 23 Jan 2008
    [/^(Mangolpuri|Shaheed Captain Vikram Batra) Flyover$/i, 2008],  // Mangolpuri; Mukarba Chowk
    [/^(Nangloi|Munirka|Rao Tula Ram) Flyover$|^Bhera Enclave Underpass$/i, 2009],
    [/^(Naraina|Akshardham) Flyover$/i, 2010],                      // for the Commonwealth Games
    [/Baba Banda Singh Bahadur Setu/i, 2010.8],                     // Barapullah elevated road, phase 1, Oct 2010 (phase 3 to Mayur Vihar 29 Sep 2026)
    [/^Barapullah Road/i, 2018.57],                                 // phase 2 to INA, 28 Jul 2018
    [/Yamuna Expressway/i, 2012.6],                                 // 9 Aug 2012
    [/Hindon Elevated|Raj Nagar Extension Elevated/i, 2018.24],     // 30 Mar 2018
    [/Eastern Peripheral Expressway/i, 2018.4],                     // 27 May 2018
    [/^Delhi - Meerut Expressway$/i, 2018.4],                       // Nizamuddin–UP Gate 27 May 2018 (on to Dasna 1 Apr 2021)
    [/^Delhi-Meerut Expressway$/i, 2021.25],                        // UP Gate–Dasna, 1 Apr 2021
    [/^Rani Jhansi Flyover$/i, 2018.79], [/Signature Bridge/i, 2018.84],   // 16 Oct 2018; 4 Nov 2018
    [/Western Peripheral Expressway/i, 2018.88],                    // Kundli–Manesar, 19 Nov 2018
    [/Dwarka Expressway/i, 2024.19],                                // Haryana section 11 Mar 2024 (Delhi section 17 Aug 2025)
    [/Amritsar - Katra Expressway/i, 2024.85],                      // Haryana section in use from Nov 2024, inaugurated Jul 2026; not complete to Katra
    [/Urban Extension Road|^UER II$/i, 2025.63],                    // 17 Aug 2025
    [/Dehradun Expressway/i, 2025.92],                              // Akshardham–Baghpat opened 1 Dec 2025; whole road inaugurated 14 Apr 2026
    [/Flyover|Underpass|Elevated/i, 2005]                           // undated flyovers: most of Delhi's were built 1998–2010 (estimate)
  ],
  roadRings: [[2, 1650], [5, 1880], [9, 1950], [14, 1965], [22, 1985], [32, 2000], [Infinity, 2008]],
  dashedRoadsBefore: 1860,

  // opening year of the railway at a point (x = lon, y = lat). Diagrams refer to these exact years.
  railYear(x, y, name) {
    if (/RRTS/.test(name)) return y > 28.65 ? 2023.8 : 2026.14;        // Duhai depot spur, 20 Oct 2023; Sarai Kale Khan, 22 Feb 2026
    if (/Freight Corridor/.test(name)) return 2023.25;                 // Western DFC, Rewari–Dadri: first goods train 31 Mar 2023
    if (/Shamli/.test(name)) return 1907;                              // Shahdara–Saharanpur Light Railway (broad gauge since the 1970s)
    if (/Kalka/.test(name)) return 1891;                               // Delhi–Ambala–Kalka Railway
    if (/Ahmedabad/.test(name)) return 1873;                           // Rajputana State Railway, Delhi–Rewari, 14 Feb 1873
    if (/Mathura/.test(name)) return 1904;                             // Agra–Delhi chord
    if (/Iron Bridge/.test(name)) return 1866;                         // Yamuna bridge finished 1866 (public trains 1867)
    if (/Goods Avoiding/.test(name)) return y > 28.64 ? 1873 : 1975;   // joins the Rewari line at Naraina
    if (/Ring Railway/.test(name)) return y > 28.65 ? 1873 : x > 77.24 ? (y < 28.59 ? 1904 : 1924) : 1975;
    // the rest by position
    if (x >= 77.2495 && y >= 28.61 && x < 77.343 && y < 28.64 + (x - 77.25) * 0.36) return 1966;   // Ghaziabad–Tughlakabad line: second Yamuna bridge, Anand Vihar, Sahibabad
    if (x > 77.40 || (x >= 77.2495 && y > 28.63)) {                    // east of the Yamuna
      if (x < 77.263) return 1866;                                     // bridge approach
      if (x > 77.28 && x < 77.33 && y > 28.6745) return 1907;          // Shahdara–Shamli
      if (x > 77.436 && y > 28.646 && y > 28.6447 + (x - 77.4455) * 0.84) return 1867;   // Ghaziabad–Meerut (Delhi Railway)
      if (x > 77.4445 && y > 28.6446) return 1900;                     // Ghaziabad–Moradabad
      return 1864;                                                     // East Indian Railway to the east bank, 1 Aug 1864
    }
    if (y > 28.707 && x > 77.0) return 1891;                           // Azadpur, Badli, Narela
    if (x >= 77.2255 && y > 28.655) return 1866;                       // Delhi Junction, reached over the bridge
    if (x > 77.178 && x < 77.206 && y > 28.6662) return 1891;          // Subzi Mandi
    if (x > 77.148 && x <= 77.178 && y > 28.6755) return 1975;         // Delhi Avoiding Line, Daya Basti–Azadpur
    if (x < 77.173 && y > 28.667) return 1897;                         // Southern Punjab Railway to Rohtak
    if (x >= 77.2155 && x < 77.2205 && y < 28.6635 && y >= 28.645) return 1904;   // the chord's way in through Paharganj to Sadar Bazar
    if (x >= 77.2155 && y < 28.645 && y >= 28.59) return 1924;         // realigned along the Yamuna past the site of New Delhi station, 1924
    if (y < 28.59 && x > 77.17) return x >= 77.2535 ? 1904 : 1975;     // chord to Tughlakabad; Ring Railway (Delhi Avoiding Line), 2 Oct 1975
    return 1873;                                                       // Delhi–Rewari and the Farukhnagar salt branch
  },

  // metro: re = OSM name, from = construction starts, open = year or (lon, lat) => year; 9999 = not open
  metro: [
    { re: /Red Line/, line: 'Red', c: '#ff4040', from: 1998.75, open: x =>
        x > 77.321 ? 2019.18 :                     // Dilshad Garden–Shaheed Sthal, 8 Mar 2019
        x > 77.291 ? 2008.42 :                     // Shahdara–Dilshad Garden, 4 Jun 2008
        x > 77.22 ? 2002.98 :                      // Shahdara–Tis Hazari, 25 Dec 2002: the first metro
        x > 77.172 ? 2003.75 :                     // Tis Hazari–Inderlok, 3 Oct 2003
        2004.25 },                                 // Inderlok–Rithala, 31 Mar 2004
    { re: /Yellow Line/, line: 'Yellow', c: '#ffdf00', from: 1998.75, open: (x, y) =>
        y > 28.7215 ? 2015.86 :                    // Jahangirpuri–Samaypur Badli, 10 Nov 2015
        y > 28.693 ? 2009.09 :                     // Vishwavidyalaya–Jahangirpuri, 4 Feb 2009
        y > 28.6665 ? 2004.97 :                    // Vishwavidyalaya–Kashmere Gate, 20 Dec 2004
        y > 28.6215 ? 2005.5 :                     // Kashmere Gate–Central Secretariat, 3 Jul 2005
        x > 77.184 ? 2010.67 :                     // Central Secretariat–Qutab Minar, 3 Sep 2010
        2010.47 },                                 // Qutab Minar–Gurgaon (Millennium City Centre), 21 Jun 2010
    { re: /Blue Line/, line: 'Blue', c: '#4169e1', from: 1998.75, open: (x, y) =>
        x < 77.08 && y < 28.6135 ? (y < 28.576 ? 2010.83 : 2006.25) :   // Dwarka–Sector 9, 1 Apr 2006; on to Sector 21, 30 Oct 2010
        x <= 77.2262 ? 2005.99 :                   // Dwarka–Barakhamba Road, 31 Dec 2005
        x <= 77.2505 ? 2006.86 :                   // Barakhamba Road–Indraprastha, 11 Nov 2006
        x <= 77.2695 ? 2009.35 :                   // Indraprastha–Yamuna Bank, 10 May 2009
        y > 28.6255 && x < 77.36 ? (x > 77.3145 ? 2011.53 : 2010.01) :   // branch: Yamuna Bank–Anand Vihar 6 Jan 2010; on to Vaishali 14 Jul 2011
        x > 77.3572 ? 2019.18 :                    // Noida City Centre–Electronic City, 9 Mar 2019
        2009.86 },                                 // Yamuna Bank–Noida City Centre, 12 Nov 2009
    { re: /Green Line Branch/, line: 'Green', c: '#20b2aa', from: 2006, open: 2011.65 },   // Ashok Park Main–Kirti Nagar, 27 Aug 2011
    { re: /Green Line/, line: 'Green', c: '#20b2aa', from: 2006, open: x => x < 77.0305 ? 2018.48 : 2010.25 },   // Inderlok–Mundka 3 Apr 2010; on to Bahadurgarh 24 Jun 2018
    { re: /Violet Line/, line: 'Violet', c: '#7a55c7', from: 2006, open: (x, y) =>
        y > 28.6275 ? 2017.4 :                     // ITO–Kashmere Gate, 28 May 2017
        y > 28.616 ? (x > 77.235 ? 2015.43 : 2014.48) :   // Central Secretariat–Mandi House 26 Jun 2014; Mandi House–ITO 8 Jun 2015
        y > 28.529 ? 2010.75 :                     // Central Secretariat–Sarita Vihar, 3 Oct 2010
        y > 28.497 ? 2011.04 :                     // Sarita Vihar–Badarpur Border, 14 Jan 2011
        y > 28.3695 ? 2015.68 :                    // Badarpur Border–Escorts Mujesar (Faridabad), 6 Sep 2015
        2018.88 },                                 // on to Ballabhgarh, 19 Nov 2018
    { re: /Airport Express/, line: 'Airport Express', c: '#ff8c00', from: 2007.7, open: x => x < 77.061 ? 2023.71 : 2011.15 },   // New Delhi–Dwarka Sector 21, 23 Feb 2011; Yashobhoomi 17 Sep 2023
    { re: /Yamuna Vihar to Mukundpur/, line: 'Pink', c: '#fc8eac', from: 2019.99, open: 2026.18 },   // Phase 4, Majlis Park–Maujpur, 8 Mar 2026: the ring closes
    { re: /Pink Line/, line: 'Pink', c: '#fc8eac', from: 2011, open: (x, y) =>
        (x > 77.1835 && y > 28.728) || (x > 77.19 && x < 77.2565 && y > 28.703) ? 2026.18 :   // Phase 4, Majlis Park–Maujpur, 8 Mar 2026
        y > 28.6128 && x > 77.27 ? 2018.83 :       // Shiv Vihar–Trilokpuri Sanjay Lake, 31 Oct 2018
        x > 77.292 && y > 28.6035 ? 2021.59 :      // the Trilokpuri gap, 6 Aug 2021
        x > 77.2385 ? 2018.99 :                    // Lajpat Nagar–Mayur Vihar Pocket I, 31 Dec 2018
        y < 28.60 && x > 77.168 ? 2018.59 :        // South Campus–Lajpat Nagar, 6 Aug 2018
        2018.2 },                                  // Majlis Park–Durgabai Deshmukh South Campus, 14 Mar 2018
    { re: /R K Ashram Marg to Krishna Park/, line: 'Magenta', c: '#cc338b', from: 2019.99, open: (x, y) =>
        y > 28.68 ? 2026.18 : 2025.01 },           // Phase 4: Deepali Chowk–Majlis Park 8 Mar 2026; Janakpuri West–Krishna Park Extension 5 Jan 2025
    { re: /Magenta Line/, line: 'Magenta', c: '#cc338b', from: 2011, open: x => x > 77.258 ? 2017.98 : 2018.4 },   // Botanical Garden–Kalkaji Mandir 25 Dec 2017; on to Janakpuri West 28 May 2018
    { re: /Grey Line/, line: 'Grey', c: '#9aa0ad', from: 2011, open: x => x < 76.987 ? 2021.71 : 2019.76 },   // Dwarka–Najafgarh 4 Oct 2019; Dhansa Bus Stand 18 Sep 2021
    { re: /Rapid Metro/, line: 'Rapid Metro', c: '#33abe1', from: 2009.61, open: (x, y) => y > 28.483 ? 2013.87 : 2017.24 },   // Sikanderpur–Cyber City 14 Nov 2013; south to Sector 55–56, 31 Mar 2017
    { re: /^Aqua Line$/, line: 'Aqua', c: '#85d2dd', from: 2015.4, open: 2019.07 },   // Noida–Greater Noida, 25 Jan 2019
    { re: /RRTS/, line: 'Namo Bharat', c: '#f0631e', from: 2019.45, open: (x, y) =>
        x < 77.302 && y < 28.60 ? 2026.14 :        // Sarai Kale Khan–New Ashok Nagar, 22 Feb 2026 (with Meerut South–Modipuram)
        x < 77.3675 ? 2025.01 :                    // New Ashok Nagar–Sahibabad, 5 Jan 2025
        y > 28.7316 && (x > 77.477 || y < 28.732) ? 2024.18 :   // Duhai–Modinagar North, 6 Mar 2024
        2023.8 },                                  // Sahibabad–Duhai Depot, 20 Oct 2023
    { re: /^$/, line: 'links', c: '#8a8a8a', from: 1998.75, open: (x, y) =>   // depot and stabling links, dated with the line they serve
        y > 28.74 ? 2015.86 : y > 28.7275 ? 2026.18 : y > 28.70 ? 2018.2 :
        x < 77.0 ? 2018.48 : x < 77.102 && y > 28.6 ? 2010.25 :
        y < 28.44 ? (x < 77.2 ? 2017.24 : 2015.68) :
        x > 77.40 ? 2019.07 : x > 77.37 ? 2019.18 :
        y < 28.52 ? 2010.67 : y < 28.535 ? 2010.75 : y < 28.55 ? 2017.98 :
        y < 28.60 ? 2018.2 : x > 77.25 ? 2009.35 : y > 28.68 ? 2018.2 : 2005.99 }
  ],

  // when the surveyed outlines may be drawn: the Union Territory took this shape on 1 Nov 1956
  boundaries: { city: { from: 1956.83 }, near: { from: 1976, label: true, suffix: '' } },

  // background growth: [km from growthCenter, year built up]
  growthCenter: [28.6506, 77.2303],        // Shahjahanabad: the ground south of its walls stayed open until New Delhi
  growthNear: true,
  rad: [[0, 1650], [1.3, 1800], [2.2, 1908], [4, 1930], [7, 1953], [12, 1975], [16, 1992], [19.5, 2034]],

  runwayYear: (x, y) => x > 77.30 ? 1965 : x > 77.18 ? 1929 :        // Hindon air base 1965; Safdarjung (Willingdon) 1929
    y > 28.70 ? 2017.16 :                                             // Rohini heliport, 28 Feb 2017
    y > 28.553 ? 1943 :                                               // Palam: the two northern runways (RAF, 1943)
    y - (28.5377 + (77.1095 - x) * 0.2159) < 0.0013 ? 2023.53 : 2008.73,   // fourth runway 14 Jul 2023; third runway 25 Sep 2008

  // timeline scale: [year, position 0..1] between the first junction and now
  tb: [[1000, .03], [1192, .07], [1526, .17], [1648, .20], [1800, .30], [1900, .48], [1947, .61], [2000, .80]],
  yearLabels: [400, 1192, 1300, 1400, 1526, 1648, 1700, 1750, 1800, 1820, 1840, 1860, 1880, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2005, 2010, 2015, 2020, 2025]
};
