/* Kolkata: map settings and dating rules. History-derived features (eras, old limits, lost water) are in eras.js. */
window.CITY = {
  id: 'kolkata', name: 'Kolkata', sub: 'Chronicle of a City', title: 'Kolkata — Chronicle of a City',
  about: 'The small building marks that spread across the map are a model of growth, not surveyed buildings: each neighbourhood fills outward from its founding date. Army and fleet routes, the Maratha Ditch, the old fort and the 19th-century town limits are drawn schematically from written descriptions. The river is drawn on its present course. Roads and railway stretches without a documented opening date appear at an estimated date.',
  center: [22.5726, 88.3490],              // Lal Dighi / B.B.D. Bagh, the old Kalikata
  kx: 102.8, ky: 110.9,                    // km per degree lon / lat at 22.6°N
  bbox: [88.17, 22.40, 88.56, 22.79],      // W, S, E, N
  now: 2026.99,

  // look: the year each palette is fully in; the map blends between them
  pal: [[1757, 'parchment'], [1785, 'colonial'], [1947, 'colonial'], [1962, 'midcent'], [1990, 'midcent'], [1997, 'modern']],
  darkFrom: 1993.5,

  // roads with a known date, by OSM name; everything else is estimated from distance to the centre
  roadRules: [
    [/^(Grand Trunk Road|G\. T\. Road)$/i, 1650], [/^Old Delhi Road$/i, 1650],
    [/Chowringhee|Jawaharlal Nehru Road/i, 1700],              // the old pilgrim road to Kalighat
    [/Shyama Prasad Mukherjee Road|Ashutosh Mukhe|Deshapran Sashmal/i, 1700],
    [/^Park Street$/i, 1767], [/Jessor/i, 1780], [/Diamond Harbour Road/i, 1780],
    [/Acharya Jagadish Chandra Bose Road|AJC Bose Road|Acharya Prafulla Chandra/i, 1799],   // Circular Road, on the filled Maratha Ditch
    [/Barrackpore Trunk Road/i, 1805], [/Bidhan Sarani/i, 1826], [/Strand Road/i, 1828],
    [/Mahatma Gandhi Road/i, 1892], [/Chittaranjan Avenue|Girish Avenue|Jatinda Mohan|Bupendra Bose/i, 1926],
    [/Vivekananda Road/i, 1928], [/Rash Behari Avenue|Gariahat Road|Syed Amir Ali/i, 1930],
    [/Vivekananda Setu/i, 1932], [/Howrah Bridge|Rabindra Setu/i, 1943.1],
    [/Kazi Nazrul Islam Avenue/i, 1962], [/Salt Lake Bypass|Bidhan ?nagar Road/i, 1972],
    [/Eastern Metropolitan Bypass$|^EM Bypass$/i, 1982], [/Basanti Highway|bantala/i, 1990],
    [/Vidyasagar Flyover/i, 1992.78], [/Kona Expressway/i, 2001], [/Durgapur Expressway/i, 1995], [/Kalyani/i, 1996],
    [/Gariahat Flyover/i, 2002], [/Acharya Jagadish Chandra Bose Flyover/i, 2003],
    [/Biswa Bangla|New Town Road|Chinar Park/i, 2005], [/Belghoria Expressway/i, 2008],
    [/Ultadanga Flyover/i, 2011], [/Kestopur-Baguiati/i, 2015], [/Maa Flyover|Parama/i, 2015.77],
    [/Majherhat Flyover/i, 2020.92]
  ],
  roadRings: [[2.5, 1790], [5, 1860], [9, 1930], [14, 1965], [22, 1990], [Infinity, 2000]],
  dashedRoadsBefore: 1800,

  // opening year of the railway at a point (x = lon, y = lat). Diagrams refer to these exact years.
  railYear(x, y, name) {
    if (/Circular/.test(name)) return x >= 88.36 ? 1862 : y < 22.535 ? 1890 : 1984;
    if (/Howrah - Delhi/.test(name)) return 1854;              // East Indian Railway, Howrah–Hooghly, 15 Aug 1854
    if (/Canning/.test(name)) return 1862;
    if (/Namkhana/.test(name)) return y < 22.44 ? 1883 : 1862; // Sealdah–Sonarpur 1862; Diamond Harbour branch 1883
    if (/Chennai|Mumbai/.test(name)) return 1900;              // Bengal Nagpur Railway
    if (/Chord link|Dankuni - Sealdah|Sealdah - Dankuni/.test(name)) return 1932;   // over the Bally (Willingdon) bridge
    if (/Seoraphuli/.test(name)) return 1885;
    if (/Hasnabad/.test(name)) return 1962;
    if (/Budge Budge/.test(name)) return 1890;
    if (/Chord Line|Saktigarh/.test(name)) return 1917;        // Howrah–Bardhaman chord
    if (/Bangaon/.test(name)) return 1884;
    const west = y > 22.565 ? x < 88.352 : x < 88.32;          // which bank of the Hooghly
    if (west) {
      if (y > 22.74) return x < 88.30 ? 1917 : 1854;
      if (x < 88.285 && y > 22.592 && y < 22.66) return 2000;  // Howrah–Amta (broad gauge)
      if (y > 22.648 && x > 88.296 && x < 88.334) return 1932; // Dankuni–Bally link
      if (y > 22.60 && x < 88.328) return 1917;               // the chord leaves the main line at Liluah
      if (x < 88.30 && y < 22.60) return 1900;
      if (x < 88.32 && y < 22.575) return 1900;                // Shalimar branch
      return 1854;
    }
    if (x > 88.405 && y > 22.62) return 1884;                  // Dum Dum–Barasat–Bongaon
    return 1862;                                               // Eastern Bengal Railway from Sealdah
  },

  // metro: re = OSM name, from = construction starts, open = year or (lon, lat) => year; 9999 = not open
  metro: [
    { re: /North-South|Blue Line/, line: 'Blue', c: '#3d8bff', from: 1972.99, open: (x, y) =>
        y > 22.6405 ? 2021.14 :                    // Noapara–Dakshineswar, 22 Feb 2021
        y > 22.6205 ? 2013.52 :                    // Dum Dum–Noapara, 10 Jul 2013
        y > 22.606 ? 1984.86 :                     // Dum Dum–Belgachia, 12 Nov 1984
        y > 22.6014 ? 1994.62 :                    // Belgachia–Shyambazar, 13 Aug 1994
        y > 22.587 ? 1995.13 :                     // Shyambazar–Girish Park, 19 Feb 1995
        y > 22.5725 ? 1995.74 :                    // Girish Park–Central, 27 Sep 1995: the line is complete
        y > 22.567 ? 1995.13 :                     // Chandni Chowk–Central, 19 Feb 1995
        y > 22.5637 ? 1994.75 :                    // Esplanade–Chandni Chowk, 2 Oct 1994
        y > 22.533 ? 1984.81 :                     // Esplanade–Bhowanipore, 24 Oct 1984: India's first metro
        y > 22.494 ? 1986.32 :                     // Bhowanipore–Tollygunge, 29 Apr 1986
        x < 88.3805 ? 2009.64 : 2010.77 },         // to Kavi Nazrul (Garia Bazar) Aug 2009; on to New Garia Oct 2010
    { re: /East-West/, line: 'Green', c: '#22b455', from: 2009.1, open: x =>
        x > 88.4015 ? 2020.12 :                    // Sector V–Salt Lake Stadium, 13 Feb 2020
        x > 88.389 ? 2020.76 :                     // to Phoolbagan, 4 Oct 2020
        x > 88.3695 ? 2022.53 :                    // to Sealdah, 14 Jul 2022
        x > 88.3525 ? 2025.64 :                    // Sealdah–Esplanade, 22 Aug 2025: the line is complete
        2024.2 },                                  // Howrah Maidan–Esplanade under the Hooghly, 15 Mar 2024
    { re: /Joka-Esplanade/, line: 'Purple', c: '#b04fd0', from: 2011, open: (x, y) => y > 22.5085 ? 2024.2 : 2022.99 },
    { re: /New Garia - Airport/, line: 'Orange', c: '#ff8a2a', from: 2011, open: (x, y) => y > 22.516 ? 2025.64 : 2024.2 },
    { re: /Noapara-Barasat/, line: 'Yellow', c: '#f5d000', from: 2011, open: 2025.64 }
  ],

  // when the surveyed outlines may be drawn: the Corporation took roughly this shape in 1984
  boundaries: { city: { from: 1984 }, near: { from: 1984, label: true, suffix: '' } },

  // background growth: [km from growthCenter, year built up]
  growthCenter: [22.5726, 88.3600],
  growthNear: true,
  rad: [[0, 1700], [1.5, 1790], [3, 1850], [5, 1900], [8, 1940], [12, 1970], [17, 1995], [22, 2015], [26, 2034]],

  runwayYear: (x, y) => y > 22.72 ? 1942 : y < 22.52 ? 1942 : 1924,   // Barrackpore and Behala wartime strips; Dum Dum 1924

  // timeline scale: [year, position 0..1] between the first junction and now
  tb: [[1690, .05], [1756, .11], [1800, .22], [1900, .46], [1947, .60], [2000, .80]],
  yearLabels: [1500, 1600, 1690, 1720, 1756, 1770, 1785, 1800, 1820, 1840, 1860, 1880, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2005, 2010, 2015, 2020, 2025]
};
