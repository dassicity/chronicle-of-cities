/* Delhi junctions, 2000 – 2026. Coordinates are [lat, lon]. Sites from Wikipedia / OpenStreetMap. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const METRO = ['Delhi Metro — Wikipedia', W('Delhi_Metro')];
const RIOTS = ['2020 Delhi riots — Wikipedia', W('2020_Delhi_riots')];
const FARMERS = ['2020–2021 Indian farmers’ protest — Wikipedia', W("2020–2021_Indian_farmers'_protest")];
const BOMBS08 = ['13 September 2008 Delhi bombings — Wikipedia', W('13_September_2008_Delhi_bombings')];
const CWG = ['2010 Commonwealth Games — Wikipedia', W('2010_Commonwealth_Games')];
const RRTSW = ['Delhi–Meerut RRTS — Wikipedia', W('Delhi–Meerut_Regional_Rapid_Transit_System')];
const PARLIAMENT = [28.6172, 77.2081], RAMLILA = [28.6419, 77.2307], RED_FORT = [28.6558, 77.2408], INDIA_GATE = [28.6129, 77.2293];
const JANTAR = [28.6271, 77.2164], ITO = [28.6294, 77.2413], SECRETARIAT = [28.6299, 77.2511], RAJ_NIWAS = [28.6721, 77.2206];
const JLN = [28.5829, 77.2344], KOTLA = [28.6378, 77.2431], IG_ARENA = [28.6311, 77.2494], MANDAPAM = [28.6194, 77.2425];
const AKSHARDHAM = [28.6125, 77.2772], LOHA_PUL = [28.6636, 77.2486], T3 = [28.5579, 77.0835], T1 = [28.5640, 77.1176];
const SINGHU = [28.8525, 77.1297], TIKRI = [28.6880, 76.9641], GHAZIPUR = [28.6317, 77.3186], ANAND_VIHAR = [28.6490, 77.3183];
const JAFFRABAD = [28.6827, 77.2748], MAUJPUR = [28.6921, 77.2797], CHAND_BAGH = [28.7051, 77.2670], SHIV_VIHAR = [28.7214, 77.2895];
const SARAI_KK = [28.5887, 77.2572], NEW_ASHOK = [28.5891, 77.3015], SAHIBABAD = [28.6677, 77.3682], MAJLIS = [28.7244, 77.1818];
const RED = 'Red Line', YEL = 'Yellow Line', BLUE = 'Blue Line', VIO = 'Violet Line', GRN = 'Green Line', AEX = 'Airport Express';
const MAG = 'Delhi Metro Magenta Line', MAG4 = 'R K Ashram Marg to Krishna Park', PINK = 'Pink Line', PINK4 = 'Yamuna Vihar to Mukundpur';
const GREY = 'Grey Line', RAPID = 'Rapid Metro', AQUA = '^Aqua Line$', RRTS = 'RRTS';
const DND = 'DND Flyway|Delhi-Noida Direct Flyway|DND Noida Flyover', EPE = 'Eastern Peripheral', WPE = 'Western Peripheral';
const DME = 'Delhi.{1,3}Meerut Expressway', GGN = 'Delhi-Gurugram Expressway', DWK = '^Dwarka Expressway', UER = 'UER II|Urban Extension Road', DDN = 'Dehradun Expressway';
const pinkNew = ([lon, lat]) => (lon > 77.1835 && lat > 28.728) || (lon > 77.19 && lon < 77.2565 && lat > 28.703);   // Majlis Park–Maujpur, as dated in city.js

window.EVENTS6 = [
/* ───────────── 2000 – 2009 ───────────── */
{ date: '2001-01-24', t: 'A toll bridge to Noida', k: 'road', at: [28.5802, 77.2770], wiki: 'DND Flyway', span: 9,
  d: 'The Delhi–Noida Direct Flyway is inaugurated four months early: eight lanes and about 7.5 km from Maharani Bagh across the Yamuna to Noida, built and run by a private toll company. Tolls start on 7 February and stop by court order in 2016.',
  src: [['DND Flyway — Wikipedia', W('DND_Flyway')]],
  fx: [{ road: DND, c: 'orange', label: 'DND Flyway, 2001' }, { road: '^Ring Road$', c: 'white', label: 'Ring Road' }] },

{ date: '2001-12-13', t: 'Gunmen attack Parliament', k: 'battle', major: 1, war: 1, at: PARLIAMENT, wiki: '2001 Indian Parliament attack', span: 4,
  d: 'Five gunmen of the Jaish-e-Mohammed drive into the Parliament compound in a car with forged stickers, forty minutes after both houses adjourn. They kill six Delhi policemen, two Parliament guards and a gardener before all five are shot dead.',
  src: [['2001 Indian Parliament attack — Wikipedia', W('2001_Indian_Parliament_attack')]],
  fx: [{ zone: [28.6172, 77.2081, 0.3], c: 'red', label: 'Parliament House' }, { mark: [28.6140, 77.2050], label: 'Raisina Hill' }] },

{ date: '2002-12-01', t: 'Every bus on gas', k: 'civic', at: ITO, wiki: 'Delhi Transport Corporation', whole: 1,
  d: 'The last diesel buses, about 600, leave the roads at the end of November, and from 1 December the whole fleet of some 7,400 runs on compressed natural gas. The Supreme Court ordered the change in July 1998 and twice extended its deadline.',
  src: [['Finally, it’s bye-bye diesel buses (28 Nov 2002) — India Environment Portal', 'https://www.indiaenvironmentportal.org.in/news-clippings/finally-its-bye-bye-diesel-buses'], ['New deadline — Down To Earth', 'https://www.downtoearth.org.in/environment/new-deadline-17190']],
  fx: [{ road: '^Ring Road$', c: 'green', label: 'Ring Road: bus routes on CNG' }, { mark: ITO, label: 'ITO' }] },

{ date: '2002-12-25', t: 'The first metro', k: 'metro', major: 1, at: [28.6674, 77.2282], wiki: 'Red Line (Delhi Metro)', span: 10,
  d: 'Passengers ride the Delhi Metro from 25 December, across the Yamuna from Shahdara to Tis Hazari. Prime Minister Atal Bihari Vajpayee opens it; sources give the ceremony as 24 or 25 December. Demand crashes the ticketing system.',
  src: [METRO, ['Red Line — Wikipedia', W('Red_Line_(Delhi_Metro)')]],
  fx: [{ metro: RED, where: ([lon]) => lon > 77.22 && lon <= 77.291, label: 'Shahdara to Tis Hazari, 2002' }, { mark: [28.6734, 77.2899], label: 'Shahdara' }, { mark: [28.6672, 77.2166], label: 'Tis Hazari' }] },

{ date: '2004-03-31', t: 'Red Line reaches Rithala', k: 'metro', at: [28.6736, 77.1703], wiki: 'Red Line (Delhi Metro)', span: 18,
  d: 'The line is extended west from Tis Hazari to Inderlok on 3 October 2003 and on to Rithala, beside Rohini, on 31 March 2004. The first line is complete, elevated or at ground level throughout, from Shahdara to the north-western suburbs.',
  src: [['Red Line — Wikipedia', W('Red_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: RED, where: ([lon]) => lon <= 77.22, label: 'Tis Hazari to Rithala, 2003–04' }, { metro: RED, where: ([lon]) => lon > 77.22 && lon <= 77.291, c: 'white', label: 'Opened 2002' }, { mark: [28.7208, 77.1072], label: 'Rithala' }] },

{ date: '2004-12-20', t: 'The metro goes underground', k: 'metro', at: [28.6951, 77.2147], wiki: 'Yellow Line (Delhi Metro)', span: 7,
  d: 'The first underground section opens to the public, 4 km from Vishwavidyalaya, at Delhi University, to Kashmere Gate; Prime Minister Manmohan Singh inaugurated it the day before. Delhi’s is India’s second underground railway, after Kolkata’s.',
  src: [['Yellow Line — Wikipedia', W('Yellow_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: YEL, where: ([lon, lat]) => lat > 28.6665 && lat <= 28.693, label: 'Vishwavidyalaya to Kashmere Gate, 2004' }, { metro: RED, c: 'white', label: 'Red Line' }, { mark: [28.6951, 77.2147], label: 'Vishwavidyalaya' }, { mark: [28.6674, 77.2282], label: 'Kashmere Gate' }] },

{ date: '2005-07-03', t: 'Under the old city', k: 'metro', at: [28.6493, 77.2265], wiki: 'Yellow Line (Delhi Metro)', span: 8,
  d: 'The underground line opens from Kashmere Gate to Central Secretariat, below Chandni Chowk, Chawri Bazar, New Delhi station and Connaught Place. Chawri Bazar station, about 25 m down, is the second-deepest on the network.',
  src: [METRO, ['Yellow Line — Wikipedia', W('Yellow_Line_(Delhi_Metro)')]],
  fx: [{ metro: YEL, where: ([lon, lat]) => lat > 28.6215 && lat <= 28.6665, label: 'Kashmere Gate to Central Secretariat, 2005' }, { mark: [28.6584, 77.2303], label: 'Chandni Chowk' }, { mark: [28.6327, 77.2193], label: 'Rajiv Chowk' }, { mark: [28.6159, 77.2123], label: 'Central Secretariat' }] },

{ date: '2005-10-29', t: 'Bomb in Paharganj', k: 'disaster', g: 'Bombings of 29 October 2005', at: [28.6450, 77.2131], wiki: '2005 Delhi bombings', span: 5,
  d: 'At about 5.38 pm a bomb left on a two-wheeler explodes in the crowded main bazaar of Paharganj, near New Delhi railway station. It is the first of three blasts within half an hour.',
  src: [['2005 Delhi bombings — Wikipedia', W('2005_Delhi_bombings')]],
  fx: [{ zone: [28.6450, 77.2131, 0.25], c: 'red', label: 'Paharganj main bazaar (approx.)' }, { mark: [28.6419, 77.2217], label: 'New Delhi station' }] },

{ date: '2005-10-29', t: 'Sarojini Nagar and Govindpuri', k: 'disaster', major: 1, g: 'Bombings of 29 October 2005', at: [28.5769, 77.1963], wiki: '2005 Delhi bombings', nophoto: 1, span: 12,
  d: 'At 6 pm a bomb found on a bus at Govindpuri goes off as the crew remove it, injuring nine; at 6.05 another tears through Sarojini Nagar market. In all 62 people are killed and about 210 injured.',
  src: [['2005 Delhi bombings — Wikipedia', W('2005_Delhi_bombings')], ['One convicted, two acquitted, 2017 — Scroll', 'https://scroll.in/latest/829502/2005-delhi-serial-blasts']],
  fx: [{ zone: [28.5769, 77.1963, 0.25], c: 'red', label: 'Sarojini Nagar market' }, { zone: [28.5354, 77.2639, 0.3], c: 'red', label: 'Bus at Govindpuri (approx.)' }, { mark: [28.6450, 77.2131], label: 'Paharganj' }] },

{ date: '2005-11-06', t: 'Akshardham opens', k: 'temple', at: AKSHARDHAM, wiki: 'Swaminarayan Akshardham (Delhi)', lm: 'Akshardham', span: 6,
  d: 'Pramukh Swami Maharaj consecrates the Swaminarayan Akshardham temple on the east bank of the Yamuna, and President A.P.J. Abdul Kalam dedicates it. Begun on 8 November 2000 on land given by Delhi and Uttar Pradesh, it employed seven thousand carvers.',
  src: [['Swaminarayan Akshardham (Delhi) — Wikipedia', W('Swaminarayan_Akshardham_(Delhi)')]],
  fx: [{ zone: [28.6125, 77.2772, 0.4], c: 'gold', label: 'Akshardham' }, { road: 'National Highway 24 Bypass|NH24 Bypass', c: 'white', label: 'NH 24' }] },

{ date: '2005-12-31', t: 'Blue Line to Dwarka', k: 'metro', at: [28.6440, 77.1885], wiki: 'Blue Line (Delhi Metro)', span: 24,
  d: 'Prime Minister Manmohan Singh opens the third line, from Barakhamba Road at Connaught Place through Karol Bagh and Janakpuri to the new sub-city of Dwarka. It is extended to Dwarka Sector 9 on 1 April 2006.',
  src: [['Blue Line — Wikipedia', W('Blue_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: BLUE, where: ([lon, lat]) => lon <= 77.2262 && !(lon < 77.08 && lat < 28.576), label: 'Barakhamba Road to Dwarka, 2005–06' }, { mark: [28.6298, 77.2250], label: 'Barakhamba Road' }, { mark: [28.6149, 77.0228], label: 'Dwarka' }] },

{ date: '2006-11-11', t: 'Phase I is finished', k: 'metro', at: [28.6206, 77.2496], wiki: 'Delhi Metro', span: 22,
  d: 'The Blue Line’s short run from Barakhamba Road to Indraprastha completes the first phase: about 65 km and 59 stations on three lines, opened since December 2002 at ₹10,571 crore, on budget and nearly three years early.',
  src: [METRO],
  fx: [{ metro: BLUE, where: ([lon]) => lon > 77.2262 && lon <= 77.2505, label: 'Barakhamba Road to Indraprastha, 2006' }, { metro: RED, where: ([lon]) => lon <= 77.291, c: 'white', label: 'Red Line' }, { metro: YEL, where: ([lon, lat]) => lat > 28.6215 && lat <= 28.693, c: 'white', label: 'Yellow Line' }, { metro: BLUE, where: ([lon, lat]) => lon <= 77.2262 && !(lon < 77.08 && lat < 28.576), c: 'white', label: 'Blue Line' }] },

{ date: '2008-01-23', t: 'Expressway to Gurgaon', k: 'road', at: [28.4981, 77.0893], wiki: 'Delhi–Gurgaon Expressway', span: 24,
  d: 'The last section of the Delhi–Gurgaon Expressway opens: 27.7 km of six to eight lanes on the Jaipur highway, at about ₹1,000 crore, with a 32-lane toll plaza at the border. It becomes the busiest inter-city road in India.',
  src: [['Delhi–Gurgaon Expressway — Wikipedia', W('Delhi–Gurgaon_Expressway')], ['Expressway opens for traffic — Oneindia', 'https://www.oneindia.com/2008/01/23/gurgaon-closer-delhi-expressway-opens-traffic-1201104900.html']],
  fx: [{ road: GGN, c: 'orange', label: 'Delhi–Gurgaon Expressway, 2008' }, { mark: [28.5919, 77.1617], label: 'Dhaula Kuan' }, { mark: [28.4723, 77.0724], label: 'IFFCO Chowk, Gurgaon' }] },

{ date: '2008-04-20', t: 'A bus lane, and a quarrel', k: 'road', at: [28.5411, 77.2303], wiki: 'Delhi Bus Rapid Transit System', span: 8,
  d: 'A 5.8 km trial of bus rapid transit opens from Ambedkar Nagar to Moolchand, with buses in the middle of the road. Motorists object to the lost lanes. A court challenge fails in 2012; the corridor is dismantled from January 2016.',
  src: [['Delhi Bus Rapid Transit System — Wikipedia', W('Delhi_Bus_Rapid_Transit_System')], ['BRT corridor scrapping to begin — Millennium Post', 'https://www.millenniumpost.in/brt-corridor-scrapping-to-begin-today-120879']],
  fx: [{ path: [[28.5192, 77.2362], [28.5411, 77.2303], [28.5644, 77.2343]], c: 'orange', label: 'BRT corridor, 2008–16 (line approx.)' }, { mark: [28.5192, 77.2362], label: 'Ambedkar Nagar' }, { mark: [28.5644, 77.2343], label: 'Moolchand' }] },

{ date: '2008-09-13', t: 'Bombs in the markets', k: 'disaster', major: 1, g: 'Bombings of September 2008', at: [28.6328, 77.2197], wiki: '13 September 2008 Delhi bombings', nophoto: 1, span: 6,
  d: 'On a Saturday evening a bomb explodes at 6.07 pm in Ghaffar Market, Karol Bagh. At 6.34 and 6.35 two more go off in dustbins on Barakhamba Road and in the Central Park of Connaught Place. The Indian Mujahideen claims the attack by e-mail.',
  src: [BOMBS08],
  fx: [{ zone: [28.6499, 77.1911, 0.2], c: 'red', label: 'Ghaffar Market, 6.07 pm' }, { zone: [28.6298, 77.2250, 0.15], c: 'red', label: 'Barakhamba Road' }, { zone: [28.6328, 77.2197, 0.15], c: 'red', label: 'Central Park, Connaught Place' }] },

{ date: '2008-09-13', t: 'Blasts at Greater Kailash', k: 'disaster', g: 'Bombings of September 2008', at: [28.5503, 77.2351], wiki: 'Greater Kailash', span: 12,
  d: 'At 6.37 and 6.38 pm two bombs explode in the M-Block market of Greater Kailash-I. Four more are defused, one at India Gate. Police count 20 dead that weekend; later reports say 25 to 30, with about 100 injured.',
  src: [BOMBS08],
  fx: [{ zone: [28.5503, 77.2351, 0.2], c: 'red', label: 'M-Block market, Greater Kailash-I' }, { mark: INDIA_GATE, label: 'India Gate: bomb defused' }, { mark: [28.6328, 77.2197], label: 'Connaught Place' }] },

{ date: '2008-09-19', t: 'Shoot-out at Batla House', k: 'battle', war: 1, g: 'Bombings of September 2008', at: [28.5662, 77.2885], wiki: 'Batla House encounter case', span: 6,
  d: 'A police Special Cell team raids flat L-18 at Batla House, Jamia Nagar, at about 10.30 am. Two suspects in the bombings and Inspector Mohan Chand Sharma are killed. On 27 September a bomb in Mehrauli’s market kills three.',
  src: [['Batla House encounter case — Wikipedia', W('Batla_House_encounter_case')], ['Three killed as another explosion rocks Delhi — The National', 'https://www.thenationalnews.com/world/asia/three-killed-as-another-explosion-rocks-delhi-1.530792']],
  fx: [{ zone: [28.5662, 77.2885, 0.25], c: 'red', label: 'Batla House, Jamia Nagar (approx.)' }, { mark: [28.5585, 77.2812], label: 'Jamia Millia Islamia' }] },

{ date: '2009-07-12', t: 'Metro viaduct falls', k: 'disaster', at: [28.5544, 77.2339], wiki: 'Violet Line (Delhi Metro)', span: 6,
  d: 'At about 5 am a pier arm fails under a launching girder at Zamrudpur, on the line being built from Central Secretariat to Badarpur. Six workers die by most counts (five in first reports) and 15 are hurt; a crane topples next day.',
  src: [['Violet Line — Wikipedia', W('Violet_Line_(Delhi_Metro)')], ['Five killed in Delhi metro bridge collapse — Dawn/AP', 'https://www.dawn.com/news/477206']],
  fx: [{ zone: [28.5544, 77.2339, 0.25], c: 'red', label: 'Zamrudpur (approx.)' }, { path: [[28.6159, 77.2123], [28.5882, 77.2338], [28.5706, 77.2364], [28.5553, 77.2420], [28.5495, 77.2591]], c: 'purple', dash: 1, label: 'Line under construction (through its later stations)' }] },

{ date: '2009-11-12', t: 'Metro crosses to Noida', k: 'metro', at: [28.5708, 77.3261], wiki: 'Blue Line (Delhi Metro)', span: 16,
  d: 'The Blue Line, taken over the Yamuna to Yamuna Bank on 10 May, opens on to Noida City Centre: the first metro to leave Delhi for another state. A branch to Anand Vihar follows in January 2010 and reaches Vaishali, Ghaziabad, on 14 July 2011.',
  src: [['Blue Line — Wikipedia', W('Blue_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: BLUE, where: ([lon, lat]) => lon > 77.2505 && lon <= 77.3572 && !(lat > 28.6255 && lon > 77.2695), label: 'Indraprastha to Noida City Centre, 2009' }, { mark: [28.6233, 77.2680], label: 'Yamuna Bank' }, { mark: [28.5747, 77.3562], label: 'Noida City Centre' }] },

/* ───────────── 2010 – 2019 ───────────── */
{ date: '2010-04-03', t: 'Green Line to Mundka', k: 'metro', at: [28.6798, 77.0927], wiki: 'Green Line (Delhi Metro)', span: 20,
  d: 'The 15.1 km Green Line opens along the Rohtak Road from Inderlok to Mundka, through Punjabi Bagh, Paschim Vihar and Nangloi. It is the first standard-gauge line of the Delhi Metro; the earlier lines are broad gauge.',
  src: [['Green Line — Wikipedia', W('Green_Line_(Delhi_Metro)')]],
  fx: [{ metro: GRN, where: ([lon, lat]) => lon >= 77.0305 && lat > 28.6705, label: 'Inderlok to Mundka, 2010' }, { mark: [28.6727, 77.1692], label: 'Inderlok' }, { mark: [28.6824, 77.0306], label: 'Mundka' }] },

{ date: '2010-06-21', t: 'Metro reaches Gurgaon', k: 'metro', at: [28.4813, 77.0930], wiki: 'Yellow Line (Delhi Metro)', span: 24,
  d: 'The Yellow Line opens from Qutab Minar to HUDA City Centre in Gurgaon, at first cut off from the rest. The link from Central Secretariat through AIIMS, Hauz Khas and Saket opens on 3 September, a month before the Commonwealth Games.',
  src: [METRO, ['Yellow Line — Wikipedia', W('Yellow_Line_(Delhi_Metro)')]],
  fx: [{ metro: YEL, where: ([lon, lat]) => lat <= 28.6215 && lon <= 77.184, label: 'Qutab Minar to Gurgaon, June 2010' }, { metro: YEL, where: ([lon, lat]) => lat <= 28.6215 && lon > 77.184, c: 'white', label: 'Central Secretariat to Qutab Minar, September 2010' }, { mark: [28.5130, 77.1865], label: 'Qutab Minar' }, { mark: [28.4593, 77.0727], label: 'HUDA City Centre' }] },

{ date: '2010-07-03', t: 'Terminal 3', k: 'air', major: 1, at: T3, wiki: 'Indira Gandhi International Airport', lm: 'Airport T3', span: 9,
  d: 'Prime Minister Manmohan Singh inaugurates Terminal 3 of Indira Gandhi International Airport, built in 37 months for 34 million passengers a year. International flights move in from 28 July and full-service domestic airlines in November.',
  src: [['Manmohan Singh inaugurates IGI’s Terminal 3 — Oneindia', 'https://www.oneindia.com/2010/07/03/manmohansingh-inaugurates-igis-terminal3.html'], ['Indira Gandhi International Airport — Wikipedia', W('Indira_Gandhi_International_Airport')]],
  fx: [{ zone: [28.5579, 77.0835, 0.7], c: 'blue', label: 'Terminal 3' }, { mark: T1, label: 'Terminal 1' }, { road: GGN, c: 'white', label: 'Delhi–Gurgaon Expressway' }] },

{ date: '2010-09-21', t: 'A footbridge collapses', k: 'disaster', g: 'Commonwealth Games, 2010', at: JLN, wiki: 'Concerns and controversies at the 2010 Commonwealth Games', span: 4,
  d: 'Twelve days before the Games a footbridge being built beside Jawaharlal Nehru Stadium falls, injuring at least 23 people, mostly workers. Some nations threaten to stay away; in the end none withdraws.',
  src: [['Concerns and controversies at the 2010 Commonwealth Games — Wikipedia', W('Concerns_and_controversies_at_the_2010_Commonwealth_Games')], CWG],
  fx: [{ zone: [28.5829, 77.2344, 0.35], c: 'red', label: 'Jawaharlal Nehru Stadium: footbridge' }, { mark: [28.6107, 77.2733], label: 'Games Village' }] },

{ date: '2010-10-03', t: 'The Commonwealth Games open', k: 'sport', major: 1, g: 'Commonwealth Games, 2010', at: JLN, wiki: '2010 Commonwealth Games', lm: 'Nehru Stadium', span: 12,
  d: 'The nineteenth Commonwealth Games open at 7 pm in the rebuilt Jawaharlal Nehru Stadium: 4,352 athletes from 71 teams. Hours earlier the Violet Line opens from Central Secretariat past the stadium to Sarita Vihar.',
  src: [CWG, ['Delhi metro Line 6 opens — Railway Gazette', 'https://www.railwaygazette.com/delhi-metro-line-6-opens/35353.article']],
  fx: [{ zone: [28.5829, 77.2344, 0.35], c: 'green', label: 'Jawaharlal Nehru Stadium' }, { metro: VIO, where: ([lon, lat]) => lat > 28.529 && lat <= 28.616, label: 'Violet Line, opened 3 October' }, { mark: [28.6107, 77.2733], label: 'Games Village' }] },

{ date: '2010-10-14', t: 'India second with 101 medals', k: 'sport', g: 'Commonwealth Games, 2010', at: [28.6107, 77.2733], wiki: '2010 Commonwealth Games Village', span: 9,
  d: 'The Games close. India wins 101 medals, 38 of them gold, and finishes second to Australia, its best result. The Games Village, 1,168 flats on 63.5 hectares of the Yamuna’s east bank beside Akshardham, is sold as housing from 2011.',
  src: [CWG, ['2010 Commonwealth Games Village — Wikipedia', W('2010_Commonwealth_Games_Village')]],
  fx: [{ zone: [28.6107, 77.2733, 0.45], c: 'green', label: 'Games Village' }, { mark: AKSHARDHAM, label: 'Akshardham' }, { mark: JLN, label: 'Nehru Stadium' }] },

{ date: '2011-02-23', t: 'Airport Express', k: 'metro', at: [28.5919, 77.1617], wiki: 'Airport Express Line (Delhi Metro)', span: 22,
  d: 'Five months late for the Games, the Airport Express opens from New Delhi station to the airport and Dwarka Sector 21, built with Reliance Infrastructure. Shut for viaduct repairs from July 2012 to January 2013, it passes to the metro corporation on 1 July 2013.',
  src: [METRO, ['Airport Express Line — Wikipedia', W('Airport_Express_Line_(Delhi_Metro)')]],
  fx: [{ metro: AEX, where: ([lon]) => lon >= 77.061, label: 'Airport Express, 2011' }, { mark: [28.6425, 77.2231], label: 'New Delhi' }, { mark: [28.5565, 77.0867], label: 'IGI Airport' }, { mark: [28.5519, 77.0586], label: 'Dwarka Sector 21' }] },

{ date: '2011-08-19', t: 'Hazare’s fast at Ramlila Maidan', k: 'people', major: 1, at: RAMLILA, wiki: '2011 Indian anti-corruption movement', span: 6,
  d: 'Detained on 16 August before he can begin a hunger strike for a Jan Lokpal anti-corruption law, Anna Hazare leaves Tihar Jail on the 19th for Ramlila Maidan. He fasts there for twelve days, until 28 August, when Parliament accepts his three conditions.',
  src: [['2011 Indian anti-corruption movement — Wikipedia', W('2011_Indian_anti-corruption_movement')]],
  fx: [{ zone: [28.6419, 77.2307, 0.3], c: 'gold', label: 'Ramlila Maidan' }, { mark: JANTAR, label: 'Jantar Mantar: fast of April' }, { mark: INDIA_GATE, label: 'India Gate: celebration, 28 August' }] },

{ date: '2011-09-07', t: 'Bomb at the High Court', k: 'disaster', at: [28.6090, 77.2362], wiki: '2011 Delhi bombing', nophoto: 1, span: 4,
  d: 'At 10.14 am a bomb in a briefcase explodes among people queuing for passes at Gate 5 of the Delhi High Court. It kills 15 and injures 79. A smaller blast outside Gate 7 on 25 May hurt no one.',
  src: [['2011 Delhi bombing — Wikipedia', W('2011_Delhi_bombing')]],
  fx: [{ zone: [28.6090, 77.2362, 0.2], c: 'red', label: 'Delhi High Court, Gate 5' }, { mark: INDIA_GATE, label: 'India Gate' }] },

{ date: '2012-12-16', t: 'The 16 December case', k: 'people', g: 'December 2012', at: [28.5569, 77.1751], wiki: '2012 Delhi gang rape and murder', nophoto: 1, span: 9,
  d: 'A 22-year-old physiotherapy intern who boards a private bus at Munirka at about 9.30 pm is gang-raped and fatally injured as it drives through south Delhi. She dies in a Singapore hospital on 29 December. Four men are hanged on 20 March 2020.',
  src: [['2012 Delhi gang rape and murder — Wikipedia', W('2012_Delhi_gang_rape_and_murder')]],
  fx: [{ zone: [28.5569, 77.1751, 0.3], c: 'red', label: 'Munirka: the bus stop (approx.)' }, { road: 'Outer Ring Road', c: 'white', label: 'Outer Ring Road' }] },

{ date: '2012-12-22', t: 'Protest at India Gate', k: 'people', major: 1, g: 'December 2012', at: INDIA_GATE, wiki: '2012 Delhi gang rape and murder', nophoto: 1, span: 5,
  d: 'From 21 December thousands gather at India Gate and Raisina Hill; police use batons, water cannon and tear gas, and shut seven metro stations on the 22nd and nine on the 24th. A committee under Justice J.S. Verma reports on 23 January 2013.',
  src: [['2012 Delhi gang rape and murder — Wikipedia', W('2012_Delhi_gang_rape_and_murder')], ['Justice Verma Committee report summary — PRS', 'https://prsindia.org/report-summaries/justice-verma-committee-report-summary']],
  fx: [{ zone: [28.6129, 77.2293, 0.35], c: 'gold', label: 'India Gate' }, { zone: [28.6140, 77.2050, 0.35], c: 'gold', label: 'Raisina Hill' }, { path: [[28.6129, 77.2293], [28.6134, 77.2184], [28.6140, 77.2080]], c: 'white', label: 'Rajpath' }] },

{ date: '2013-11-14', t: 'Rapid Metro in Gurgaon', k: 'metro', at: [28.4981, 77.0893], wiki: 'Rapid Metro Gurgaon', span: 9,
  d: 'A privately financed light metro starts running in a loop from Sikanderpur, on the Yellow Line, round the offices of Cyber City. A second phase south along Golf Course Road to Sector 55–56 follows on 31 March 2017.',
  src: [['Rapid Metro Gurgaon — Wikipedia', W('Rapid_Metro_Gurgaon')]],
  fx: [{ metro: RAPID, where: ([lon, lat]) => lat > 28.483, label: 'Sikanderpur to Cyber City, 2013' }, { metro: RAPID, where: ([lon, lat]) => lat <= 28.483, c: 'white', label: 'To Sector 55–56, 2017' }, { mark: [28.4813, 77.0930], label: 'Sikanderpur' }] },

{ date: '2013-12-28', t: 'Forty-nine days of AAP', k: 'crown', major: 1, at: SECRETARIAT, wiki: '2013 Delhi Legislative Assembly election', whole: 1,
  d: 'In the election of 4 December the BJP and its ally win 32 of 70 seats, the year-old Aam Aadmi Party 28 and the Congress, in power since 1998, eight. Arvind Kejriwal is sworn in on 28 December and resigns on 14 February 2014.',
  src: [['2013 Delhi Legislative Assembly election — Wikipedia', W('2013_Delhi_Legislative_Assembly_election')], ['Arvind Kejriwal — Wikipedia', W('Arvind_Kejriwal')]],
  fx: [{ zone: [28.6299, 77.2511, 0.3], c: 'blue', label: 'Delhi Secretariat' }, { mark: JANTAR, label: 'Jantar Mantar' }] },

{ date: '2015-02-14', t: 'AAP wins 67 of 70', k: 'crown', at: RAMLILA, wiki: '2015 Delhi Legislative Assembly election', whole: 1,
  d: 'After a year of President’s Rule, Delhi votes on 7 February with a record turnout of 67.47 per cent. The Aam Aadmi Party wins 67 of 70 seats. Arvind Kejriwal takes the oath at Ramlila Maidan on 14 February.',
  src: [['2015 Delhi Legislative Assembly election — Wikipedia', W('2015_Delhi_Legislative_Assembly_election')], ['Arvind Kejriwal — Wikipedia', W('Arvind_Kejriwal')]],
  fx: [{ zone: [28.6419, 77.2307, 0.3], c: 'blue', label: 'Ramlila Maidan: swearing-in' }, { mark: SECRETARIAT, label: 'Delhi Secretariat' }] },

{ date: '2015-09-06', t: 'Metro to Faridabad', k: 'metro', at: [28.4486, 77.3081], wiki: 'Violet Line (Delhi Metro)', span: 20,
  d: 'Prime Minister Narendra Modi opens the Violet Line’s extension from Badarpur along the Mathura Road into Faridabad: about 14 km of viaduct and nine stations, the second metro line into Haryana. It reaches Ballabhgarh on 19 November 2018.',
  src: [['Violet Line — Wikipedia', W('Violet_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: VIO, where: ([lon, lat]) => lat <= 28.497 && lat >= 28.38, label: 'Badarpur to Faridabad, 2015' }, { metro: VIO, where: ([lon, lat]) => lat > 28.497 && lat <= 28.616, c: 'white', label: 'Opened 2010–11' }, { mark: [28.4227, 77.3103], label: 'Badhkal Mor' }] },

{ date: '2016-01-01', t: 'Odd and even', k: 'civic', at: ITO, wiki: 'Odd–even rationing', whole: 1,
  d: 'For the first fortnight of January private cars may be driven only on alternate days, by the last digit of the number plate, to cut winter smog. The scheme returns from 15 to 30 April 2016 and in November 2019.',
  src: [['Odd–even rationing — Wikipedia', W('Odd–even_rationing')], ['How the first two odd–even legs went — Down To Earth', 'https://www.downtoearth.org.in/air/odd-even-scheme-before-delhi-starts-third-leg-let-s-see-how-the-last-two-went-66721']],
  fx: [{ road: '^Ring Road$', c: 'gold', label: 'Ring Road' }, { road: 'Outer Ring Road', c: 'gold', label: 'Outer Ring Road' }, { mark: ITO, label: 'ITO' }] },

{ date: '2016-02-12', t: 'Arrests at JNU', k: 'edu', at: [28.5402, 77.1646], wiki: 'Jawaharlal Nehru University sedition row', span: 6,
  d: 'After a campus meeting on 9 February against the executions of Afzal Guru and Maqbool Bhat, at which slogans were allegedly raised, police arrest the students’ union president for sedition. The High Court grants him interim bail on 2 March.',
  src: [['Jawaharlal Nehru University sedition row — Wikipedia', W('Jawaharlal_Nehru_University_sedition_row')], ['Chronology of the 2016 JNU sedition case — The Week', 'https://www.theweek.in/news/india/2019/01/14/chronology-of-events-of-2016-jnu-sedition-case.html']],
  fx: [{ zone: [28.5402, 77.1646, 0.9], c: 'gold', label: 'Jawaharlal Nehru University' }] },

{ date: '2016-11-02', t: 'The worst smog in 17 years', k: 'disaster', at: ITO, wiki: 'Air pollution in Delhi', whole: 1,
  d: 'In the week after Diwali the weather office calls the smog of 2 November the worst in 17 years; fine particles average 696 micrograms per cubic metre that morning. All schools are shut for three days and building work is banned.',
  src: [['Delhi faces its worst smog in 17 years — Down To Earth', 'https://www.downtoearth.org.in/amp/story/air/delhi-faces-its-worst-smog-in-17-years-cse-calls-for-emergency-action-56218'], ['Air pollution in Delhi — Wikipedia', W('Air_pollution_in_Delhi')]],
  fx: [{ zone: [28.6400, 77.2200, 14], c: 'white', label: 'Smog over the city' }, { mark: ITO, label: 'ITO' }] },

{ date: '2017-12-25', t: 'Magenta Line, without drivers', k: 'metro', at: [28.5495, 77.2591], wiki: 'Magenta Line (Delhi Metro)', span: 22,
  d: 'The first part of the Magenta Line opens from Botanical Garden in Noida to Kalkaji Mandir; it is built for driverless trains. On 29 May 2018 the rest opens, under Hauz Khas and the domestic airport terminal to Janakpuri West.',
  src: [['Magenta Line — Wikipedia', W('Magenta_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: MAG, where: ([lon]) => lon > 77.258, label: 'Botanical Garden to Kalkaji Mandir, 2017' }, { metro: MAG, where: ([lon]) => lon <= 77.258, c: 'white', label: 'To Janakpuri West, May 2018' }, { mark: [28.5639, 77.3338], label: 'Botanical Garden' }, { mark: [28.6289, 77.0779], label: 'Janakpuri West' }] },

{ date: '2018-03-14', t: 'Pink Line round the Ring Road', k: 'metro', at: [28.6512, 77.1243], wiki: 'Pink Line (Delhi Metro)', span: 26,
  d: 'The Pink Line opens from Majlis Park down the western Ring Road to the university’s South Campus. By 31 December 2018 it runs through Lajpat Nagar and across the Yamuna to Shiv Vihar, but for a gap at Trilokpuri, closed on 6 August 2021.',
  src: [['Pink Line — Wikipedia', W('Pink_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: PINK, where: p => !pinkNew(p), label: 'Pink Line, 2018' }, { mark: MAJLIS, label: 'Majlis Park' }, { mark: [28.5696, 77.2385], label: 'Lajpat Nagar' }, { mark: SHIV_VIHAR, label: 'Shiv Vihar' }] },

{ date: '2018-05-27', t: 'Two expressways in a day', k: 'road', at: [28.6250, 77.3045], wiki: 'Eastern Peripheral Expressway', whole: 1,
  d: 'The Prime Minister opens the first 8.7 km of the Delhi–Meerut Expressway, fourteen lanes from Nizamuddin Bridge to the Uttar Pradesh border, and at Baghpat the 135 km Eastern Peripheral Expressway from Kundli to Palwal, meant to keep through lorries out of Delhi.',
  src: [['Eastern Peripheral Expressway — Wikipedia', W('Eastern_Peripheral_Expressway')], ['Delhi–Meerut Expressway — Wikipedia', W('Delhi–Meerut_Expressway')], ['PM dedicates two expressways — Press Information Bureau', 'https://pib.gov.in/PressReleasePage.aspx?PRID=1533604']],
  fx: [{ road: EPE, c: 'orange', label: 'Eastern Peripheral Expressway, 2018' }, { road: DME + '|National Highway 9 Bypass', c: 'gold', label: 'Delhi–Meerut Expressway' }] },

{ date: '2018-06-24', t: 'Metro to Bahadurgarh', k: 'metro', at: [28.6908, 76.9355], wiki: 'Green Line (Delhi Metro)', span: 16,
  d: 'The Green Line is extended 11.2 km from Mundka over the Tikri border to Bahadurgarh in Haryana, with seven stations. A branch from Ashok Park Main to Kirti Nagar has linked it with the Blue Line since 27 August 2011.',
  src: [['Green Line — Wikipedia', W('Green_Line_(Delhi_Metro)')]],
  fx: [{ metro: GRN, where: ([lon]) => lon < 77.0305, label: 'Mundka to Bahadurgarh, 2018' }, { metro: GRN, where: ([lon]) => lon >= 77.0305, c: 'white', label: 'Opened 2010–11' }, { mark: TIKRI, label: 'Tikri Border' }, { mark: [28.6975, 76.9192], label: 'Brigadier Hoshiyar Singh' }] },

{ date: '2018-11-04', t: 'Signature Bridge', k: 'road', at: [28.7053, 77.2340], wiki: 'Signature Bridge', lm: 'Signature Bridge', span: 8,
  d: 'Chief Minister Arvind Kejriwal opens the cable-stayed Yamuna bridge at Wazirabad, 675 m long with a pylon of 154 m, twice the height of the Qutb Minar. Proposed after 28 schoolchildren died in an accident on the old bridge in 1997, it cost ₹1,518 crore.',
  src: [['Signature Bridge — Wikipedia', W('Signature_Bridge')], ['Signature Bridge inaugurated — The Asian Age', 'https://www.asianage.com/amp/india/all-india/041118/delhis-eiffel-tower-signature-bridge-inaugurated-opens-to-public-tomorrow.html']],
  fx: [{ road: 'Signature Bridge', c: 'orange', label: 'Signature Bridge, 2018' }, { road: 'Wazirabad Road|Wazirabad Flyover', c: 'white', label: 'Wazirabad Road' }] },

{ date: '2018-11-19', t: 'The ring of expressways closes', k: 'road', at: [28.6500, 76.8700], wiki: 'Western Peripheral Expressway', whole: 1,
  d: 'The Prime Minister opens the last 83 km of the Western Peripheral Expressway, from Kundli to Manesar. With its eastern twin it makes a ring of about 270 km round Delhi through Haryana and Uttar Pradesh.',
  src: [['Western Peripheral Expressway — Wikipedia', W('Western_Peripheral_Expressway')], ['PM inaugurates Kundli–Manesar section — Press Information Bureau', 'https://pib.gov.in/PressReleasePage.aspx?PRID=1553220'], ['Eastern Peripheral Expressway — Wikipedia', W('Eastern_Peripheral_Expressway')]],
  fx: [{ road: WPE, c: 'orange', label: 'Western Peripheral Expressway, 2018' }, { road: EPE, c: 'gold', label: 'Eastern Peripheral Expressway' }] },

{ date: '2019-03-08', t: 'Metro to Ghaziabad and Noida', k: 'metro', at: [28.6706, 77.4155], wiki: 'Red Line (Delhi Metro)', whole: 1,
  d: 'The Red Line is extended from Dilshad Garden to Shaheed Sthal at Ghaziabad’s new bus stand; next day the Blue Line reaches Noida Electronic City. Noida’s own Aqua Line to Greater Noida has run since 25 January.',
  src: [['Red Line — Wikipedia', W('Red_Line_(Delhi_Metro)')], ['Blue Line — Wikipedia', W('Blue_Line_(Delhi_Metro)')], ['Aqua Line (Noida Metro) — Wikipedia', W('Aqua_Line_(Noida_Metro)')]],
  fx: [{ metro: RED, where: ([lon]) => lon > 77.321, label: 'Red Line to Shaheed Sthal' }, { metro: BLUE, where: ([lon, lat]) => lon > 77.3572 && lat < 28.6255 || lon > 77.36, label: 'Blue Line to Electronic City' }, { metro: AQUA, c: 'blue', label: 'Aqua Line' }] },

{ date: '2019-10-04', t: 'Grey Line to Najafgarh', k: 'metro', at: [28.6125, 76.9865], wiki: 'Grey Line (Delhi Metro)', span: 9,
  d: 'The shortest line of the metro opens from Dwarka to the old town of Najafgarh. Delayed by the pandemic, a last station at Dhansa Bus Stand opens on 18 September 2021.',
  src: [['Grey Line — Wikipedia', W('Grey_Line_(Delhi_Metro)')], METRO],
  fx: [{ metro: GREY, label: 'Grey Line, 2019–21' }, { mark: [28.6125, 76.9865], label: 'Najafgarh' }, { mark: [28.6119, 76.9785], label: 'Dhansa Bus Stand' }] },

{ date: '2019-12-08', t: 'Fire at Anaj Mandi', k: 'disaster', at: [28.6594, 77.2046], wiki: '2019 Delhi factory fire', span: 4,
  d: 'Fire breaks out before dawn in a building in Anaj Mandi used as a bag workshop, where about a hundred workers are asleep. The fire service is called at 5.22 am. Forty-three people die. The building had no fire clearance.',
  src: [['2019 Delhi factory fire — Wikipedia', W('2019_Delhi_factory_fire')]],
  fx: [{ zone: [28.6594, 77.2046, 0.2], c: 'red', label: 'Anaj Mandi' }] },

{ date: '2019-12-15', t: 'Jamia and Shaheen Bagh', k: 'people', g: 'Citizenship law protests, 2019–20', at: [28.5428, 77.3025], wiki: 'Shaheen Bagh protest', span: 8,
  d: 'After a march against the Citizenship (Amendment) Act, police enter Jamia Millia Islamia and its library; about two hundred people are hurt. That night a few local women begin a sit-in on the Kalindi Kunj road at Shaheen Bagh.',
  src: [['2019 Jamia Millia Islamia attack — Wikipedia', W('2019_Jamia_Millia_Islamia_attack')], ['Shaheen Bagh protest — Wikipedia', W('Shaheen_Bagh_protest')]],
  fx: [{ zone: [28.5585, 77.2812, 0.4], c: 'red', label: 'Jamia Millia Islamia' }, { zone: [28.5428, 77.3025, 0.3], c: 'gold', label: 'Shaheen Bagh sit-in' }] },

/* ───────────── 2020 – 2026 ───────────── */
{ date: '2020-02-11', t: 'AAP again: 62 seats', k: 'crown', at: RAMLILA, wiki: '2020 Delhi Legislative Assembly election', whole: 1,
  d: 'In the election of 8 February, on a turnout of 62.82 per cent, the Aam Aadmi Party wins 62 of 70 seats and the BJP eight. Arvind Kejriwal is sworn in for a third time at Ramlila Maidan on 16 February.',
  src: [['2020 Delhi Legislative Assembly election — Wikipedia', W('2020_Delhi_Legislative_Assembly_election')]],
  fx: [{ zone: [28.6419, 77.2307, 0.3], c: 'blue', label: 'Ramlila Maidan: swearing-in' }, { mark: SECRETARIAT, label: 'Delhi Secretariat' }] },

{ date: '2020-02-23', t: 'A sit-in at Jaffrabad', k: 'people', g: 'North East Delhi riots, 2020', war: 1, at: JAFFRABAD, wiki: '2020 Delhi riots', nophoto: 1, span: 7,
  d: 'Women opposing the citizenship law have blocked the Seelampur–Jaffrabad–Maujpur road. On 23 February a ruling-party leader at Maujpur demands that police clear it; after his ultimatum, stone-throwing between the law’s supporters and opponents begins.',
  src: [RIOTS],
  fx: [{ path: [[28.6698, 77.2668], JAFFRABAD, MAUJPUR], c: 'gold', label: 'Seelampur–Jaffrabad–Maujpur road' }, { zone: [28.6827, 77.2748, 0.25], c: 'gold', label: 'Jaffrabad sit-in' }, { mark: MAUJPUR, label: 'Maujpur' }] },

{ date: '2020-02-24', t: 'Violence across the north-east', k: 'battle', major: 1, g: 'North East Delhi riots, 2020', war: 1, at: CHAND_BAGH, wiki: '2020 Delhi riots', nophoto: 1, span: 9,
  d: 'Rioting spreads through Maujpur, Chand Bagh, Bhajanpura and Gokulpuri as crowds fight with stones, guns and petrol bombs; shops, houses and vehicles burn. Most deaths are from gunfire, and at first both sides kill.',
  src: [RIOTS],
  fx: [{ zone: [28.6921, 77.2797, 0.5], c: 'red', label: 'Maujpur' }, { zone: [28.7051, 77.2670, 0.5], c: 'red', label: 'Chand Bagh' }, { zone: [28.7036, 77.2626, 0.4], c: 'red', label: 'Bhajanpura' }, { zone: [28.7025, 77.2861, 0.5], c: 'red', label: 'Gokulpuri' }] },

{ date: '2020-02-25', t: 'Shiv Vihar and Mustafabad burn', k: 'battle', g: 'North East Delhi riots, 2020', war: 1, at: SHIV_VIHAR, wiki: '2020 Delhi riots', nophoto: 1, span: 8,
  d: 'By 25 February armed crowds are entering Muslim neighbourhoods. In Shiv Vihar houses and shops are attacked for three days, many firebombed with gas cylinders; in places residents fight back. Many families leave for their villages.',
  src: [RIOTS],
  fx: [{ zone: [28.7214, 77.2895, 0.6], c: 'red', label: 'Shiv Vihar' }, { zone: [28.7112, 77.2688, 0.6], c: 'red', label: 'Mustafabad' }, { mark: CHAND_BAGH, label: 'Chand Bagh' }] },

{ date: '2020-02-26', t: 'Fifty-three dead', k: 'people', g: 'North East Delhi riots, 2020', war: 1, at: [28.6820, 77.2740], wiki: '2020 Delhi riots', nophoto: 1, span: 10,
  d: 'Police move in strength on 26 February, after the High Court orders them to help the injured reach hospital. Fifty-three people are dead: 40 Muslims and 13 Hindus, by a police affidavit. Hundreds are wounded.',
  src: [RIOTS, ['Delhi Police affidavit on the riots — The Wire', 'https://thewire.in/politics/delhi-police-affidavit-shows-muslims-bore-brunt-of-riots-silent-on-who-targeted-them-and-why']],
  fx: [{ zone: [28.6990, 77.2760, 2.6], c: 'red', label: 'North East Delhi: area of the riots (approx.)' }, { mark: JAFFRABAD, label: 'Jaffrabad' }, { mark: SHIV_VIHAR, label: 'Shiv Vihar' }] },

{ date: '2020-03-24', t: 'Shaheen Bagh is cleared', k: 'people', g: 'Citizenship law protests, 2019–20', at: [28.5428, 77.3025], wiki: 'Shaheen Bagh protest', span: 8,
  d: 'As Delhi locks down against Covid-19, police remove the Shaheen Bagh protest camp after 101 days. Women had held the six-lane Kalindi Kunj road day and night since 15 December, closing a main route between Delhi and Noida.',
  src: [['Shaheen Bagh protest — Wikipedia', W('Shaheen_Bagh_protest')]],
  fx: [{ zone: [28.5428, 77.3025, 0.3], c: 'gold', label: 'Shaheen Bagh' }, { mark: [28.5429, 77.3101], label: 'Kalindi Kunj' }] },

{ date: '2020-03-28', t: 'Lockdown: the walk home', k: 'disaster', major: 1, g: 'Covid-19 in Delhi', at: ANAND_VIHAR, wiki: 'Impact of the COVID-19 pandemic on Indian migrant workers', whole: 1,
  d: 'Four days into the national lockdown, with trains and buses stopped, thousands of workers set out on foot for Uttar Pradesh and Bihar. A huge crowd gathers at Anand Vihar bus terminal, hoping for buses. Delhi’s first case was found on 2 March.',
  src: [['India grapples with migrant workers’ exodus — Al Jazeera', 'https://www.aljazeera.com/economy/2020/3/28/coronavirus-lockdown-india-grapples-with-migrant-workers-exodus'], ['Near Anand Vihar, thousands wait for buses — Scroll', 'https://scroll.in/latest/957567/in-photos-at-delhi-up-border-thousands-try-to-squeeze-into-limited-state-buses-to-get-back-home'], ['COVID-19 pandemic in Delhi — Wikipedia', W('COVID-19_pandemic_in_Delhi')]],
  fx: [{ zone: [28.6490, 77.3183, 0.4], c: 'red', label: 'Anand Vihar bus terminal' }, { arrow: [ANAND_VIHAR, [28.6600, 77.4000], [28.6700, 77.4900]], c: 'white', label: 'East, towards Uttar Pradesh and Bihar' }] },

{ date: '2020-11-27', t: 'Farmers camp at the borders', k: 'people', major: 1, g: 'Farmers at the borders, 2020–21', at: SINGHU, wiki: "2020–2021 Indian farmers' protest", whole: 1,
  d: 'Farmers marching on Delhi from Punjab and Haryana against three farm laws are met on 26–27 November with barricades, tear gas and water cannon. Refusing a ground at Burari, they settle on the highways at Singhu and Tikri, and soon at Ghazipur.',
  src: [FARMERS],
  fx: [{ arrow: [[28.9300, 77.0900], SINGHU], c: 'green', label: 'From Punjab, by the Grand Trunk Road' }, { arrow: [[28.7000, 76.7600], TIKRI], c: 'green', label: 'From Haryana, by the Rohtak Road' }, { zone: [28.8525, 77.1297, 0.8], c: 'green', label: 'Singhu' }, { zone: [28.6880, 76.9641, 0.8], c: 'green', label: 'Tikri' }, { zone: [28.6317, 77.3186, 0.8], c: 'green', label: 'Ghazipur' }] },

{ date: '2021-01-26', t: 'Tractors reach the Red Fort', k: 'people', g: 'Farmers at the borders, 2020–21', at: RED_FORT, wiki: "2021 Indian farmers' Republic Day protest", whole: 1,
  d: 'On Republic Day tractor parades leave the three camps. Some break from the agreed routes; one protester dies at ITO, and at the Red Fort farmers’ union flags and the Sikh Nishan Sahib are raised on the rampart. Police report 394 officers injured.',
  src: [['2021 Indian farmers’ Republic Day protest — Wikipedia', W("2021_Indian_farmers'_Republic_Day_protest")], FARMERS],
  fx: [{ arrow: [SINGHU, [28.7260, 77.1627], [28.6687, 77.2281], RED_FORT], c: 'green', label: 'From Singhu (route approx.)' }, { arrow: [GHAZIPUR, [28.6250, 77.2780], ITO], c: 'green', label: 'From Ghazipur (route approx.)' }, { arrow: [TIKRI, [28.6824, 77.0647], [28.6730, 77.1461]], c: 'green', label: 'From Tikri (route approx.)' }, { zone: [28.6558, 77.2408, 0.3], c: 'red', label: 'Red Fort' }] },

{ date: '2021-04-23', t: 'Hospitals run out of oxygen', k: 'disaster', major: 1, g: 'Covid-19 in Delhi', at: [28.6977, 77.1098], wiki: 'COVID-19 pandemic in Delhi', whole: 1,
  d: 'Delhi records 28,395 cases on 20 April and hospitals beg for oxygen. Sir Ganga Ram Hospital reports 25 deaths on 22–23 April, Jaipur Golden 21 the next night (police later dispute the cause there), Batra twelve on 1 May.',
  src: [['No oxygen: 12 die at Delhi hospital — The Tribune', 'https://www.tribuneindia.com/news/nation/no-o2-12-die-at-delhi-hospital-246882'], ['Police and hospital differ on Jaipur Golden deaths — The Tribune', 'https://www.tribuneindia.com/news/delhi/no-death-due-to-oxygen-shortage-at-jaipur-golden-hospital-police-tells-court-management-differs-292366'], ['28,395 new cases in Delhi — Lokmat Times', 'https://www.lokmattimes.com/national/highest-single-day-spike-of-28395-new-covid-19-cases-277-deaths-in-delhi'], ['COVID-19 pandemic in Delhi — Wikipedia', W('COVID-19_pandemic_in_Delhi')]],
  fx: [{ zone: [28.6977, 77.1098, 0.4], c: 'red', label: 'Jaipur Golden Hospital, Rohini' }, { zone: [28.6385, 77.1897, 0.4], c: 'red', label: 'Sir Ganga Ram Hospital' }, { zone: [28.5136, 77.2456, 0.4], c: 'red', label: 'Batra Hospital' }] },

{ date: '2021-12-11', t: 'The farmers go home', k: 'people', g: 'Farmers at the borders, 2020–21', at: SINGHU, wiki: "2020–2021 Indian farmers' protest", whole: 1,
  d: 'The government announces the repeal of the farm laws on 19 November and Parliament passes it on the 29th. The unions call off the protest on 9 December; from the 11th the camps at Singhu, Tikri and Ghazipur are taken down.',
  src: [['India farmers leave protest sites — Al Jazeera', 'https://www.aljazeera.com/news/2021/12/13/india-farmers-protest-sites-deaths-msp-pending-demands'], FARMERS],
  fx: [{ zone: [28.8525, 77.1297, 0.8], c: 'white', label: 'Singhu' }, { zone: [28.6880, 76.9641, 0.8], c: 'white', label: 'Tikri' }, { zone: [28.6317, 77.3186, 0.8], c: 'white', label: 'Ghazipur' }] },

{ date: '2022-05-13', t: 'Fire at Mundka', k: 'disaster', at: [28.6866, 77.0223], wiki: '2022 Delhi fire', span: 5,
  d: 'Fire starts on the first floor of a four-storey office and commercial building near Mundka metro station and traps the people above. Twenty-seven die and more than fifty are rescued. The building had no fire clearance.',
  src: [['2022 Delhi fire — Wikipedia', W('2022_Delhi_fire')]],
  fx: [{ zone: [28.6866, 77.0223, 0.3], c: 'red', label: 'Mundka' }, { metro: GRN, c: 'white', label: 'Green Line' }] },

{ date: '2022-05-22', t: 'One corporation again', k: 'civic', at: [28.6412, 77.2277], wiki: 'Municipal Corporation of Delhi', whole: 1,
  d: 'The North, South and East municipal corporations, split apart in 2012, are merged by an Act of Parliament into a single Municipal Corporation of Delhi with 250 wards. Elections due in April were put off for the merger.',
  src: [['Municipal Corporation of Delhi — Wikipedia', W('Municipal_Corporation_of_Delhi')]],
  fx: [{ zone: [28.6412, 77.2277, 0.25], c: 'gold', label: 'Civic Centre' }] },

{ date: '2022-06-19', t: 'Tunnel under Pragati Maidan', k: 'road', at: [28.6168, 77.2408], wiki: 'Bharat Mandapam', span: 5,
  d: 'The Prime Minister opens a road tunnel under the Pragati Maidan exhibition ground, with five underpasses, as the Pragati Maidan Integrated Transit Corridor. Most reports give its length as 1.3 km; the works cost over ₹920 crore.',
  src: [['PM Modi inaugurates Pragati Maidan corridor project — Outlook', 'https://www.outlookindia.com/national/pm-modi-inaugurates-delhi-s-pragati-maidan-corridor-project-news-203268'], ['Road tunnel at Pragati Maidan — Outlook', 'https://www.outlookindia.com/national/india-s-first-road-tunnel-at-pragati-maidan-expected-to-cut-commute-time-by-15-mins-news-203336']],
  fx: [{ zone: [28.6168, 77.2408, 0.5], c: 'orange', label: 'Tunnel under Pragati Maidan' }, { road: '^Mathura Road', c: 'white', label: 'Mathura Road' }] },

{ date: '2022-09-08', t: 'Rajpath becomes Kartavya Path', k: 'civic', at: [28.6134, 77.2184], wiki: 'Rajpath', span: 5,
  d: 'The Prime Minister opens the relaid ceremonial avenue from Rashtrapati Bhavan to India Gate, with new lawns, walks and canals, and renames it Kartavya Path. It is the first finished part of the Central Vista scheme, begun in February 2021.',
  src: [['Kartavya Path (Rajpath) — Wikipedia', W('Rajpath')], ['Central Vista Redevelopment Project — Wikipedia', W('Central_Vista_Redevelopment_Project')]],
  fx: [{ path: [[28.6140, 77.2080], [28.6134, 77.2184], INDIA_GATE], c: 'gold', label: 'Kartavya Path' }, { mark: INDIA_GATE, label: 'India Gate' }, { mark: [28.6140, 77.2050], label: 'Raisina Hill' }] },

{ date: '2022-12-07', t: 'AAP takes the Corporation', k: 'crown', at: [28.6412, 77.2277], wiki: '2022 Municipal Corporation of Delhi election', whole: 1,
  d: 'In the first election to the reunited corporation, on 4 December, the Aam Aadmi Party wins 134 of 250 wards, the BJP 104 and the Congress nine. Shelly Oberoi is elected mayor on 22 February 2023.',
  src: [['2022 Delhi Municipal Corporation election — Wikipedia', W('2022_Delhi_Municipal_Corporation_election')], ['Municipal Corporation of Delhi — Wikipedia', W('Municipal_Corporation_of_Delhi')]],
  fx: [{ zone: [28.6412, 77.2277, 0.25], c: 'blue', label: 'Civic Centre' }] },

{ date: '2023-05-28', t: 'A new Parliament House', k: 'civic', major: 1, at: [28.6172, 77.2100], wiki: 'Parliament House, New Delhi', lm: 'New Parliament', span: 4,
  d: 'The Prime Minister inaugurates a new Parliament House beside the building of 1927, part of the Central Vista scheme. It is first used for business on 19 September 2023. The government later puts its cost at ₹1,275 crore.',
  src: [['Parliament House, New Delhi — Wikipedia', W('Parliament_House,_New_Delhi')]],
  fx: [{ zone: [28.6172, 77.2100, 0.2], c: 'gold', label: 'New Parliament House' }, { mark: PARLIAMENT, label: 'Old Parliament House, 1927' }] },

{ date: '2023-07-13', t: 'The Yamuna at 208.66 metres', k: 'water', major: 1, at: LOHA_PUL, wiki: '2023 North India floods', whole: 1,
  d: 'After record rain upstream the Yamuna reaches 208.66 m at the Old Railway Bridge, passing the mark of 207.49 m set in 1978. Water reaches ITO, the Supreme Court and the Red Fort’s walls; over 20,000 people are moved and three water works shut.',
  src: [['Yamuna claims back Delhi — Down To Earth', 'https://www.downtoearth.org.in/natural-disasters/yamuna-claims-back-delhi-river-inundated-city-with-less-water-than-previous-flood-years-here-is-why-90644'], ['2023 North India floods — Wikipedia', W('2023_North_India_floods')], ['Schools and colleges closed till 16 July — News On AIR', 'https://newsonair.gov.in/schools-colleges-and-universities-in-delhi-closed-till-16th-july-in-view-of-waterlogging-in-several-areas/']],
  fx: [{ mark: LOHA_PUL, label: 'Old Railway Bridge: 208.66 m' }, { zone: [28.6294, 77.2413, 0.6], c: 'blue', label: 'ITO' }, { zone: [28.6558, 77.2440, 0.5], c: 'blue', label: 'Behind the Red Fort' }, { zone: [28.6235, 77.2425, 0.3], c: 'blue', label: 'Supreme Court' }] },

{ date: '2023-09-09', t: 'The G20 at Bharat Mandapam', k: 'civic', at: MANDAPAM, wiki: '2023 G20 New Delhi summit', lm: 'Bharat Mandapam', span: 6,
  d: 'The eighteenth G20 summit, the first in India, meets on 9–10 September at Bharat Mandapam, the convention centre built at Pragati Maidan for over ₹2,600 crore. The African Union is admitted as a permanent member.',
  src: [['2023 G20 New Delhi summit — Wikipedia', W('2023_G20_New_Delhi_summit')], ['Bharat Mandapam — Wikipedia', W('Bharat_Mandapam')]],
  fx: [{ zone: [28.6194, 77.2425, 0.45], c: 'gold', label: 'Bharat Mandapam, Pragati Maidan' }, { mark: INDIA_GATE, label: 'India Gate' }] },

{ date: '2023-09-17', t: 'Yashobhoomi at Dwarka', k: 'civic', at: [28.5549, 77.0446], wiki: 'Yashobhoomi', lm: 'Yashobhoomi', span: 7,
  d: 'The Prime Minister opens the first phase of Yashobhoomi, a convention and exhibition centre in Dwarka Sector 25, built for ₹5,400 crore. The Airport Express is extended about 2 km to a station beneath it, and takes passengers from 3 pm.',
  src: [['PM Modi inaugurates Metro’s Airport Line extension — The Tribune', 'https://www.tribuneindia.com/news/delhi/pm-modi-inaugurates-metros-airport-line-extension-545315'], ['Yashobhoomi — Wikipedia', W('Yashobhoomi')]],
  fx: [{ zone: [28.5549, 77.0446, 0.5], c: 'gold', label: 'Yashobhoomi' }, { metro: AEX, where: ([lon]) => lon < 77.061, label: 'Airport Express extension, 2023' }, { metro: AEX, where: ([lon]) => lon >= 77.061, c: 'white', label: 'Airport Express' }] },

{ date: '2023-10-20', t: 'Namo Bharat: the first trains', k: 'rail', at: [28.6726, 77.4137], wiki: 'Delhi–Meerut Regional Rapid Transit System', span: 16,
  d: 'At Sahibabad the Prime Minister flags off India’s first regional rapid transit trains, built for 160 km/h, on a 17 km priority section through Ghaziabad to Duhai Depot. The line is extended to Modinagar on 6 March 2024 and Meerut South on 18 August.',
  src: [['PM Modi flags off India’s first RRTS train — The Tribune', 'https://www.tribuneindia.com/news/india/pm-modi-flags-off-indias-first-rrts-train-from-up-says-similar-services-will-be-in-haryana-rajasthan-soon-555055'], RRTSW],
  fx: [{ metro: RRTS, where: ([lon, lat]) => lon >= 77.3675 && !(lat > 28.7316 && (lon > 77.477 || lat < 28.732)), label: 'Sahibabad to Duhai Depot, 2023' }, { mark: SAHIBABAD, label: 'Sahibabad' }, { mark: [28.6726, 77.4137], label: 'Ghaziabad' }, { mark: [28.7423, 77.4676], label: 'Duhai Depot' }] },

{ date: '2024-03-11', t: 'Dwarka Expressway, Haryana side', k: 'road', at: [28.4800, 77.0000], wiki: 'Dwarka Expressway', span: 22,
  d: 'The Prime Minister opens the Haryana section of the Dwarka Expressway, about 19 km from the Delhi border past Basai to Kherki Daula on the Jaipur highway, at some ₹4,100 crore. It runs west of the older Delhi–Gurgaon Expressway.',
  src: [['19 km section of Dwarka Expressway in Haryana — The Tribune', 'https://www.tribuneindia.com/news/haryana/pm-modi-to-inaugurate-19-km-long-section-of-dwarka-expressway-in-haryana-on-march-11-599167'], ['Dwarka Expressway — Wikipedia', W('Dwarka_Expressway')]],
  fx: [{ road: DWK, c: 'orange', label: 'Dwarka Expressway' }, { road: GGN, c: 'white', label: 'Delhi–Gurgaon Expressway' }] },

{ date: '2024-03-21', t: 'A chief minister arrested', k: 'crown', at: SECRETARIAT, wiki: 'Arvind Kejriwal', whole: 1,
  d: 'The Enforcement Directorate arrests Arvind Kejriwal over Delhi’s withdrawn liquor policy of 2021–22: the first serving chief minister in India to be arrested. He stays in office in custody, with interim bail from 10 May to 1 June, during the general election.',
  src: [['Arvind Kejriwal — Wikipedia', W('Arvind_Kejriwal')]],
  fx: [{ mark: SECRETARIAT, label: 'Delhi Secretariat' }, { mark: [28.6320, 77.2344], label: 'Rouse Avenue Courts' }] },

{ date: '2024-05-29', t: 'Heat, and a faulty 52.9°C', k: 'disaster', at: [28.5844, 77.2058], wiki: '2024 Indian heat wave', whole: 1,
  d: 'An automatic station at Mungeshpur reports 52.9°C, which would be an Indian record; the weather office finds its sensor read about 3°C high. Other stations reach 45.2 to 49.1°C that day, and Safdarjung’s 46.8°C is reported as its highest in 79 years.',
  src: [['Malfunctioning sensor behind Mungeshpur reading — The Tribune', 'https://www.tribuneindia.com/news/delhi/malfunctioning-sensor-behind-mungeshpur-temperature-reading-626996'], ['Safdarjung records 46.8°C — Deccan Herald', 'https://deccanherald.com/amp/story/india%2Fdelhi%2Fdelhi-cooks-under-record-breaking-temperatures-safdarjung-observatory-records-468-degree-celsius-highest-in-79-years-3043528'], ['2024 Indian heat wave — Wikipedia', W('2024_Indian_heat_wave')]],
  fx: [{ mark: [28.8181, 76.9725], label: 'Mungeshpur: 52.9°C, in error' }, { mark: [28.5844, 77.2058], label: 'Safdarjung: 46.8°C' }, { zone: [28.6400, 77.1500, 16], c: 'orange', label: 'Heatwave' }] },

{ date: '2024-06-28', t: 'Airport canopy falls in the rain', k: 'disaster', at: T1, wiki: 'Indira Gandhi International Airport', span: 8,
  d: 'About 5 am, in the heaviest June day’s rain for 88 years (228 mm at Safdarjung), the canopy over the departure forecourt of Terminal 1 falls on waiting cars. A cab driver is killed and several people are hurt.',
  src: [['Roof collapses at Delhi airport after heavy rain: 1 dead — The Tribune', 'https://www.tribuneindia.com/news/delhi/roof-collapses-at-delhi-airport-after-heavy-rain-1-dead-6-hurt-634929/'], ['Highest single-day June rainfall in 88 years — Scroll', 'https://scroll.in/latest/1069909/delhi-sees-highest-single-day-june-rainfall-in-88-years']],
  fx: [{ zone: [28.5640, 77.1176, 0.4], c: 'red', label: 'Terminal 1' }, { mark: T3, label: 'Terminal 3' }] },

{ date: '2024-07-27', t: 'A basement floods', k: 'disaster', at: [28.6372, 77.1824], wiki: 'Rajendra Nagar, Delhi', span: 5,
  d: 'Rainwater from the street pours into the basement library of a civil-service coaching centre in Old Rajinder Nagar; three students drown. The Corporation seals basements in the area, and on 2 August the High Court hands the inquiry to the CBI.',
  src: [['CBI to probe coaching centre deaths in Delhi — The Tribune', 'https://www.tribuneindia.com/news/india/cbi-to-probe-coaching-centre-deaths-in-delhi/'], ['Basements of 13 coaching institutes sealed — News On AIR', 'https://www.newsonair.gov.in/mcd-seals-basements-of-13-civil-services-coaching-institutes-in-old-rajendra-nagar-following-death-of-3-students-due-to-flooding']],
  fx: [{ zone: [28.6372, 77.1824, 0.4], c: 'blue', label: 'Old Rajinder Nagar (locality approx.)' }] },

{ date: '2024-09-21', t: 'Kejriwal resigns; Atishi sworn in', k: 'crown', at: RAJ_NIWAS, wiki: 'Atishi Marlena', whole: 1,
  d: 'Granted bail by the Supreme Court on 13 September, Arvind Kejriwal resigns on the 17th. Atishi, a minister in his government, is sworn in at Raj Niwas on 21 September to serve until the election due in February 2025.',
  src: [['Atishi takes oath as Delhi’s youngest CM — The Tribune', 'https://www.tribuneindia.com/news/delhi/atishi-takes-oath-as-delhis-youngest-cm/'], ['SC grants bail to Delhi CM Arvind Kejriwal — News On AIR', 'https://www.newsonair.gov.in/sc-grants-bail-to-delhi-cm-arvind-kejriwal/']],
  fx: [{ zone: [28.6721, 77.2206, 0.25], c: 'blue', label: 'Raj Niwas: swearing-in' }, { mark: SECRETARIAT, label: 'Delhi Secretariat' }] },

{ date: '2024-11-18', t: 'Air quality index at 494', k: 'disaster', at: ITO, wiki: 'Air pollution in Delhi', whole: 1,
  d: 'The air quality index is 484 at 8 am, “severe plus”, and the day’s average is put at 494. The strictest stage of the pollution plan, Stage IV, applies from that morning, and all school classes but the tenth and twelfth go online.',
  src: [['Delhi chokes under severe-plus air quality — The Tribune', 'https://www.tribuneindia.com/news/delhi/delhi-chokes-under-severe-plus-air-quality-amid-dense-fog'], ['Delhi chokes on an AQI of 494 — The Wire', 'https://thewire.in/environment/delhi-chokes-on-a-severe-aqi-of-494-more-restrictions-in-place-to-curb-pollution']],
  fx: [{ zone: [28.6400, 77.2200, 16], c: 'white', label: 'Smog over the city' }, { mark: ITO, label: 'ITO' }] },

{ date: '2025-01-05', t: 'Namo Bharat enters Delhi', k: 'rail', at: NEW_ASHOK, wiki: 'Delhi–Meerut Regional Rapid Transit System', span: 18,
  d: 'The Prime Minister opens 13 km of the rapid rail line from Sahibabad through Anand Vihar to New Ashok Nagar: 55 km now run to Meerut South. The same day the Magenta Line gains one station, Krishna Park Extension, the first of its fourth phase.',
  src: [['PM Modi inaugurates 13-km section of Delhi–Meerut RRTS corridor — The Tribune', 'https://www.tribuneindia.com/news/pm-modi-inaugurates-13-km-section-of-delhi-meerut-rrts-corridor'], RRTSW, ['Magenta Line — Wikipedia', W('Magenta_Line_(Delhi_Metro)')]],
  fx: [{ metro: RRTS, where: ([lon, lat]) => lon < 77.3675 && !(lon < 77.302 && lat < 28.60), label: 'Sahibabad to New Ashok Nagar, 2025' }, { metro: RRTS, where: ([lon]) => lon >= 77.3675, c: 'white', label: 'Opened 2023–24' }, { metro: MAG4, where: ([lon, lat]) => lat <= 28.68, label: 'Magenta Line to Krishna Park Extension' }, { mark: ANAND_VIHAR, label: 'Anand Vihar' }] },

{ date: '2025-02-08', t: 'The BJP returns after 27 years', k: 'crown', major: 1, at: RAMLILA, wiki: '2025 Delhi Legislative Assembly election', whole: 1,
  d: 'In the election of 5 February the BJP wins 48 of 70 seats and the Aam Aadmi Party 22; Arvind Kejriwal loses New Delhi by 4,089 votes. Rekha Gupta, member for Shalimar Bagh, is sworn in as chief minister at Ramlila Maidan on 20 February.',
  src: [['2025 Delhi Legislative Assembly election — Wikipedia', W('2025_Delhi_Legislative_Assembly_election')], ['Delhi verdict: saffron rise, Kejri fall — The Tribune', 'https://www.tribuneindia.com/news/delhi/delhi-verdict-saffron-rise-kejri-fall/']],
  fx: [{ zone: [28.6419, 77.2307, 0.3], c: 'orange', label: 'Ramlila Maidan: swearing-in, 20 February' }, { mark: SECRETARIAT, label: 'Delhi Secretariat' }] },

{ date: '2025-02-15', t: 'Crush at New Delhi station', k: 'disaster', at: [28.6410, 77.2215], wiki: '2025 New Delhi railway station crowd crush', span: 4,
  d: 'On a Saturday night, with crowds bound for the Kumbh Mela at Prayagraj, people fall on the stairs of a footbridge at platforms 14 and 15. Eighteen die and 15 are injured. The government later says a passenger’s large headload fell and tripped others.',
  src: [['2025 New Delhi railway station crowd crush — Wikipedia', W('2025_New_Delhi_railway_station_crowd_crush')], ['Person with big headload fell on others: government — The Tribune', 'https://www.tribuneindia.com/news/india/probe-found-person-with-big-headload-fell-on-others-led-to-stampede-at-new-delhi-station-govt/']],
  fx: [{ zone: [28.6410, 77.2215, 0.25], c: 'red', label: 'New Delhi station, platforms 14–15' }] },

{ date: '2025-05', t: 'The wettest May', k: 'disaster', at: [28.5844, 77.2058], wiki: 'Climate of Delhi', whole: 1,
  d: 'Storms on 2, 17, 21 and 25 May give Safdarjung 188.9 mm of rain, the most for any May; the old mark was 165 mm in 2008. At least ten people die in storms, and there is no heatwave day, against six in May 2024.',
  src: [['Delhi records wettest May — The Week/PTI', 'https://www.theweek.in/wire-updates/national/2025/05/30/nrg9-dl-ld-weather.html']],
  fx: [{ mark: [28.5844, 77.2058], label: 'Safdarjung: 188.9 mm' }, { zone: [28.6400, 77.1800, 14], c: 'blue', label: 'Storms over the city' }] },

{ date: '2025-08-06', t: 'Ministries leave the old blocks', k: 'civic', at: [28.6154, 77.2218], wiki: 'Kartavya Bhavan', span: 4,
  d: 'The Prime Minister opens Kartavya Bhavan-3, the first of ten office blocks planned along Kartavya Path as a common central secretariat. It houses the ministries of Home Affairs, External Affairs, Rural Development and Petroleum, among others.',
  src: [['PM Modi inaugurates Kartavya Bhavan — The Tribune', 'https://www.tribuneindia.com/news/india/pm-modi-inaugurates-kartavya-bhavan/'], ['Kartavya Bhavan — Wikipedia', W('Kartavya_Bhavan')]],
  fx: [{ zone: [28.6154, 77.2218, 0.2], c: 'gold', label: 'Kartavya Bhavan-3' }, { mark: [28.6150, 77.2058], label: 'South Block' }, { path: [[28.6140, 77.2080], [28.6134, 77.2184], INDIA_GATE], c: 'white', label: 'Kartavya Path' }] },

{ date: '2025-08-17', t: 'A third ring road', k: 'road', major: 1, at: [28.6824, 77.0306], wiki: 'Urban Extension Road-II', whole: 1,
  d: 'The Prime Minister opens Urban Extension Road-II, an expressway round the west of the city from Alipur past Mundka and Najafgarh towards the airport, and the 10.1 km Delhi section of the Dwarka Expressway. Together they cost about ₹11,000 crore.',
  src: [['PM Modi inaugurates two highways worth ₹11,000 crore — The Tribune', 'https://www.tribuneindia.com/news/delhi/traffic-jams-in-delhi-to-be-a-thing-of-the-past-as-pm-modi-inaugurates-2-highways-worth-rs-11000-crore'], ['Urban Extension Road-II — Wikipedia', W('Urban_Extension_Road-II')]],
  fx: [{ road: UER, c: 'orange', label: 'Urban Extension Road-II, 2025' }, { road: DWK, c: 'gold', label: 'Dwarka Expressway' }, { mark: [28.7973, 77.1387], label: 'Alipur' }, { mark: [28.6824, 77.0306], label: 'Mundka' }] },

{ date: '2025-09-04', t: 'The Yamuna floods again', k: 'water', at: LOHA_PUL, wiki: 'Old Yamuna Bridge', whole: 1,
  d: 'The river peaks at 207.48 m at the Old Railway Bridge on the morning of 4 September, more than two metres over the danger mark. Water stands near the Secretariat, Kashmere Gate and Civil Lines; officials count about 10,000 people in tents and shelters.',
  src: [['Yamuna swells past 207 metres in Delhi — The Tribune', 'https://www.tribuneindia.com/news/delhi/yamuna-swells-past-207-metres-in-delhi-floodwater-inundates-nearby-areas'], ['Yamuna water level recedes — News On AIR', 'https://www.newsonair.gov.in/yamuna-water-level-recedes-but-remains-above-danger-mark-in-delhi']],
  fx: [{ mark: LOHA_PUL, label: 'Old Railway Bridge: 207.48 m' }, { zone: [28.6680, 77.2300, 0.5], c: 'blue', label: 'Kashmere Gate' }, { zone: [28.6299, 77.2511, 0.4], c: 'blue', label: 'Near the Secretariat' }] },

{ date: '2025-09-27', t: 'World Para Athletics', k: 'sport', at: JLN, wiki: '2025 World Para Athletics Championships', span: 5,
  d: 'The twelfth World Para Athletics Championships, the first in India, run to 5 October at Jawaharlal Nehru Stadium. Brazil heads the table; India finishes tenth with 22 medals, six of them gold, its best.',
  src: [['2025 World Para Athletics Championships — Wikipedia', W('2025_World_Para_Athletics_Championships')], ['India ends with 22 medals — News On AIR', 'https://www.newsonair.gov.in/india-ends-world-para-athletics-championships-with-22-medals-including-6-gold/']],
  fx: [{ zone: [28.5829, 77.2344, 0.35], c: 'green', label: 'Jawaharlal Nehru Stadium' }] },

{ date: '2025-10-28', t: 'Seeding the clouds', k: 'tech', at: [28.7298, 77.1996], wiki: 'Air pollution in Delhi', whole: 1,
  d: 'The Delhi government and IIT Kanpur fly two cloud-seeding sorties, the first from Kanpur and the second from Meerut, over Burari, north Karol Bagh, Mayur Vihar and Badli, hoping rain will wash out the post-Diwali smog. The weather office records no rain.',
  src: [['Delhi’s first cloud-seeding trial — The Tribune', 'https://www.tribuneindia.com/news/delhi/delhi-likely-to-conduct-1st-cloud-seeding-trial-today-to-combat-air-pollution'], ['Why is New Delhi making it rain artificially? — Al Jazeera', 'https://www.aljazeera.com/features/2025/10/29/why-is-new-delhi-making-it-rain-artificially']],
  fx: [{ arrow: [[28.5600, 77.5400], [28.6400, 77.3400], [28.7298, 77.1996]], c: 'white', label: 'Aircraft from Kanpur' }, { mark: [28.7298, 77.1996], label: 'Burari' }, { mark: [28.6041, 77.2895], label: 'Mayur Vihar' }, { mark: [28.7446, 77.1383], label: 'Badli' }] },

{ date: '2025-11-10', t: 'Car bomb by the Red Fort', k: 'disaster', major: 1, war: 1, at: [28.6561, 77.2359], wiki: '2025 Delhi Red Fort blast', nophoto: 1, span: 4,
  d: 'At 6.52 pm a car explodes near Gate 1 of Lal Qila metro station. Police reported 15 dead within a week; the investigating agency’s chargesheet counts 11. Investigators name the driver, a doctor killed in the blast, and charge nine others in May 2026.',
  src: [['2025 Delhi Red Fort blast — Wikipedia', W('2025_Delhi_Red_Fort_blast')], ['Toll rises to 15 — The Tribune', 'https://www.tribuneindia.com/news/delhi/red-fort-blast-death-toll-rises-to-15-as-two-more-succumb'], ['NIA files chargesheet against ten — Deccan Herald', 'https://www.deccanherald.com/india/delhi/red-fort-blast-nia-files-7500-page-chargesheet-against-10-accused-4002474'], ['India charges 10 for 2025 Delhi car bomb — Gulf News', 'https://gulfnews.com/world/asia/india/india-charges-10-for-deadly-2025-delhi-car-bomb-2-1.500541538']],
  fx: [{ zone: [28.6561, 77.2359, 0.2], c: 'red', label: 'Explosion, near Lal Qila metro station' }, { mark: RED_FORT, label: 'Red Fort' }] },

{ date: '2025-12-13', t: 'Stage IV, again', k: 'disaster', at: ITO, wiki: 'Air pollution in Delhi', whole: 1,
  d: 'With the index at 431 at 4 pm and 446 by six (496 at Bawana, 488 at Anand Vihar), the air-quality commission orders the strictest curbs across the capital region. They last until 24 December, when the index falls to 271.',
  src: [['Stage IV GRAP activated — News On AIR', 'https://www.newsonair.gov.in/delhi-ncr-air-quality-worsens-stage-iv-grap-activated'], ['Stage IV restrictions revoked — News On AIR', 'https://www.newsonair.gov.in/grap-stage-iv-restrictions-revoked-in-ncr-with-immediate-effect']],
  fx: [{ zone: [28.6400, 77.2200, 16], c: 'white', label: 'Smog over the city' }, { mark: ANAND_VIHAR, label: 'Anand Vihar: 488' }] },

{ date: '2026-02-12', t: 'T20 World Cup at Kotla', k: 'sport', at: KOTLA, wiki: "2026 Men's T20 World Cup", span: 5,
  d: 'Arun Jaitley Stadium, the old Feroz Shah Kotla, stages six matches of the T20 World Cup between 10 February and 1 March. India beat Namibia here by 93 runs on 12 February and go on to win the cup at Ahmedabad on 8 March.',
  src: [["2026 Men's T20 World Cup — Wikipedia", W("2026_Men's_T20_World_Cup")], ['T20 World Cup: the Delhi matches — CricToday', 'https://crictoday.com/cricket/feature-cricket/t20-world-cup-delhi-matches//amp']],
  fx: [{ zone: [28.6378, 77.2431, 0.25], c: 'green', label: 'Arun Jaitley Stadium' }] },

{ date: '2026-02-13', t: 'The Prime Minister’s office moves', k: 'civic', at: [28.6113, 77.2095], wiki: "Prime Minister's Office (India)", span: 4,
  d: 'The Prime Minister inaugurates Seva Teerth, a new complex for his office, the Cabinet Secretariat and the National Security Council Secretariat; the office leaves South Block. Kartavya Bhavan 1 and 2 open for Finance, Defence and other ministries.',
  src: [['PM Modi inaugurates Seva Teerth complex — News On AIR', 'https://www.newsonair.gov.in/pm-modi-inaugurates-seva-teerth-complex-in-delhi-says-it-marks-transformation-of-mindset-of-power-into-a-spirit-of-service/'], ['Kartavya Bhavan — Wikipedia', W('Kartavya_Bhavan')]],
  fx: [{ zone: [28.6113, 77.2095, 0.3], c: 'gold', label: 'Seva Teerth, beside Vayu Bhavan (approx.)' }, { mark: [28.6150, 77.2058], label: 'South Block' }, { path: [[28.6140, 77.2080], [28.6134, 77.2184], INDIA_GATE], c: 'white', label: 'Kartavya Path' }] },

{ date: '2026-02-16', t: 'AI Impact Summit', k: 'tech', at: MANDAPAM, wiki: 'India AI Impact Summit 2026', span: 6,
  d: 'Delegations from more than a hundred countries meet at Bharat Mandapam from 16 to 21 February for the fourth world summit on artificial intelligence, after Bletchley Park, Seoul and Paris. Its closing New Delhi Declaration is endorsed by 88 countries and organisations.',
  src: [['India AI Impact Summit 2026 — Wikipedia', W('India_AI_Impact_Summit_2026')], ['Summit adopts New Delhi Declaration — News On AIR', 'https://www.newsonair.gov.in/india-ai-impact-summit-2026-adopts-new-delhi-declaration']],
  fx: [{ zone: [28.6194, 77.2425, 0.45], c: 'gold', label: 'Bharat Mandapam' }] },

{ date: '2026-02-22', t: 'Delhi to Meerut in an hour', k: 'rail', major: 1, at: SARAI_KK, wiki: 'Delhi–Meerut Regional Rapid Transit System', whole: 1,
  d: 'The Prime Minister opens the last sections of the 82 km Namo Bharat line: about 5 km across the Yamuna from New Ashok Nagar to Sarai Kale Khan, and Meerut South to Modipuram. Trains take about 58 minutes end to end.',
  src: [['Modi inaugurates completed Delhi–Meerut RRTS — Railway Gazette', 'https://www.railwaygazette.com/passenger/modi-inaugurates-completed-delhi-meerut-rrts/70512.article'], ['Namo Bharat corridor completed — Gulf News', 'https://gulfnews.com/world/asia/india/modi-flags-off-india-s-fastest-metro-completes-delhi-meerut-namo-bharat-corridor-1.500451616']],
  fx: [{ metro: RRTS, where: ([lon, lat]) => lon < 77.302 && lat < 28.60, label: 'Sarai Kale Khan to New Ashok Nagar, 2026' }, { metro: RRTS, where: ([lon, lat]) => !(lon < 77.302 && lat < 28.60), c: 'white', label: 'Opened 2023–25, on to Meerut' }, { mark: SARAI_KK, label: 'Sarai Kale Khan' }, { mark: NEW_ASHOK, label: 'New Ashok Nagar' }] },

{ date: '2026-02-27', t: 'Liquor policy case thrown out', k: 'civic', at: [28.6320, 77.2344], wiki: '2022 Delhi liquor policy case', span: 5,
  d: 'A special judge at Rouse Avenue Courts discharges Arvind Kejriwal, Manish Sisodia and every other accused in the CBI’s case over the 2021–22 liquor policy, finding no prima facie case. The CBI challenges the order; its petition is still before the High Court in December.',
  src: [['Kejriwal, Sisodia discharged in liquor policy case — LiveLaw', 'https://www.livelaw.in/news-updates/arvind-kejriwal-discharged-liquor-policy-manish-sisodia-cbi-524848'], ['CBI defends its plea against the discharge, December 2026 — The Hans India', 'https://www.thehansindia.com/news/cities/new-delhi/excise-case-cbi-defends-maintainability-of-plea-in-hc-against-discharge-of-kejriwal-sisodia-1152603'], ['Delhi court discharges Kejriwal, Sisodia — Onmanorama', 'https://www.onmanorama.com/news/india/2026/02/27/delhi-court-discharges-arvind-kejriwal-manish-sisodia-excise-corruption-case.amp.html']],
  fx: [{ zone: [28.6320, 77.2344, 0.2], c: 'gold', label: 'Rouse Avenue Courts' }, { mark: SECRETARIAT, label: 'Delhi Secretariat' }] },

{ date: '2026-03-08', t: 'The Pink Line becomes a ring', k: 'metro', major: 1, at: MAJLIS, wiki: 'Pink Line (Delhi Metro)', whole: 1,
  d: 'The Prime Minister opens 12.3 km of the Pink Line from Majlis Park over the Yamuna to Maujpur, closing a 71.5 km loop, India’s first ring metro, and 9.9 km of the Magenta Line from Deepali Chowk to Majlis Park. Trains run from 3 pm.',
  src: [['PM launches two new corridors of Delhi Metro — News On AIR', 'https://www.newsonair.gov.in/pm-modi-launches-multiple-development-projects-worth-rs-33500-cr-including-two-new-corridors-of-delhi-metro'], ['First ring line becomes operational — Outlook Traveller', 'https://www.outlooktraveller.com/News/delhi-metro-expands-again-as-new-corridors-open-and-first-ring-line-becomes-operational'], ['Pink Line — Wikipedia', W('Pink_Line_(Delhi_Metro)')]],
  fx: [{ metro: PINK, where: pinkNew, label: 'Majlis Park to Maujpur, 2026' }, { metro: PINK4, label: 'Majlis Park to Maujpur, 2026' }, { metro: PINK, where: p => !pinkNew(p), c: 'white', label: 'Pink Line, 2018–21' }, { metro: MAG4, where: ([lon, lat]) => lat > 28.68, label: 'Magenta Line: Deepali Chowk to Majlis Park' }] },

{ date: '2026-04-14', t: 'Expressway to Dehradun', k: 'road', at: AKSHARDHAM, wiki: 'Delhi–Dehradun Expressway', whole: 1,
  d: 'The Prime Minister opens the whole 210 km Delhi–Dehradun Expressway, cutting the drive from six hours to about two and a half. It starts at Akshardham, runs elevated for 6.4 km from Geeta Colony to Khajuri Khas, and meets the Eastern Peripheral Expressway near Baghpat.',
  src: [['Delhi–Dehradun Expressway opens — Swarajya', 'https://swarajyamag.com/amp/story/news-brief%2Fdelhidehradun-expressway-opens-210-km-corridor-cuts-travel-time-to-25-hours-features-wildlife-corridor-and-smart-traffic-systems'], ['Delhi–Dehradun Expressway — Wikipedia', W('Delhi–Dehradun_Expressway')]],
  fx: [{ road: DDN, c: 'orange', label: 'Delhi–Dehradun Expressway, 2026' }, { road: EPE, c: 'white', label: 'Eastern Peripheral Expressway' }, { mark: AKSHARDHAM, label: 'Akshardham' }] },

{ date: '2026-06-03', t: 'Hotel fire at Hauz Rani', k: 'disaster', at: [28.5295, 77.2101], wiki: '2026 Delhi hotel fire', span: 5,
  d: 'A morning fire in a seven-level guest house at Hauz Rani, Malviya Nagar, kills 22 people by the police count (23 in one year-end report). Thirteen were foreigners, many in Delhi for treatment at the hospitals nearby; eight of the dead belonged to one family.',
  src: [['21 killed, 26 injured in Delhi hotel fire — Outlook', 'https://www.outlookindia.com/national/21-killed-26-injured-in-delhi-hotel-fire-near-malviya-nagar-hospitals'], ['Chargesheet in the fire that claimed 22 lives — LawBeat', 'https://lawbeat.in/news-updates/malviya-nagar-hotel-fire-delhi-police-files-chargesheet-against-owner-accountant-cook-1627677'], ['2026 Delhi hotel fire — Wikipedia', W('2026_Delhi_hotel_fire')]],
  fx: [{ zone: [28.5295, 77.2101, 0.3], c: 'red', label: 'Hauz Rani (approx.)' }, { mark: [28.5291, 77.2048], label: 'Malviya Nagar metro' }] },

{ date: '2026-07-20', t: 'March on Parliament', k: 'people', at: JANTAR, wiki: 'Sansad Chalo march', span: 5,
  d: 'On the first day of the monsoon session a youth march from Jantar Mantar over leaked examination papers clashes with police, who use batons and tear gas. Police count about 60 protesters and 118 officers hurt. The education minister resigns on 25 July.',
  src: [['Sansad Chalo march — Wikipedia', W('Sansad_Chalo_march')], ['Thousands march on Indian parliament — Al Jazeera', 'https://aljazeera.com/news/2026/7/20/police-attack-cockroach-activists-as-thousands-march-on-indian-parliament'], ['Delhi’s year of rubble, fires, stormy street protests — The Hans India/PTI', 'https://www.thehansindia.com/news/cities/new-delhi/delhis-year-of-rubble-fires-stormy-street-protests-1156633']],
  fx: [{ arrow: [JANTAR, [28.6230, 77.2140], [28.6190, 77.2110]], c: 'gold', label: 'Along Parliament Street' }, { zone: [28.6271, 77.2164, 0.2], c: 'gold', label: 'Jantar Mantar' }, { mark: [28.6172, 77.2100], label: 'Parliament' }] },

{ date: '2026-07-31', t: 'A riots verdict', k: 'civic', g: 'North East Delhi riots, 2020', at: [28.6553, 77.2963], wiki: '2020 Delhi riots', nophoto: 1, span: 10,
  d: 'Karkardooma Courts sentence a former municipal councillor and four others to life imprisonment for the murder of an Intelligence Bureau employee at Chand Bagh in February 2020; he is acquitted of conspiracy. The High Court admits his appeal in September.',
  src: [['Tahir Hussain gets life imprisonment — LiveLaw', 'https://www.livelaw.in/news-updates/delhi-riots-tahir-hussain-life-imprisonment-ankit-sharma-murder-case-543789'], ['High Court issues notice on the appeal — LiveLaw', 'https://www.livelaw.in/high-court/delhi-high-court/tahir-hussain-ankit-sharma-murder-appeal-against-conviction-delhi-riots-548216']],
  fx: [{ zone: [28.6553, 77.2963, 0.25], c: 'gold', label: 'Karkardooma Courts' }, { mark: CHAND_BAGH, label: 'Chand Bagh' }] },

{ date: '2026-08-17', t: 'Badminton’s world championships', k: 'sport', at: IG_ARENA, wiki: '2026 BWF World Championships', span: 5,
  d: 'The world badminton championships are played at the Indira Gandhi Indoor Stadium from 17 to 23 August. Alex Lanier becomes France’s first men’s singles champion and An Se-young of Korea wins the women’s singles; India’s one medal is a women’s doubles bronze.',
  src: [['2026 BWF World Championships — Wikipedia', W('2026_BWF_World_Championships')], ['World Championships wrap — Outlook', 'https://www.outlookindia.com/sports/badminton/bwf-world-championships-2026-wrap-winners-treesa-jolly-gayatri-gopichand-bronze-french-dominance-alex-lanier-an-se-young-highlights']],
  fx: [{ zone: [28.6311, 77.2494, 0.25], c: 'green', label: 'Indira Gandhi Indoor Stadium' }] },

{ date: '2026-09-06', t: 'Hostel collapses at Satya Niketan', k: 'disaster', at: [28.5878, 77.1685], wiki: '2026 Satya Niketan building collapse', span: 5,
  d: 'About 1.30 pm a five-storey students’ hostel near the university’s South Campus collapses during work on its basement. Seven people die, five of them students. The fire service logs 394 building-collapse calls in Delhi from January to October, 32 of them fatal.',
  src: [['Teams search for survivors after Delhi building collapse — Al Jazeera', 'https://aljazeera.com/news/2026/9/7/india-teams-search-for-survivors-after-delhi-building-collapse-kills-six'], ['2026 Satya Niketan building collapse — Wikipedia', W('2026_Satya_Niketan_building_collapse')], ['Delhi’s year of rubble, fires, stormy street protests — The Hans India/PTI', 'https://www.thehansindia.com/news/cities/new-delhi/delhis-year-of-rubble-fires-stormy-street-protests-1156633']],
  fx: [{ zone: [28.5878, 77.1685, 0.25], c: 'red', label: 'Satya Niketan' }] },

{ date: '2026-09-12', t: 'BRICS summit', k: 'civic', at: MANDAPAM, wiki: '18th BRICS summit', span: 6,
  d: 'India chairs the eighteenth BRICS summit at Bharat Mandapam on 12–13 September. Xi Jinping, on his first visit to India in seven years, and Vladimir Putin attend; a 140-paragraph New Delhi Declaration is adopted on the first day.',
  src: [['18th BRICS summit — Wikipedia', W('18th_BRICS_summit')], ['Xi arrives in New Delhi for BRICS summit — The Nation', 'https://www.nationthailand.com/news/world/40070955'], ['BRICS summit begins in New Delhi — News On AIR', 'https://newsonair.gov.in/brics-summit-under-indias-presidency-begins-in-new-delhi/']],
  fx: [{ zone: [28.6194, 77.2425, 0.45], c: 'gold', label: 'Bharat Mandapam' }, { mark: INDIA_GATE, label: 'India Gate' }] },

{ date: '2026-10-10', t: 'The centre is sealed', k: 'people', at: JANTAR, wiki: '2026 anti-CEC protests', span: 7,
  d: 'To stop a rally against the Chief Election Commissioner over the revision of electoral rolls, the authorities shut 45 metro stations, cancel trains and detain protesters: about 1,000 by first police figures, some 7,000 in press reports. The opposition rallies on 1 November.',
  src: [['2026 anti-CEC protests — Wikipedia', W('2026_anti-CEC_protests')], ['45 metro stations shut, trains cancelled — Gulf Today', 'https://www.gulftoday.ae/news/2026/10/10/1000-protesters-including-cockroach-leaders-detained-across-delhi-45-metro-stations-shut-trains-cancelled'], ['Around 7,000 reported detained — Oneindia', 'https://www.oneindia.com/india/cjp-protest-41-000-security-personnel-deployed-7-000-detained-delhis-massive-protest-crackdown-8231621.html'], ['2026: major protests of the year — Udayavani', 'https://udayavani.com/specials/2026-year-ender-major-protests-that-brought-india-to-the-streets-017877?lang=en']],
  fx: [{ zone: [28.6271, 77.2164, 0.25], c: 'red', label: 'Jantar Mantar' }, { zone: [28.6419, 77.2307, 0.3], c: 'gold', label: 'Ramlila Maidan: rally of 1 November' }] },

{ date: '2026-11-08', t: 'Diwali under the smog', k: 'disaster', at: ITO, wiki: 'Air pollution in Delhi', whole: 1,
  d: 'The Supreme Court again allows only “green” fireworks, three hours a day on 7 and 8 November. The city’s index is 376 on Diwali; next morning 15 stations read “severe”, Sonia Vihar 449. Offices work at half strength from 5 to 20 November.',
  src: [['Smog blankets New Delhi as Diwali firecrackers worsen air quality — Al Jazeera', 'https://www.aljazeera.com/news/2026/11/9/smog-blankets-new-delhi-as-diwali-firecrackers-worsen-air-quality'], ['Delhi air pollution after Diwali — Outlook', 'https://www.outlookindia.com/national/delhi-air-pollution-after-diwali-thick-smog-chokes-capital-delhi-aqi-severe-air-quality-firecracker-smoke-grap-stage-3'], ['Half of office staff to work from home, 5–20 November — Devdiscourse/PTI', 'https://www.devdiscourse.com/article/headlines/3999917-caqm-orders-50-per-cent-work-from-home-in-delhi-ncr-offices-restricts-construction-activities-from-november-5-to-20']],
  fx: [{ zone: [28.6400, 77.2200, 16], c: 'white', label: 'Smog over the city' }, { mark: [28.7087, 77.2425], label: 'Sonia Vihar: 449' }] },

{ date: '2026-12-21', t: 'Bus crash at Sangam Vihar', k: 'disaster', at: [28.5158, 77.2501], wiki: 'Delhi Transport Corporation', span: 6,
  d: 'A city electric bus on route 440, turning at the Hamdard signal on the Mehrauli–Badarpur Road, runs into vehicles and people waiting at the lights. Eight are killed and over thirty injured. The government says it will consider speed limits for buses on crowded roads.',
  src: [['Eight killed as bus rams into vehicles — Deccan Herald', 'https://deccanherald.com/india/delhi/eight-killed-36-injured-as-speeding-dtc-bus-ploughs-into-vehicles-in-delhi-4262780'], ['Delhi government considers restricting bus speeds — Telangana Today', 'https://telanganatoday.com/delhi-govt-considers-restricting-bus-speeds-following-accident-that-killed-eight']],
  fx: [{ zone: [28.5158, 77.2501, 0.3], c: 'red', label: 'Hamdard Nagar signal (approx.)' }, { road: 'Mehrauli Badarpur Road', c: 'white', label: 'Mehrauli–Badarpur Road' }] }
];
})();
