/* Periods of rule, plus features drawn from written descriptions rather than survey. Coordinates are [lat, lon]. */
window.ERAS = [
  { from: 0,       to: 1624.33,  name: 'Lenapehoking', short: 'Lenape', ruler: 'The Lenape — Manahatta, Canarsee, Rockaway, Hackensack and other communities', color: '#5a7a3a' },
  { from: 1624.33,  to: 1664.68, name: 'New Netherland', short: 'Dutch', ruler: 'Dutch West India Company — New Amsterdam; Peter Stuyvesant from 1647', color: '#c8791e' },
  { from: 1664.68, to: 1673.6, name: 'The Duke of York’s town', short: 'Duke’s York', ruler: 'English proprietary colony under James, Duke of York', color: '#8c3b3b' },
  { from: 1673.6, to: 1674.86, name: 'New Orange', short: 'New Orange', ruler: 'Recaptured by a Dutch fleet for fifteen months', color: '#d08a30' },
  { from: 1674.86, to: 1776.52, name: 'Province of New York', short: 'English province', ruler: 'Governors for the Duke of York until he became king in 1685, then for the Crown', color: '#a02c2c' },
  { from: 1776.52, to: 1776.7, name: 'Washington’s city', short: '1776', ruler: 'Independent New York, held by the Continental Army', color: '#3f6f8f' },
  { from: 1776.7, to: 1783.9,  name: 'British headquarters', short: 'Occupied', ruler: 'British military command in North America', color: '#b23b2e' },
  { from: 1783.9,  to: 1790.61, name: 'Capital of the United States', short: 'US capital', ruler: 'City of New York; seat of Congress 1785–90', color: '#2f6f9f' },
  { from: 1790.61, to: 1825.82, name: 'The merchant port', short: 'Merchant port', ruler: 'Mayors chosen by the state’s Council of Appointment, later by the Common Council', color: '#3f7a6a' },
  { from: 1825.82, to: 1861.28, name: 'The canal and the packet ships', short: 'Erie Canal boom', ruler: 'Elected mayors from 1834; Tammany Hall rising; Brooklyn a separate city', color: '#4a6f9f' },
  { from: 1861.28, to: 1871.99, name: 'Civil War and the Tweed Ring', short: 'War · Tweed', ruler: 'Tammany Hall under William M. Tweed', color: '#7a3f6a' },
  { from: 1871.99, to: 1898,    name: 'The Gilded Age', short: 'Gilded Age', ruler: 'New York and Brooklyn, two cities side by side; reform against Tammany', color: '#b8862c' },
  { from: 1898,    to: 1933.99, name: 'Greater New York', short: 'Five boroughs', ruler: 'One city of five boroughs — Van Wyck to O’Brien', color: '#9c4a2c' },
  { from: 1933.99, to: 1945.99, name: 'La Guardia’s New York', short: 'La Guardia', ruler: 'Mayor Fiorello La Guardia; parks and roads by Robert Moses', color: '#2e7d5b' },
  { from: 1945.99, to: 1965.99, name: 'The postwar capital', short: 'Postwar', ruler: 'Mayors O’Dwyer, Impellitteri and Wagner; Moses’s expressways and renewal', color: '#3f6f8f' },
  { from: 1965.99, to: 1977.99, name: 'Strikes, fires and near-bankruptcy', short: 'Crisis years', ruler: 'Mayors Lindsay and Beame; a state Financial Control Board from 1975', color: '#8c5a2f' },
  { from: 1977.99, to: 2001.69, name: 'Recovery and Wall Street', short: 'Koch · Dinkins · Giuliani', ruler: 'Mayors Koch, Dinkins and Giuliani', color: '#4f6f5a' },
  { from: 2001.69, to: 2013.99, name: 'After September 11', short: 'Bloomberg', ruler: 'Mayor Michael Bloomberg from 2002', color: '#1f6fa8' },
  { from: 2013.99, to: 2021.99, name: 'The de Blasio years', short: 'De Blasio', ruler: 'Mayor Bill de Blasio', color: '#2a8fb0' },
  { from: 2021.99, to: 2025.99, name: 'The Adams years', short: 'Adams', ruler: 'Mayor Eric Adams', color: '#6a5a9f' },
  { from: 2025.99, to: 9999,    name: 'The Mamdani administration', short: '2026 –', ruler: 'Mayor Zohran Mamdani, in office from 1 January 2026', color: '#c8791e' }
];

/* Limits known from descriptions and old plans — positions approximate. The 1745 palisade ran roughly along today’s Chambers Street and
   stood until 1763 (NYC Municipal Archives); its eastern end is a guess. The Brooklyn line joins the forts of 1776, placed by the New York State
   Military Museum: Fort Box (Pacific and Bond Streets), Fort Greene (Bond Street between State and Schermerhorn), the Oblong Redoubt
   (near DeKalb and Hudson Avenues) and Fort Putnam (today’s Fort Greene Park); all were gone by 1781. */
window.WALLS = [
  { from: 1626, to: 1790, oval: [[40.7040, -74.0137], 0.06, 0.06], fill: true, label: 'Fort Amsterdam · Fort George', minZ: 60 },
  { from: 1653.5, to: 1699, open: true, label: 'The wall (Wall Street)', minZ: 45,
    pts: [[40.7084, -74.0138], [40.7079, -74.0117], [40.7074, -74.0106], [40.7066, -74.0094], [40.7058, -74.0081], [40.7054, -74.0077]] },
  { from: 1745, to: 1763, open: true, soft: true, label: 'Palisade of 1745', minZ: 40,
    pts: [[40.7164, -74.0112], [40.7159, -74.0101], [40.7148, -74.0077], [40.7138, -74.0054], [40.7130, -74.0032], [40.7118, -74.0006], [40.7102, -73.9975]] },
  { from: 1776.4, to: 1781, open: true, soft: true, label: 'American lines, 1776', minZ: 30,
    pts: [[40.6990, -73.9752], [40.6950, -73.9750], [40.6918, -73.9757], [40.6897, -73.9813], [40.6882, -73.9838], [40.6868, -73.9858], [40.6845, -73.9872], [40.6830, -73.9874]] },
  { from: 1776.45, to: 1783.9, oval: [[40.8527, -73.9380], 0.11, 0.15], fill: true, label: 'Fort Washington · Fort Knyphausen', minZ: 40 }
];

/* Shores, ponds, creeks and marshes that were filled. Shapes are approximate, drawn from street lines, descriptions and archaeological
   reports over the present coast; each reaches past the present shore so that it joins the river or bay. `to` is the year the fill was done.
   From sources: Broad Street canal 1676; the Water, Front and South Street lines 1730, 1780 and 1800; Collect Pond 1811; Canal Street covered
   1819; Battery Park City 1976; Governors Island 1912 (mostly done by 1910, declared complete by January 1913); Ellis Island’s third island 1906;
   Gowanus Canal 1869; Bushwick Creek 1913; Coney Island Creek mouth 1962; Bergen Beach 1918 (“by”); Mill Island 1926 (“by”); Spuyten Duyvil
   1914; East River Park and LaGuardia 1939; Harsimus 1870 (“by”).
   Estimates: Washington Street 1810 (lots at Warren Street were being filled 1793–1817); West Street 1840; the Battery 1790 and 1870 (the main
   fill began in 1855); Cherry Street 1800; Corlears Hook 1850 (fills of the 1810s to 1850); Chelsea 1859 (fills of 1845–59 west of Tenth Avenue);
   Stuyvesant Meadows 1834 (the year Tompkins Square opened); Avenue D 1850; Kips Bay 1860 (it still reached First Avenue then); Turtle Bay 1870
   (“late 1800s”); Harlem marsh 1875; Little Hell Gate 1960 (“by the early 1960s”); Red Hook marsh 1850; Erie Basin 1864 (the year it was dredged);
   Wallabout 1890; Coney Island Creek 1935 (“1920s and 1930s”); Barren Island 1930 (contracts of 1928–29); Idlewild 1945 (building began in 1943,
   opened 1948); Rockaway 1830, 1900 and 1933 (natural growth of the spit); Corona 1920 and Flushing 1939 (ash dumped from 1910, cleared for the
   Fair); Hunts Point 1893 and 1924; Soundview 1960; Newark 1915, 1928 and 1962 (the meadows were filled between 1914 and 1974);
   Communipaw 1890 and 1928. */
window.LOST_LAKES = [
  // Lower Manhattan, East River side
  { n: 'East River shore at Pearl Street', to: 1730, now: 'Water Street',
    pts: [[40.7029, -74.0141], [40.7028, -74.0130], [40.7032, -74.0114], [40.7038, -74.0100], [40.7050, -74.0081], [40.7063, -74.0067], [40.7070, -74.0054], [40.7076, -74.0036], [40.7086, -74.0018], [40.7095, -73.9990], [40.7075, -73.9985], [40.7040, -74.0012], [40.7015, -74.0065], [40.6994, -74.0105], [40.6994, -74.0141]] },
  { n: 'East River water lots', to: 1780, now: 'Front Street',
    pts: [[40.7021, -74.0141], [40.7022, -74.0129], [40.7026, -74.0116], [40.7031, -74.0100], [40.7042, -74.0083], [40.7051, -74.0070], [40.7062, -74.0055], [40.7070, -74.0041], [40.7077, -74.0024], [40.7085, -74.0008], [40.7095, -73.9992], [40.7075, -73.9985], [40.7040, -74.0012], [40.7015, -74.0065], [40.6994, -74.0105], [40.6994, -74.0141]] },
  { n: 'East River water lots', to: 1800, now: 'South Street',
    pts: [[40.7014, -74.0141], [40.7016, -74.0126], [40.7020, -74.0112], [40.7028, -74.0096], [40.7036, -74.0083], [40.7043, -74.0072], [40.7055, -74.0054], [40.7063, -74.0041], [40.7070, -74.0025], [40.7078, -74.0010], [40.7092, -73.9990], [40.7075, -73.9985], [40.7040, -74.0012], [40.7015, -74.0065], [40.6994, -74.0105], [40.6994, -74.0141]] },
  { n: 'East River shore at Cherry Street', to: 1800, now: 'the Two Bridges waterfront',
    pts: [[40.7095, -73.9992], [40.7099, -73.9963], [40.7102, -73.9943], [40.7107, -73.9921], [40.7110, -73.9891], [40.7112, -73.9867], [40.7114, -73.9849], [40.7085, -73.9849], [40.7080, -73.9900], [40.7078, -73.9950], [40.7072, -73.9990]] },
  { n: 'Corlears Hook shore', to: 1850, now: 'Corlears Hook and the East River housing',
    pts: [[40.7114, -73.9850], [40.7117, -73.9815], [40.7120, -73.9790], [40.7145, -73.9786], [40.7175, -73.9790], [40.7200, -73.9788], [40.7200, -73.9715], [40.7150, -73.9725], [40.7110, -73.9745], [40.7090, -73.9790], [40.7085, -73.9850]] },
  { n: 'Broad Street canal (Heere Gracht)', to: 1676, now: 'Broad Street',
    pts: [[40.7028, -74.0117], [40.7036, -74.01175], [40.7050, -74.01165], [40.7058, -74.01155], [40.7058, -74.01125], [40.7050, -74.01135], [40.7036, -74.01145], [40.7028, -74.0114]] },

  // Lower Manhattan, Hudson side and the Battery
  { n: 'Hudson shore at Greenwich Street', to: 1810, now: 'Washington Street',
    pts: [[40.7046, -74.0152], [40.7073, -74.0142], [40.7098, -74.0131], [40.7131, -74.0120], [40.7157, -74.0114], [40.7190, -74.0106], [40.7219, -74.0101], [40.7249, -74.0095], [40.7284, -74.0090], [40.7306, -74.0084], [40.7338, -74.0076], [40.7369, -74.0069], [40.7395, -74.0068], [40.7395, -74.0130], [40.7300, -74.0135], [40.7200, -74.0150], [40.7100, -74.0215], [40.7046, -74.0215]] },
  { n: 'Hudson water lots', to: 1840, now: 'West Street',
    pts: [[40.7050, -74.0158], [40.7071, -74.0150], [40.7095, -74.0142], [40.7135, -74.0128], [40.7180, -74.0117], [40.7225, -74.0108], [40.7253, -74.0103], [40.7286, -74.0097], [40.7308, -74.0093], [40.7338, -74.0088], [40.7371, -74.0086], [40.7395, -74.0082], [40.7395, -74.0130], [40.7300, -74.0135], [40.7200, -74.0150], [40.7100, -74.0215], [40.7050, -74.0215]] },
  { n: 'Hudson River piers', to: 1976, now: 'Battery Park City',
    pts: [[40.7052, -74.0169], [40.7074, -74.0160], [40.7100, -74.0152], [40.7133, -74.0145], [40.7163, -74.0136], [40.7192, -74.0127], [40.7192, -74.0180], [40.7100, -74.0215], [40.7052, -74.0215]] },
  { n: 'Chelsea shore', to: 1859, now: 'the blocks west of Tenth Avenue',
    pts: [[40.7395, -74.0080], [40.7429, -74.0082], [40.7458, -74.0065], [40.7490, -74.0055], [40.7520, -74.0058], [40.7550, -74.0068], [40.7565, -74.0085], [40.7400, -74.0145], [40.7395, -74.0130]] },
  { n: 'The Battery shore', to: 1790, now: 'State Street and Battery Place',
    pts: [[40.7050, -74.0152], [40.7032, -74.0146], [40.7028, -74.0139], [40.7010, -74.0130], [40.6994, -74.0130], [40.6994, -74.0180], [40.7050, -74.0215]] },
  { n: 'Harbour off the Battery', to: 1870, now: 'Battery Park and Castle Clinton',
    pts: [[40.7054, -74.0170], [40.7040, -74.0160], [40.7025, -74.0150], [40.7014, -74.0136], [40.6994, -74.0136], [40.6994, -74.0180],
          [40.7033, -74.0202], [40.7033, -74.0174], [40.7031, -74.0170], [40.7031, -74.0165], [40.7034, -74.0161], [40.7037, -74.0162], [40.7040, -74.0166], [40.7039, -74.0172], [40.7036, -74.0175], [40.7036, -74.0204],   // the islet of the West Battery (Castle Clinton) stays land
          [40.7054, -74.0215]] },

  // Ponds and marshes of Manhattan
  { n: 'Collect Pond', to: 1811, now: 'Foley Square and Collect Pond Park',
    pts: [[40.7139, -74.0024], [40.7143, -74.0010], [40.7156, -74.0002], [40.7170, -74.0001], [40.7182, -74.0010], [40.7182, -74.0026], [40.7168, -74.0036], [40.7152, -74.0036]] },
  { n: 'Lispenard’s Meadows', to: 1819, now: 'Canal Street and Tribeca',
    pts: [[40.7178, -74.0020], [40.7186, -74.0016], [40.7206, -74.0030], [40.7226, -74.0046], [40.7249, -74.0075], [40.7258, -74.0093], [40.7256, -74.0109], [40.7206, -74.0112], [40.7203, -74.0080], [40.7192, -74.0054], [40.7178, -74.0034]] },
  { n: 'Stuyvesant Meadows', to: 1834, now: 'Tompkins Square and Alphabet City',
    pts: [[40.7198, -73.9790], [40.7215, -73.9808], [40.7238, -73.9828], [40.7262, -73.9832], [40.7285, -73.9815], [40.7305, -73.9800], [40.7318, -73.9790], [40.7300, -73.9690], [40.7198, -73.9710]] },
  { n: 'East River shore at Avenue D', to: 1850, now: 'the East Village waterfront and Stuyvesant Town',
    pts: [[40.7198, -73.9784], [40.7219, -73.9770], [40.7250, -73.9748], [40.7270, -73.9750], [40.7295, -73.9772], [40.7318, -73.9790], [40.7340, -73.9802], [40.7372, -73.9779], [40.7366, -73.9720], [40.7300, -73.9690], [40.7198, -73.9710]] },
  { n: 'East River piers', to: 1939, now: 'East River Park and the FDR Drive',
    pts: [[40.7108, -73.9780], [40.7125, -73.9771], [40.7155, -73.9760], [40.7190, -73.9751], [40.7225, -73.9744], [40.7262, -73.9721], [40.7285, -73.9718], [40.7285, -73.9695], [40.7200, -73.9712], [40.7150, -73.9725], [40.7105, -73.9750]] },
  { n: 'Kips Bay', to: 1860, now: 'Kips Bay, east of Second Avenue',
    pts: [[40.7408, -73.9742], [40.7424, -73.9758], [40.7438, -73.9768], [40.7455, -73.9752], [40.7462, -73.9722], [40.7440, -73.9700], [40.7405, -73.9705]] },
  { n: 'Turtle Bay', to: 1870, now: 'the United Nations grounds',
    pts: [[40.7497, -73.9690], [40.7510, -73.9690], [40.7522, -73.9682], [40.7527, -73.9664], [40.7520, -73.9640], [40.7490, -73.9660]] },
  { n: 'Harlem Creek and marsh', to: 1875, now: 'East Harlem, 106th to 110th Street',
    pts: [[40.7955, -73.9515], [40.7968, -73.9492], [40.7944, -73.9437], [40.7912, -73.9358], [40.7895, -73.9345], [40.7868, -73.9372], [40.7885, -73.9385], [40.7922, -73.9464], [40.7940, -73.9502]] },
  { n: 'Spuyten Duyvil Creek (old course)', to: 1914, now: 'West 230th Street, Marble Hill',
    pts: [[40.8722, -73.9092], [40.8750, -73.9072], [40.8778, -73.9068], [40.8791, -73.9090], [40.8789, -73.9120], [40.8776, -73.9147], [40.8752, -73.9168], [40.8750, -73.9152], [40.8768, -73.9135], [40.8778, -73.9113], [40.8778, -73.9092], [40.8769, -73.9084], [40.8752, -73.9087], [40.8728, -73.9104]] },
  { n: 'Little Hell Gate', to: 1960, now: 'the join of Randalls and Wards Islands',
    pts: [[40.7920, -73.9300], [40.7928, -73.9262], [40.7915, -73.9212], [40.7900, -73.9165], [40.7878, -73.9180], [40.7895, -73.9232], [40.7908, -73.9268], [40.7905, -73.9300]] },

  // Harbour islands
  { n: 'Governors Island shallows', to: 1912, now: 'the southern half of Governors Island',
    pts: [[40.6908, -74.0245], [40.6895, -74.0205], [40.6882, -74.0165], [40.6880, -74.0120], [40.6860, -74.0130], [40.6825, -74.0230], [40.6845, -74.0285], [40.6880, -74.0275]] },
  { n: 'Ellis Island shallows', to: 1906, now: 'the southern side of Ellis Island',
    pts: [[40.6990, -74.0445], [40.6990, -74.0415], [40.6985, -74.0385], [40.6955, -74.0405], [40.6965, -74.0440]] },

  // Brooklyn
  { n: 'Red Hook marsh', to: 1850, now: 'Carroll Gardens West and the Columbia Street waterfront',
    pts: [[40.6852, -74.0100], [40.6838, -74.0022], [40.6800, -73.9997], [40.6745, -73.9985], [40.6700, -73.9988], [40.6690, -74.0040], [40.6712, -74.0055], [40.6745, -74.0060], [40.6790, -74.0062], [40.6815, -74.0085], [40.6835, -74.0118]] },
  { n: 'Erie Basin flats', to: 1864, now: 'Erie Basin',
    pts: [[40.6728, -74.0215], [40.6722, -74.0130], [40.6700, -74.0105], [40.6690, -74.0055], [40.6640, -74.0085], [40.6635, -74.0215]] },
  { n: 'Gowanus Creek marsh', to: 1869, now: 'the Gowanus Canal',
    pts: [[40.6835, -73.9872], [40.6815, -73.9835], [40.6770, -73.9855], [40.6740, -73.9870], [40.6710, -73.9920], [40.6680, -73.9960], [40.6655, -73.9995], [40.6640, -74.0045], [40.6690, -74.0055], [40.6720, -74.0005], [40.6755, -73.9975], [40.6790, -73.9925], [40.6825, -73.9898]] },
  { n: 'Wallabout Bay', to: 1890, now: 'the Brooklyn Navy Yard',
    pts: [[40.7045, -73.9785], [40.7020, -73.9772], [40.7000, -73.9755], [40.6990, -73.9725], [40.6985, -73.9690], [40.6990, -73.9645], [40.7015, -73.9635], [40.7045, -73.9662], [40.7088, -73.9685], [40.7100, -73.9715], [40.7070, -73.9785]] },
  { n: 'Bushwick Creek', to: 1913, now: 'McCarren Park and Bushwick Inlet Park',
    pts: [[40.7265, -73.9635], [40.7264, -73.9570], [40.7245, -73.9530], [40.7225, -73.9497], [40.7197, -73.9500], [40.7195, -73.9540], [40.7220, -73.9575], [40.7238, -73.9640]] },
  { n: 'Coney Island Creek', to: 1935, now: 'the Belt Parkway and Guider Avenue',
    pts: [[40.5815, -73.9790], [40.5835, -73.9768], [40.5840, -73.9700], [40.5838, -73.9620], [40.5842, -73.9530], [40.5818, -73.9520], [40.5817, -73.9600], [40.5817, -73.9690], [40.5803, -73.9780]] },
  { n: 'Coney Island Creek mouth', to: 1962, now: 'Calvert Vaux Park',
    pts: [[40.5915, -74.0030], [40.5905, -73.9950], [40.5875, -73.9915], [40.5835, -73.9905], [40.5815, -73.9960], [40.5820, -74.0030]] },
  { n: 'Bergen Beach marsh', to: 1918, now: 'Bergen Beach',
    pts: [[40.6172, -73.9095], [40.6225, -73.9005], [40.6222, -73.8965], [40.6190, -73.8975], [40.6135, -73.9030]] },
  { n: 'Mill Island creek', to: 1926, now: 'Avenue U, Mill Basin',
    pts: [[40.6145, -73.9165], [40.6175, -73.9120], [40.6178, -73.9080], [40.6155, -73.9073], [40.6120, -73.9155]] },
  { n: 'Mill Island marsh', to: 1926, now: 'Mill Basin',
    pts: [[40.6085, -73.9185], [40.6068, -73.9120], [40.6070, -73.9010], [40.6035, -73.8990], [40.6025, -73.9130], [40.6060, -73.9190]] },
  { n: 'Barren Island marshes', to: 1930, now: 'Floyd Bennett Field',
    pts: [[40.6030, -73.9120], [40.6030, -73.8990], [40.6070, -73.8860], [40.6055, -73.8800], [40.5960, -73.8760], [40.5865, -73.8750], [40.5855, -73.8860], [40.5862, -73.9010], [40.5880, -73.9020], [40.5868, -73.9120], [40.5960, -73.9125]] },

  // Queens and Jamaica Bay
  { n: 'Idlewild marshes', to: 1945, now: 'John F. Kennedy International Airport',
    pts: [[40.6490, -73.8240], [40.6530, -73.8235], [40.6580, -73.8195], [40.6580, -73.8050], [40.6560, -73.7900], [40.6540, -73.7700], [40.6510, -73.7570], [40.6450, -73.7470], [40.6335, -73.7490], [40.6272, -73.7640], [40.6195, -73.7690], [40.6205, -73.7725], [40.6275, -73.7770], [40.6215, -73.7870], [40.6235, -73.7895], [40.6300, -73.7860], [40.6330, -73.7920], [40.6360, -73.8020], [40.6420, -73.8190]] },
  { n: 'Rockaway Inlet, west of Neponsit', to: 1830, now: 'Jacob Riis Park',
    pts: [[40.5825, -73.8545], [40.5775, -73.8590], [40.5715, -73.8570], [40.5575, -73.8860], [40.5710, -73.8860], [40.5725, -73.8780]] },
  { n: 'Rockaway Inlet', to: 1900, now: 'Fort Tilden and Roxbury',
    pts: [[40.5735, -73.8785], [40.5655, -73.8835], [40.5575, -73.8790], [40.5445, -73.9210], [40.5650, -73.9210], [40.5690, -73.9050]] },
  { n: 'Rockaway Inlet, off the point', to: 1933, now: 'Breezy Point',
    pts: [[40.5665, -73.9140], [40.5585, -73.9185], [40.5460, -73.9140], [40.5360, -73.9450], [40.5520, -73.9470], [40.5620, -73.9320]] },
  { n: 'Flushing Bay at North Beach', to: 1939, now: 'LaGuardia Airport',
    pts: [[40.7808, -73.8860], [40.7760, -73.8835], [40.7745, -73.8760], [40.7710, -73.8685], [40.7680, -73.8620], [40.7700, -73.8530], [40.7860, -73.8685], [40.7868, -73.8705], [40.7815, -73.8752], [40.7838, -73.8790]] },
  { n: 'Corona meadows', to: 1920, now: 'Willets Point and Citi Field',
    pts: [[40.7625, -73.8525], [40.7580, -73.8520], [40.7510, -73.8495], [40.7510, -73.8405], [40.7580, -73.8390], [40.7650, -73.8420]] },
  { n: 'Flushing Meadows', to: 1939, now: 'Flushing Meadows–Corona Park',
    pts: [[40.7515, -73.8495], [40.7440, -73.8470], [40.7360, -73.8450], [40.7290, -73.8425], [40.7200, -73.8360], [40.7200, -73.8295], [40.7290, -73.8322], [40.7380, -73.8345], [40.7470, -73.8335], [40.7550, -73.8350], [40.7620, -73.8362], [40.7655, -73.8385], [40.7652, -73.8425], [40.7580, -73.8405], [40.7515, -73.8415]] },

  // The Bronx
  { n: 'Hunts Point causeway marsh', to: 1893, now: 'Hunts Point, inland of the markets',
    pts: [[40.8182, -73.8820], [40.8140, -73.8895], [40.8090, -73.8900], [40.8085, -73.8855], [40.8130, -73.8820], [40.8155, -73.8755]] },
  { n: 'Bay between Hunts and Barretto Points', to: 1924, now: 'Ryawa Avenue and the Hunts Point works',
    pts: [[40.8020, -73.8925], [40.8078, -73.8908], [40.8095, -73.8872], [40.8065, -73.8835], [40.8005, -73.8830]] },
  { n: 'Clason Point marsh', to: 1960, now: 'Soundview Park',
    pts: [[40.8160, -73.8765], [40.8180, -73.8735], [40.8180, -73.8665], [40.8135, -73.8620], [40.8085, -73.8590], [40.8080, -73.8680], [40.8120, -73.8715]] },

  // New Jersey
  { n: 'Newark Meadows', to: 1915, now: 'Port Newark',
    pts: [[40.7070, -74.1480], [40.7060, -74.1290], [40.6995, -74.1225], [40.6890, -74.1310], [40.6900, -74.1400], [40.6960, -74.1530], [40.7000, -74.1610], [40.7072, -74.1640]] },
  { n: 'Newark Meadows', to: 1928, now: 'Newark Liberty International Airport',
    pts: [[40.7060, -74.1800], [40.7075, -74.1630], [40.7000, -74.1600], [40.6960, -74.1530], [40.6880, -74.1610], [40.6960, -74.1830]] },
  { n: 'Newark and Elizabeth meadows', to: 1962, now: 'Port Elizabeth and the airport’s southern side',
    pts: [[40.6960, -74.1830], [40.6880, -74.1610], [40.6960, -74.1530], [40.6900, -74.1310], [40.6780, -74.1370], [40.6585, -74.1440], [40.6605, -74.1540], [40.6650, -74.1660], [40.6750, -74.1800], [40.6870, -74.1870]] },
  { n: 'Harsimus Cove', to: 1870, now: 'the Harsimus and Newport waterfront',
    pts: [[40.7265, -74.0440], [40.7225, -74.0450], [40.7197, -74.0405], [40.7192, -74.0300], [40.7285, -74.0290]] },
  { n: 'Communipaw Cove', to: 1890, now: 'the Central Railroad terminal',
    pts: [[40.7110, -74.0600], [40.7090, -74.0635], [40.7040, -74.0680], [40.6990, -74.0600], [40.6990, -74.0485], [40.7030, -74.0400], [40.7055, -74.0310], [40.7098, -74.0330]] },
  // Black Tom, an island and then a 25-acre promontory with a rail causeway by 1880 (Wikipedia); the flats either side were filled later
  { n: 'Communipaw flats, north', to: 1928, now: 'Liberty State Park',
    pts: [[40.7040, -74.0680], [40.6970, -74.0735], [40.6938, -74.0756], [40.6938, -74.0496], [40.6960, -74.0480], [40.6992, -74.0485], [40.6992, -74.0605]] },
  { n: 'Black Tom shoal', to: 1880, now: 'Liberty State Park',
    pts: [[40.6938, -74.0756], [40.6906, -74.0776], [40.6906, -74.0521], [40.6938, -74.0496]] },
  { n: 'Communipaw flats, south', to: 1928, now: 'Port Liberté and Liberty State Park',
    pts: [[40.6906, -74.0776], [40.6900, -74.0780], [40.6835, -74.0690], [40.6880, -74.0540], [40.6906, -74.0521]] }
];

/* Lakes, parks, airports and canals that did not always exist: [regex on the OSM name, year]. The last match wins. */
window.WATER_FROM = [[/^The Lake$/i, 1858], [/Harlem Meer/i, 1866], [/Kennedy Onassis Reservoir/i, 1862], [/Prospect Lake/i, 1867], [/Van Cortlandt Lake/i, 1699],
  [/Jerome Park Reservoir/i, 1906], [/Hillview Reservoir/i, 1915], [/Morris Canal Basin/i, 1836], [/Gowanus Canal/i, 1860],
  [/^(Meadow|Willow) Lake$/i, 1939], [/^(East|West) Pond$/i, 1951]];
window.CANAL_FROM = [[/Channel$|Reach( |$)/i, 9999], [/Gowanus Canal/i, 1860], [/(Fourth|Sixth|Seventh|Eleventh) Street Basin/i, 1869], [/Gowanus Canal Flushing Tunnel/i, 1911],
  [/Harlem River Ship Canal/i, 1895], [/Port Newark Inshore Reach/i, 1915], [/Port Elizabeth Branch Reach/i, 1958]];
window.GREEN_FROM = [
  // Manhattan
  [/^Central Park$/i, 1858], [/^Battery Park$/i, 1870], [/^Riverside Park$/i, 1872], [/Riverside Park South/i, 2001], [/Morningside Park/i, 1895], [/Highbridge Park/i, 1902],
  [/Fort Washington Park/i, 1896], [/Inwood Hill Park/i, 1926], [/Fort Tryon Park/i, 1935], [/East River Park/i, 1939], [/Hudson River Park/i, 2003], [/^Governors Island$/i, 2005],
  // Brooklyn
  [/Fort Greene Park/i, 1847], [/^Prospect Park/i, 1867], [/Dyker Beach/i, 1895], [/^Marine Park/i, 1937], [/Floyd Bennett Field|Aviator Golf/i, 1974],
  [/Brooklyn Bridge Park/i, 2010], [/Calvert Vaux Park/i, 1962],
  // Queens
  [/^Forest Park/i, 1898], [/^Kissena Park$/i, 1910], [/^Astoria Park$/i, 1913], [/Jacob Riis Park/i, 1915], [/Fort Tilden/i, 1917], [/Cunningham Park/i, 1928],
  [/Alley Pond Park/i, 1929], [/Flushing Meadows/i, 1939],
  // The Bronx
  [/Van Cortlandt|^Pelham Bay Park|Bronx Park|Crotona Park|Saint Mary's Park/i, 1888], [/Split Rock Golf/i, 1901], [/Soundview Park/i, 1960], [/Roberto Clemente State Park/i, 1973],
  // Staten Island and New Jersey
  [/^Silver Lake Park/i, 1900], [/Silver Lake Golf/i, 1929], [/Great Kills Park/i, 1949], [/Branch Brook Park/i, 1895], [/Weequahic/i, 1899], [/^Lincoln Park$/i, 1905],
  [/Liberty State Park/i, 1976], [/Skyway Golf/i, 2015],
  // airports
  [/Teterboro Airport/i, 1919], [/Newark Liberty International/i, 1928.75], [/LaGuardia Airport/i, 1939.79], [/Linden Airport/i, 1942], [/John F\. Kennedy International/i, 1948.5]
];
