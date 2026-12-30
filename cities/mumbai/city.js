/* Mumbai: map settings and dating rules. History-derived features (eras, the fort, the old tidal flats) are in eras.js. */
window.CITY = {
  id: 'mumbai', name: 'Mumbai', sub: 'Chronicle of a City', title: 'Mumbai — Chronicle of a City',
  about: 'The small building marks that spread across the map are a model of growth, not surveyed buildings: each neighbourhood fills outward from its founding date. The coast is the present coast; the tidal flats and bays that once separated the seven islands, and the sea later reclaimed, are drawn over it as approximate shapes until the year they were closed or filled. Fleet and army routes and the fort walls are drawn schematically from written descriptions. Roads and railway stretches without a documented opening date appear at an estimated date.',
  center: [18.9322, 72.8370],              // Bombay Castle and the Fort
  kx: 105.2, ky: 110.9,                    // km per degree lon / lat at 19.07°N
  bbox: [72.74, 18.85, 73.12, 19.32],      // W, S, E, N
  now: 2026.99,

  // look: the year each palette is fully in; the map blends between them
  pal: [[1665, 'parchment'], [1720, 'colonial'], [1947, 'colonial'], [1962, 'midcent'], [1990, 'midcent'], [1997, 'modern']],
  darkFrom: 1993.5,

  // roads with a known date, by OSM name; everything else is estimated from distance to the centre
  roadRules: [
    [/Lala Lajpatrai Marg/i, 1784],                               // Hornby Vellard
    [/Sion Circle$|^Agra R/i, 1805], [/Lal Bahadur Shastri|LBS Marg/i, 1805],   // Sion (Duncan) Causeway and the Agra road
    [/Mahim Causeway|Lady Jamshedji/i, 1845],
    [/Dadabhai Naoroji|Mahatma Gandhi Road/i, 1864],              // laid out when the fort walls came down
    [/Babasaheb Ambedkar Marg/i, 1840], [/Jeejabai Bhosale|Jamshetji Jeejeebhoy|J\.J\. Road/i, 1840],
    [/Hughes Road|Spatkar|Saptkar/i, 1908], [/Purandare|Chowpatty Sea Face/i, 1915],
    [/Senapati Bapat|Tulsi Pipe/i, 1879],
    [/Swami Vivekanand Road/i, 1850], [/Ghodbund[ae]r/i, 1850], [/Old Pune Road|Mumbai - Pune Road|Old National Highway/i, 1830],
    [/Annie Besant|Worli Sea Face|Khan Abdul Gaffar/i, 1925], [/Gokhale Road|Kelkar Marg|Tilak Road|Tilak Bridge|Kidwai/i, 1925],
    [/^Marine Drive$/i, 1940], [/Madame Cama|Walchand Hirachand|D'? ?Mello/i, 1920],
    [/Western Express Highway|Western Expressway/i, 1964], [/Eastern Express|Eastern Expressway/i, 1962],
    [/Sion.Panvel|Mumbai - Panvel|^Vashi Bridge/i, 1973], [/Thane Belapur/i, 1970], [/Sewri-Chembur|Ghatkopar - Mankhurd/i, 1975],
    [/Bandra Kurla Complex|BKC Flyover|Sion Bandra Link/i, 1990], [/Kemps Corner/i, 1965],
    [/Jogeshwari.Vik/i, 1994], [/New Vashi Bridge/i, 1997], [/Mulund.Airoli|Airoli/i, 1999], [/Palm Beach/i, 2000],
    [/Goregaon.*Link|Mulund-Goregaon/i, 1990], [/JNPT|Amra Marg|Uran/i, 1989],
    [/Mumbai - Pune Expressway/i, 2002.25], [/J\. ?J\. Flyover/i, 2002.3],
    [/Rajiv Gandhi Sea Link|Bandra Worli Sea Link/i, 2009.5], [/Lalbaug Flyover/i, 2011.5],
    [/Eastern Freeway/i, 2013.45], [/Sahar Elevated/i, 2014.12], [/Santa Cruz . Chembur|SCLR/i, 2014.3],
    [/Mumbra.*Bypass/i, 2000], [/BKC - Sealink|BKC - SCLR/i, 2019],
    [/Atal Setu|Trans Harbour Link/i, 2024.03], [/Coastal Road|Western Freeway/i, 2024.2],
    [/Navi Mumbai International Airport Road|Ulwe Flyover|Targhar/i, 2025.77]
  ],
  roadRings: [[2, 1720], [5, 1840], [10, 1900], [18, 1940], [28, 1970], [38, 1990], [Infinity, 2000]],
  dashedRoadsBefore: 1800,

  // opening year of the railway at a point (x = lon, y = lat). Diagrams refer to these exact years.
  railYear(x, y, name) {
    if (/Freight Corridor/.test(name)) return 2026.69;           // Western Dedicated Freight Corridor to JNPT, Sep 2026
    if (/JNPT|vmap/.test(name)) return 1989;                     // port line to Nhava Sheva
    if (/Konkan/.test(name)) return 1966;                        // Panvel–Apta, on the Diva–Panvel line
    if (/Vasai Road-Roha/.test(name)) return y > 19.19 ? 1983 : 1964;   // Vasai Road–Diva 1983; Diva–Panvel 1964
    if (/Uran/.test(name)) return y > 18.95 ? 2018 : 2024;       // to Kharkopar Nov 2018; on to Uran Jan 2024
    if (/Trans-Harbour/.test(name)) return 2004;                 // Thane–Vashi, 9 Nov 2004
    if (/Parsik|Thane Bypass/.test(name)) return 1916;           // Parsik tunnel
    if (/Harbour/.test(name)) {
      if (x > 72.99) return y > 19.045 ? 1992 : x < 73.045 ? 1993 : 1998;   // Vashi 1992; Nerul and Belapur 1993; Panvel 1998
      if (x > 72.932) return 1992;                               // Mankhurd–Vashi over Thane Creek, 9 May 1992
      if (x > 72.9006) return 1951;                              // Chembur–Mankhurd
      if (x > 72.882 && y > 19.04) return 1924;                  // Kurla–Chembur, passengers from 1924
      if (y > 19.121) return 2018;                               // Andheri–Goregaon, 29 Mar 2018
      if (x < 72.855 && y > 19.0) return 1925;                   // Wadala–Mahim link to the western line
      if (y < 18.977) return 1925;                               // elevated extension Reay Road–Victoria Terminus
      return 1910;                                               // Kurla–Reay Road, 12 Dec 1910
    }
    if (/Wadala/.test(name)) return 1910;
    if (/Western|Delhi/.test(name)) return y < 18.9457 ? 1870 : y < 18.9638 ? 1867 : 1864;   // BB&CI to Grant Road 1864; Back Bay (Marine Lines) 1867; Churchgate 10 Jan 1870
    if (/Central|Pune/.test(name)) return x > 72.981 ? 1854 : 1853;     // Bori Bunder–Thane 16 Apr 1853; on to Kalyan 1 May 1854
    if (x > 73.0) return y > 19.2 ? 1983 : y > 19.18 ? 1854 : y < 18.95 ? 2024 : 1964;
    if (y > 19.23) return 1983;                                  // Vasai Road–Diva
    return 1915;                                                 // Bombay Port Trust Railway, Wadala–Ballard Pier
  },

  // metro: re = OSM name, from = construction starts, open = year or (lon, lat) => year; 9999 = not open
  metro: [
    { re: /Navi Mumbai Metro/, line: 'Navi Mumbai 1', c: '#b04fd0', from: 2011.4, open: 2023.88 },          // Belapur–Pendhar, 17 Nov 2023
    { re: /^Mumbai Metro Line 1/, line: 'Blue 1', c: '#3d8bff', from: 2008.1, open: 2014.44 },             // Versova–Ghatkopar, 8 Jun 2014
    { re: /Monorail/, line: 'Monorail', c: '#e86aa6', from: 2009, open: x => x >= 72.8735 ? 2014.09 : 2019.17 },   // Chembur–Wadala Depot 2 Feb 2014; on to Jacob Circle 3 Mar 2019 (suspended since 20 Sep 2025)
    { re: /Line-2\)|^Line 2$/, line: 'Yellow 2', c: '#f5d000', from: 2016.9, open: (x, y) =>
        y < 19.08 ? (y < 19.06 && x > 72.889 ? 2026.27 : 9999) :   // 2B Diamond Garden–Mandale, 7 Apr 2026
        y > 19.201 ? 2022.25 : 2023.05 },          // 2A Dahisar East–Dahanukarwadi 2 Apr 2022; on to Andheri West 19 Jan 2023
    { re: /^Line 7$/, line: 'Red 7', c: '#e0443a', from: 2016.6, open: (x, y) => y > 19.161 ? 2022.25 : 2023.05 },   // Dahisar East–Aarey 2 Apr 2022; to Gundavali 19 Jan 2023
    { re: /^Line 7A$/, line: 'Red 7A', c: '#e0443a', from: 2020, open: 9999 },
    { re: /^Line 9$/, line: 'Red 9', c: '#e0443a', from: 2019.7, open: 2026.27 },                              // Dahisar East–Kashigaon, 7 Apr 2026
    { re: /Line.3/, line: 'Aqua 3', c: '#22c3c9', from: 2016.8, open: (x, y) =>
        y > 19.059 ? 2024.76 :                     // Aarey JVLR–BKC, 5 Oct 2024
        y > 18.9975 ? 2025.36 :                    // BKC–Acharya Atre Chowk, 9 May 2025
        2025.77 },                                 // on to Cuffe Parade, 8 Oct 2025: the line is complete
    { re: /^$/, line: 'links', c: '#8a8a8a', from: 2016, open: (x, y) => y > 19.19 ? 2022.25 : y > 19.125 ? 2014.44 : 2023.05 }
  ],

  // when the surveyed outlines may be drawn: Greater Bombay reached Dahisar and Mulund in 1957
  boundaries: { city: { from: 1957 }, near: { from: 1992, label: true, suffix: '' } },

  // background growth: [km from growthCenter, year built up]
  growthCenter: [18.9500, 72.8300],
  growthNear: false,
  rad: [[0, 1670], [1.5, 1760], [3, 1840], [6, 1885], [10, 1925], [16, 1950], [24, 1975], [32, 1995], [40, 2015], [46, 2034]],

  runwayYear: (x, y) => x > 73.0 ? 2025.77 : x < 72.846 ? 1928 : 1942,   // Navi Mumbai 2025; Juhu 1928; Santacruz 1942

  // timeline scale: [year, position 0..1] between the first junction and now
  tb: [[1534, .05], [1661, .09], [1800, .21], [1900, .45], [1947, .59], [2000, .79]],
  yearLabels: [500, 1000, 1300, 1534, 1661, 1700, 1740, 1780, 1800, 1820, 1840, 1860, 1880, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2005, 2010, 2015, 2020, 2025]
};
