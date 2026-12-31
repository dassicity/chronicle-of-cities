/* Delhi junctions, 1526 – 1799. Coordinates are [lat, lon].
   k = icon kind · at = site · lm = landmark label left on the map afterwards · wiki = Wikipedia article (photo + source)
   fx = diagram: arrow / path / zone [lat, lon, radius km] / mark / poly / road · war = firelight · major = large tick
   Army routes, camps, the limits of Shergarh and the line of Shahjahanabad's wall are drawn from written descriptions: approximate.
   Panipat, Karnal, Agra, Sikandarabad and the Punjab lie off the map; arrows start at the edge nearest to them. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_'));
const WS = t => [t + ' — Wikipedia', W(t)];
const SMITH = ['South on the Jumna to Agra (Baburnama essay) — Smithsonian National Museum of Asian Art', 'https://asia-archive.si.edu/essays/memoir-07/'];
const SRDC = ['Delhi 1500–1600 — Shahjahanabad Redevelopment Corporation, Govt of NCT of Delhi', 'https://srdc.delhi.gov.in/en/srdc/1500-1600'];
const JDMC = ['The Making of an Imperial City — Perspectives, Janki Devi Memorial College', 'https://perspectives-jdmc.in/the-making-of-an-imperial-city/'];
const RAHIM_SRC = ['Rahim’s Tomb conservation — Nizamuddin Urban Renewal Initiative (Aga Khan Trust for Culture)', 'https://www.nizamuddinrenewal.org/conservation/rahims-tomb/conservation.php'];
// sites
const PURANA_QILA = [28.6094, 77.2442], SHER_MANDAL = [28.6086, 77.2450], KUHNA = [28.6100, 77.2450];
const LAL_DARWAZA = [28.6087, 77.2390], KHOONI = [28.6360, 77.2410], KHAIR = [28.6076, 77.2399], KOTLA = [28.6355, 77.2450];
const NIZAMUDDIN = [28.5914, 77.2420], ATGAH = [28.5915, 77.2422], HUMAYUN_TOMB = [28.5933, 77.2507], ARAB_SERAI = [28.5914, 77.2483];
const RAHIM = [28.5881, 77.2480], BARAPULLAH = [28.5842, 77.2534];
const QUTB = [28.5244, 77.1855], BANDA = [28.5209, 77.1808], ADHAM = [28.5235, 77.1823], HAUZ_KHAS = [28.5537, 77.1926], TUGHLAQABAD = [28.5119, 77.2608];
const RED_FORT = [28.6561, 77.2408], FORT_GATE = [28.6559, 77.2385], DIWAN_KHAS = [28.6564, 77.2436], DIWAN_AM = [28.6557, 77.2423], SALIMGARH = [28.6610, 77.2400];
const FATEHPURI = [28.6567, 77.2223], TOWN_HALL = [28.6572, 77.2275], SUNEHRI = [28.6561, 77.2319], SIS_GANJ = [28.6558, 77.2325];
const JAMA = [28.6507, 77.2334], AKBARABADI = [28.6499, 77.2379], LAL_MANDIR = [28.6558, 77.2363], SARMAD = [28.6510, 77.2347];
const DARIBA = [28.6546, 77.2334], HAUZ_QAZI = [28.6498, 77.2258], AJMERI = [28.6463, 77.2240], MADRASA = [28.6458, 77.2220], ZEENAT = [28.6466, 77.2449];
const KASHMIRI = [28.6668, 77.2290], QUDSIA = [28.6708, 77.2291], SUNEHRI_FORT = [28.6505, 77.2395];
const TIS_HAZARI = [28.6662, 77.2181], MALKA_GANJ = [28.6764, 77.2089], ROSHANARA = [28.6733, 77.1993], SHALIMAR = [28.7206, 77.1542];
const MAJNU = [28.6959, 77.2281], BARARI = [28.7560, 77.2300], NARELA = [28.8465, 77.0857], LONI = [28.7317, 77.2901], SHAHDARA = [28.6734, 77.2899];
const RAKAB = [28.6190, 77.2047], BANGLA = [28.6262, 77.2092], JANTAR = [28.6271, 77.2164], TALKATORA = [28.6210, 77.1938];
const SAFDARJUNG = [28.5893, 77.2105], NAJAF_TOMB = [28.5809, 77.2136], NAJAFGARH = [28.6125, 76.9865], PALAM = [28.5919, 77.0828];
const FARIDABAD = [28.4109, 77.3114], GHAZIABAD = [28.6712, 77.4120], BAHADURGARH = [28.6933, 76.9332], HINDON = [28.6720, 77.3950];
const EDGE_N = [28.8750, 77.0950];
// approximate line of the wall of Shahjahanabad (as WALLS in eras.js) and the street of Chandni Chowk
const WALL = [[28.6668, 77.2290], [28.6668, 77.2218], [28.6615, 77.2152], [28.6570, 77.2135], [28.6500, 77.2160], [28.6445, 77.2205], [28.6410, 77.2315], [28.6410, 77.2405], [28.6465, 77.2455], [28.6560, 77.2450], [28.6615, 77.2425], [28.6645, 77.2365], [28.6668, 77.2290]];
const CHOWK = [FORT_GATE, [28.6561, 77.2319], [28.6565, 77.2275], [28.6567, 77.2228]];
// approaches: the Lahore road from the north-west, the Agra road from the south-south-east, the Doab from the east, the Rewari road from the south-west
const FROM_NORTH = [[29.0400, 77.0300], [28.8800, 77.1000], [28.7800, 77.1500], [28.7200, 77.1750]];
const FROM_AGRA = [[28.2500, 77.3800], [28.4100, 77.3150], [28.5000, 77.3000], [28.5600, 77.2700]];
const FROM_EAST = [[28.6000, 77.6400], [28.6300, 77.4500], [28.6500, 77.3200], [28.6560, 77.2600]];
const FROM_SW = [[28.2600, 76.9000], [28.4200, 77.0200], [28.5200, 77.1200], [28.5900, 77.1800]];
const TO_NORTH = [[28.6700, 77.2250], [28.7300, 77.1750], [28.8000, 77.1400], [28.8900, 77.0900]];
const GT = '^(Grand Trunk Road|G\\.?T\\.? Road|GT Road)$';
const HEMU = 'Hemu and Akbar, 1556', NADIR = 'Nadir Shah in Delhi, 1739', AFGHAN = 'Afghans and Marathas, 1757–61';
const TEGH = 'Guru Tegh Bahadur, 1675', RETURN = 'Shah Alam’s return, 1771–72', SIKHS = 'The Sikhs in Delhi, 1783', QADIR = 'Ghulam Qadir, 1788';

window.EVENTS2 = [
{ date: '1526-04-24', t: 'Babur at Delhi', k: 'crown', major: 1, at: NIZAMUDDIN, wiki: 'Babur', span: 45,
  d: 'Babur beats Sultan Ibrahim Lodi at Panipat on 21 April 1526 and reaches Delhi on the 24th. He visits Nizamuddin’s shrine, the Qutb Minar, Hauz Khas and Tughlaqabad. On Friday 27 April the sermon is read in his name; next day he marches for Agra.',
  src: [WS('First Battle of Panipat'), SMITH, WS('Babur')],
  fx: [{ arrow: FROM_NORTH.concat([[28.6600, 77.2300], NIZAMUDDIN]), c: 'red', label: 'Babur’s army from Panipat, north of the map' },
       { mark: NIZAMUDDIN, label: 'Nizamuddin’s shrine' }, { mark: QUTB, label: 'Qutb Minar' }, { mark: HAUZ_KHAS, label: 'Hauz Khas' }, { mark: TUGHLAQABAD, label: 'Tughlaqabad' },
       { arrow: [[28.5850, 77.2550], [28.5000, 77.3000], [28.4000, 77.3300]], c: 'white', label: 'On to Agra, 28 April' }] },

{ date: '1533', t: 'Humayun founds Dinpanah', k: 'fort', major: 1, at: PURANA_QILA, lm: 'Purana Qila', wiki: 'Purana Qila', span: 8,
  d: 'Humayun founds a walled city, Dinpanah, “refuge of the faith”, on a mound beside the Yamuna in 1533; the chronicler Khwandamir describes it. Its citadel, today’s Purana Qila, has walls 18 metres high and about 1.5 km round, with three gates.',
  src: [WS('Purana Qila'), SRDC],
  fx: [{ zone: [28.6095, 77.2437, 0.45], c: 'gold', label: 'Dinpanah: the citadel (Purana Qila)' }, { mark: NIZAMUDDIN, label: 'Nizamuddin’s shrine' },
       { mark: KOTLA, label: 'Firoz Shah’s Kotla, the older city' }] },

{ date: '1540-05-17', t: 'Sher Shah takes Delhi', k: 'crown', at: PURANA_QILA, wiki: 'Sher Shah Suri', span: 14,
  d: 'Sher Shah Sur defeats Humayun at Kannauj on 17 May 1540 and occupies Agra and Delhi; Humayun flees to Lahore. Sher Shah strengthens Dinpanah and lays out a city, Shergarh, around it. The Lal Darwaza and the Kabuli (Khooni) Darwaza are its surviving gates.',
  src: [WS('Sher Shah Suri'), WS('Gates of Delhi'), WS('Khooni Darwaza')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6020, 77.2470]]), c: 'purple', label: 'Sher Shah’s army from Kannauj and Agra' },
       { arrow: [[28.6200, 77.2380], [28.7200, 77.1750], [28.8700, 77.1000]], c: 'white', label: 'Humayun flees towards Lahore' },
       { zone: [28.6220, 77.2410, 1.7], c: 'purple', label: 'Shergarh (extent approximate)' },
       { mark: LAL_DARWAZA, label: 'Lal Darwaza (Sher Shah Gate)' }, { mark: KHOONI, label: 'Kabuli or Khooni Darwaza' }] },

{ date: '1541', t: 'The Qila-i-Kuhna mosque', k: 'temple', at: KUHNA, lm: 'Qila-i-Kuhna Mosque', wiki: 'Qila-i-Kuhna Mosque', span: 5,
  d: 'Sher Shah builds a mosque for his own use inside the fort, usually dated 1541; the chronicler Abbas Sarwani says 1540. It is 51 metres long, with five arched bays in red sandstone and marble. Some scholars think Humayun began it.',
  src: [WS('Qila-i-Kuhna Mosque'), SRDC],
  fx: [{ mark: KUHNA, label: 'Qila-i-Kuhna mosque' }, { mark: SHER_MANDAL, label: 'Sher Mandal' }, { zone: [28.6095, 77.2437, 0.45], c: 'purple', label: 'Sher Shah’s citadel' }] },

{ y: 1545, disp: 'c. 1540–45', t: 'The Grand Trunk Road', k: 'road', at: LAL_DARWAZA, wiki: 'Grand Trunk Road', whole: 1,
  d: 'Sher Shah rebuilds the old highway across north India, realigned to Sonargaon in Bengal and Rohtas in the Punjab, with sarais, wells, shade trees and brick kos minars for milestones. It is called Sadak-e-Azam, the Great Road. He dies at Kalinjar on 22 May 1545.',
  src: [WS('Grand Trunk Road'), WS('Kos Minar'), WS('Sher Shah Suri')],
  fx: [{ road: GT, c: 'gold', label: 'Grand Trunk Road (present alignment)' }, { road: '^Mathura Road$', c: 'gold', label: 'Mathura Road: the highway to Agra' },
       { zone: [28.6095, 77.2437, 0.5], c: 'purple', label: 'Shergarh' }] },

{ date: '1546', t: 'Salimgarh, a fort on an island', k: 'fort', at: SALIMGARH, lm: 'Salimgarh', wiki: 'Salimgarh Fort', span: 10,
  d: 'Islam Shah Sur, Sher Shah’s son, builds a fort in 1546 on what is then an island in the Yamuna, commanding the river approach to Delhi. Humayun later renames it Nurgarh. Aurangzeb turns it into a state prison.',
  src: [WS('Salimgarh Fort')],
  fx: [{ zone: [28.6610, 77.2400, 0.3], c: 'purple', label: 'Salimgarh, on its island' }, { mark: PURANA_QILA, label: 'Shergarh citadel' }] },

{ date: '1555-07-23', t: 'Humayun regains his throne', k: 'crown', at: PURANA_QILA, wiki: 'Humayun', span: 30,
  d: 'After fifteen years away, Humayun defeats Sikandar Shah Sur at Sirhind on 22 June 1555. Towns along the road open their gates, and on 23 July he sits again on the throne at Delhi. He is said to have camped three days at Salimgarh.',
  src: [WS('Humayun'), WS('Salimgarh Fort')],
  fx: [{ arrow: FROM_NORTH.concat([SALIMGARH, [28.6150, 77.2440]]), c: 'green', label: 'Humayun from Sirhind and the Punjab' }, { mark: SALIMGARH, label: 'Salimgarh: his camp' },
       { zone: [28.6095, 77.2437, 0.45], c: 'gold', label: 'Dinpanah regained' }] },

{ date: '1556-01-27', t: 'Humayun’s fall at Sher Mandal', k: 'people', at: SHER_MANDAL, lm: 'Sher Mandal', wiki: 'Sher Mandal', span: 5,
  d: 'On 24 January 1556 (Abul Fazl says the 20th) Humayun, hearing the call to prayer on the stairs of his library, catches his foot in his robe and falls. He dies on 27 January. He is first buried in the Purana Qila.',
  src: [WS('Sher Mandal'), WS('Humayun'), SRDC],
  fx: [{ mark: SHER_MANDAL, label: 'Sher Mandal: the library stairs' }, { zone: [28.6095, 77.2437, 0.45], c: 'gold', label: 'Purana Qila' }] },

{ date: '1556-10-07', t: 'Battle of Tughlaqabad', k: 'battle', g: HEMU, war: 1, at: TUGHLAQABAD, wiki: 'Battle of Tughlaqabad', span: 30,
  d: 'Hemu, minister and general of Adil Shah Sur, takes Agra and marches on Delhi. At Tughlaqabad on 7 October 1556 he routs Akbar’s governor Tardi Beg Khan; Badauni credits him with 1,000 elephants and 50,000 horse. Bairam Khan later has Tardi Beg executed.',
  src: [WS('Battle of Tughlaqabad'), WS('Hemu')],
  fx: [{ arrow: [[28.2500, 77.3800], [28.4100, 77.3150], [28.4800, 77.2900], TUGHLAQABAD], c: 'orange', label: 'Hemu from Agra' },
       { zone: [28.5119, 77.2608, 1.3], c: 'red', label: 'Battle at Tughlaqabad' },
       { arrow: [[28.5600, 77.2450], [28.6600, 77.2250], [28.7600, 77.1600], [28.8800, 77.1000]], c: 'white', label: 'Tardi Beg’s Mughals fall back towards the Punjab' }] },

{ y: 1556.78, disp: 'October 1556', t: 'Hemu crowned Vikramaditya', k: 'crown', g: HEMU, at: PURANA_QILA, wiki: 'Hemu', span: 8,
  d: 'Master of Delhi, Hemu claims royal status with the ancient title Vikramaditya; he is said to have been crowned at the Purana Qila on the day of the battle. The retreating Mughals dig up Humayun’s body and carry it to the Punjab.',
  src: [WS('Hemu'), WS('Second Battle of Panipat'), WS('Humayun')],
  fx: [{ zone: [28.6095, 77.2437, 0.45], c: 'orange', label: 'Purana Qila: Hemu enthroned' }, { mark: TUGHLAQABAD, label: 'Tughlaqabad' }] },

{ date: '1556-11-05', t: 'Second Panipat: Delhi retaken', k: 'battle', g: HEMU, war: 1, at: PURANA_QILA, wiki: 'Second Battle of Panipat', span: 45,
  d: 'The young Akbar and his regent Bairam Khan march from the Punjab. At Panipat on 5 November 1556 Hemu is struck by an arrow and falls unconscious; his army breaks, and he is captured and beheaded. The Mughals recover Delhi and Agra.',
  src: [WS('Second Battle of Panipat'), WS('Hemu')],
  fx: [{ arrow: [[28.6150, 77.2420], [28.6800, 77.2150], [28.7800, 77.1500], [28.8900, 77.0950]], c: 'orange', label: 'Hemu marches out to Panipat' },
       { arrow: [[29.0400, 77.0500], [28.8800, 77.1150], [28.7600, 77.1750], [28.6700, 77.2300], [28.6150, 77.2450]], c: 'green', label: 'Akbar and Bairam Khan enter Delhi' },
       { zone: [28.6095, 77.2437, 0.45], c: 'gold', label: 'Purana Qila' }] },

{ date: '1561', t: 'Maham Anga’s mosque and madrasa', k: 'edu', at: KHAIR, lm: 'Khair-ul-Manazil', wiki: 'Khairul Manazil', span: 6,
  d: 'Maham Anga, Akbar’s foster-mother and a power at his young court, builds the mosque and madrasa of Khair-ul-Manazil opposite the Purana Qila in 1561. In 1564 an assassin attacks Akbar near it as he returns from Nizamuddin’s shrine.',
  src: [WS('Khairul Manazil'), WS('Maham Anga')],
  fx: [{ mark: KHAIR, label: 'Khair-ul-Manazil' }, { mark: LAL_DARWAZA, label: 'Lal Darwaza' },
       { path: [NIZAMUDDIN, [28.6000, 77.2410], KHAIR], c: 'white', dash: 1, label: 'Akbar’s road back from Nizamuddin, 1564' }, { zone: [28.6095, 77.2437, 0.45], c: 'gold', label: 'Purana Qila' }] },

{ date: '1562-05-16', t: 'Adham Khan’s tomb at Mehrauli', k: 'people', at: ADHAM, lm: 'Adham Khan’s Tomb', wiki: 'Tomb of Adham Khan', span: 18,
  d: 'Adham Khan, Maham Anga’s son, kills the minister Ataga Khan at Agra on 16 May 1562; Akbar has him thrown twice from the ramparts. His octagonal tomb stands on the wall of Lal Kot at Mehrauli. Ataga Khan’s tomb at Nizamuddin is finished in 1566.',
  src: [WS('Tomb of Adham Khan'), WS('Ataga Khan'), WS('Tomb of Ataga Khan')],
  fx: [{ zone: [28.5235, 77.1823, 0.3], c: 'gold', label: 'Adham Khan’s tomb' }, { mark: QUTB, label: 'Qutb Minar' }, { mark: ATGAH, label: 'Ataga Khan’s tomb, 1562–66' }] },

{ date: '1572', t: 'Humayun’s Tomb completed', k: 'temple', major: 1, at: HUMAYUN_TOMB, lm: 'Humayun’s Tomb', wiki: "Humayun's tomb", span: 7,
  d: 'Humayun’s widow Bega Begum has his tomb built by the Persian architect Mirak Mirza Ghiyas: the first garden-tomb in India, in red sandstone and marble. Work, usually dated 1565–72 (some say from 1569), costs 1.5 million rupees. Akbar sees it nearly finished in 1571.',
  src: [WS("Humayun's tomb"), WS('Arab Serai'), WS('Tomb of Isa Khan')],
  fx: [{ zone: [28.5933, 77.2507, 0.45], c: 'gold', label: 'Humayun’s tomb in its four-part garden' }, { mark: ARAB_SERAI, label: 'Arab Serai, 1560' },
       { mark: [28.5922, 77.2462], label: 'Isa Khan’s tomb, 1547–48' }, { mark: NIZAMUDDIN, label: 'Nizamuddin’s shrine' }] },

{ date: '1598', t: 'A tomb for Mah Banu', k: 'temple', at: RAHIM, lm: 'Rahim’s Tomb', wiki: 'Abdul Rahim Khan-i-Khanan', span: 6,
  d: 'Abdul Rahim Khan-i-Khanan, Akbar’s general and the poet Rahim, builds a domed tomb for his wife Mah Banu in 1598. He is buried in it in 1627. In the 18th century it is used as a quarry and stripped of its marble and sandstone.',
  src: [RAHIM_SRC, WS('Abdul Rahim Khan-i-Khanan')],
  fx: [{ mark: RAHIM, label: 'Tomb of Mah Banu and Rahim' }, { mark: HUMAYUN_TOMB, label: 'Humayun’s Tomb' }, { mark: NIZAMUDDIN, label: 'Nizamuddin’s shrine' }] },

{ date: '1607', t: 'Shaikh Farid founds Faridabad', k: 'civic', at: FARIDABAD, wiki: 'Faridabad', span: 40,
  d: 'Shaikh Farid Bukhari, treasurer to the emperor Jahangir, founds a town in 1607 to protect the highway between Delhi and Agra. It takes his name, Faridabad.',
  src: [WS('Faridabad')],
  fx: [{ zone: [28.4109, 77.3114, 1.0], c: 'gold', label: 'Faridabad, 1607' }, { road: '^Mathura Road$', c: 'gold', label: 'The Delhi–Agra highway' }] },

{ y: 1621.5, disp: '1621–22', t: 'The Barapullah bridge', k: 'road', at: BARAPULLAH, lm: 'Barapullah Bridge', wiki: 'Bara Pulah Bridge', span: 6,
  d: 'Mihr Banu Agha, chief eunuch of Jahangir’s court, builds a stone bridge of eleven arches on twelve piers, 200 metres long, on the road from Agra. A lost inscription dated it 1621–22; others say 1612. By 1628 a tree-lined road leads on to Humayun’s Tomb.',
  src: [WS('Bara Pulah Bridge'), ['400-year-old Barapullah bridge emerges from neglect — Down To Earth', 'https://www.downtoearth.org.in/governance/a-1000-words-400-year-old-delhi-heritage-barapullah-bridge-emerges-from-neglect']],
  fx: [{ mark: BARAPULLAH, label: 'Barapullah: twelve piers' }, { path: [BARAPULLAH, [28.5885, 77.2525], HUMAYUN_TOMB], c: 'white', dash: 1, label: 'Tree-lined road to Humayun’s Tomb (approx.)' },
       { mark: NIZAMUDDIN, label: 'Nizamuddin’s shrine' }] },

{ date: '1639-05-12', t: 'Shah Jahan founds Shahjahanabad', k: 'crown', major: 1, at: RED_FORT, wiki: 'Shahjahanabad', span: 9,
  d: 'Shah Jahan moves his capital from Agra. The site of a palace-fort is marked on 29 April 1639 and its foundations laid on 12 May, to Ustad Ahmad Lahori’s design. A walled city, Shahjahanabad, rises around it over the next ten years.',
  src: [WS('Red Fort'), WS('Shahjahanabad'), JDMC],
  fx: [{ path: WALL, c: 'gold', dash: 1, label: 'City wall, about 9 km with 13 gates (line approximate)' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'The palace-fort' },
       { mark: SALIMGARH, label: 'Salimgarh' }, { arrow: FROM_AGRA.concat([[28.6200, 77.2480], [28.6480, 77.2440]]), c: 'white', label: 'The court moves from Agra' }] },

{ date: '1648-04-06', t: 'The Red Fort is finished', k: 'fort', at: RED_FORT, lm: 'Red Fort', wiki: 'Red Fort', span: 4,
  d: 'The palace-fort is completed on 6 April 1648 after nine years; Shah Jahan enters on 18 April, arriving by river through the water gate. A canal, the Nahr-i-Bihisht or Stream of Paradise, runs through its marble pavilions. The court calls it Qila-i-Mubarak, the Blessed Fort.',
  src: [WS('Red Fort'), JDMC],
  fx: [{ zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Qila-i-Mubarak, the Red Fort' }, { mark: FORT_GATE, label: 'Lahori Gate' }, { mark: DIWAN_AM, label: 'Diwan-i-Am' },
       { mark: DIWAN_KHAS, label: 'Diwan-i-Khas' }, { mark: SALIMGARH, label: 'Salimgarh' }] },

{ date: '1650', t: 'Jahanara lays out Chandni Chowk', k: 'civic', at: TOWN_HALL, lm: 'Chandni Chowk', wiki: 'Chandni Chowk', span: 4,
  d: 'Princess Jahanara designs the city’s great bazaar in 1650: a street some 40 yards wide running west from the fort’s Lahori Gate, with a branch of the canal down the middle and a pool that mirrors the moon. Her caravanserai stands beside the square.',
  src: [WS('Chandni Chowk'), WS('Shahjahanabad'), JDMC],
  fx: [{ path: CHOWK, c: 'blue', label: 'Chandni Chowk and the Faiz canal' }, { mark: TOWN_HALL, label: 'The moonlit square and Jahanara’s sarai (today’s Town Hall)' },
       { mark: FORT_GATE, label: 'Lahori Gate of the fort' }, { path: WALL, c: 'gold', dash: 1, label: 'City wall (approx.)' }] },

{ date: '1650', t: 'Mosques of two queens', k: 'temple', at: FATEHPURI, lm: 'Fatehpuri Masjid', wiki: 'Fatehpuri Mosque', span: 4,
  d: 'Two of Shah Jahan’s wives build mosques in 1650. Fatehpuri Begum’s closes the west end of Chandni Chowk; Akbarabadi Mahal’s stands south of the fort. After 1857 the British demolish the Akbarabadi mosque and auction Fatehpuri to a merchant, Lala Chunnamal, for 19,000 rupees.',
  src: [WS('Fatehpuri Mosque'), WS('Akbarabadi Mosque'), JDMC],
  fx: [{ mark: FATEHPURI, label: 'Fatehpuri mosque' }, { mark: AKBARABADI, label: 'Akbarabadi mosque, demolished 1857' }, { path: CHOWK, c: 'blue', label: 'Chandni Chowk' }] },

{ y: 1653, disp: '1653', t: 'Gardens beyond the walls', k: 'park', at: SHALIMAR, lm: 'Shalimar Bagh', wiki: "Aurangzeb's Sheesh Mahal", span: 20,
  d: 'Akbarabadi Mahal lays out a garden, Aizzabad Bagh, north-west of the city in 1653, after the Shalimar of Kashmir; a Sheesh Mahal is built in it. Nearer the walls Shah Jahan’s daughter Roshanara begins her own garden in 1650 and is buried there in 1671.',
  src: [WS("Aurangzeb's Sheesh Mahal"), WS('Roshanara Bagh'), WS('Roshanara Begum')],
  fx: [{ zone: [28.7206, 77.1542, 0.5], c: 'green', label: 'Shalimar (Aizzabad) Bagh, 1653' }, { zone: [28.6733, 77.1993, 0.35], c: 'green', label: 'Roshanara Bagh, 1650' },
       { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }, { road: GT, c: 'gold', label: 'The road to Lahore' }] },

{ date: '1656', t: 'A Jain temple facing the fort', k: 'temple', at: LAL_MANDIR, lm: 'Lal Mandir', wiki: 'Sri Digambar Jain Lal Mandir', span: 4,
  d: 'Jain officers of the imperial army keep a shrine in the camp bazaar before the fort, and a temple is built there in 1656. Long known as the Urdu Mandir, the temple of the camp, it is Delhi’s oldest Jain temple.',
  src: [WS('Sri Digambar Jain Lal Mandir')],
  fx: [{ mark: LAL_MANDIR, label: 'Digambar Jain Lal Mandir' }, { mark: FORT_GATE, label: 'Lahori Gate of the fort' }, { path: CHOWK, c: 'blue', label: 'Chandni Chowk' }] },

{ date: '1656-07-23', t: 'The Jama Masjid opens', k: 'temple', major: 1, at: JAMA, lm: 'Jama Masjid', wiki: 'Jama Masjid, Delhi', span: 4,
  d: 'Shah Jahan’s congregational mosque opens on 23 July 1656 on the highest ground in the city. Some 5,000 workers built it in six years for ten lakh rupees; it holds 25,000 worshippers. Its first imam, Abdul Ghafoor Shah Bukhari, comes from Bukhara.',
  src: [WS('Jama Masjid, Delhi'), JDMC],
  fx: [{ zone: [28.6507, 77.2334, 0.2], c: 'gold', label: 'Jama Masjid' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' }, { path: WALL, c: 'gold', dash: 1, label: 'City wall (approx.)' }] },

{ date: '1658-07-31', t: 'Aurangzeb crowned at Shalimar', k: 'crown', at: SHALIMAR, wiki: 'Aurangzeb', span: 30,
  d: 'Having beaten his brother Dara Shikoh at Samugarh near Agra and confined Shah Jahan, Aurangzeb is crowned in the garden’s Sheesh Mahal on 31 July 1658 (21 July Old Style). A second coronation is held in the Red Fort on 15 June 1659.',
  src: [WS('Aurangzeb'), WS("Aurangzeb's Sheesh Mahal"), WS('Battle of Samugarh')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6300, 77.2000], [28.6900, 77.1650], SHALIMAR]), c: 'red', label: 'Aurangzeb from Agra' }, { zone: [28.7206, 77.1542, 0.5], c: 'gold', label: 'Shalimar Bagh: first coronation' },
       { mark: RED_FORT, label: 'Red Fort: second coronation, 1659' }] },

{ date: '1659-08-30', t: 'Dara Shikoh put to death', k: 'people', at: [28.6563, 77.2300], wiki: 'Dara Shikoh', span: 14,
  d: 'Dara Shikoh, Shah Jahan’s eldest son, is caught in Sindh, brought to Delhi and paraded in chains on a filthy elephant. He is killed on the night of 30 August 1659 and buried in Humayun’s Tomb. The mystic Sarmad, his friend, is beheaded in 1661.',
  src: [WS('Dara Shikoh'), WS('Sarmad Kashani')],
  fx: [{ path: CHOWK, c: 'red', label: 'Paraded through the streets' }, { mark: HUMAYUN_TOMB, label: 'Humayun’s Tomb: Dara’s grave' }, { mark: SARMAD, label: 'Sarmad’s grave, by the Jama Masjid' }] },

{ date: '1664-03-30', t: 'The child Guru dies in Delhi', k: 'people', at: BANGLA, lm: 'Bangla Sahib', wiki: 'Gurdwara Bangla Sahib', span: 10,
  d: 'Summoned by Aurangzeb, the eighth Sikh Guru, Har Krishan, aged seven, stays at Raja Jai Singh of Amber’s bungalow outside the city. He catches smallpox and dies on 30 March 1664. The house becomes Gurdwara Bangla Sahib; its well water is held to heal.',
  src: [WS('Guru Har Krishan'), WS('Gurdwara Bangla Sahib')],
  fx: [{ zone: [28.6262, 77.2092, 0.3], c: 'gold', label: 'Raja Jai Singh’s bungalow (Bangla Sahib)' }, { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1675-11-11', t: 'Guru Tegh Bahadur beheaded', k: 'people', g: TEGH, major: 1, at: SIS_GANJ, lm: 'Sis Ganj', wiki: 'Guru Tegh Bahadur', span: 5,
  d: 'The ninth Sikh Guru is beheaded on Aurangzeb’s orders under a tree in Chandni Chowk on 11 November 1675; the martyrdom is observed on 24 November. Three companions, Mati Das, Sati Das and Dayala, are put to death at the kotwali just before him.',
  src: [WS('Guru Tegh Bahadur'), WS('Gurdwara Sis Ganj Sahib'), WS('Bhai Mati Das')],
  fx: [{ zone: [28.6558, 77.2325, 0.15], c: 'gold', label: 'Place of execution, by the kotwali (Sis Ganj)' }, { path: CHOWK, c: 'blue', label: 'Chandni Chowk' }, { mark: FORT_GATE, label: 'Red Fort' }] },

{ y: 1675.87, disp: 'November 1675', t: 'A house burnt for a pyre', k: 'people', g: TEGH, at: RAKAB, lm: 'Rakab Ganj', wiki: 'Gurdwara Rakab Ganj Sahib', span: 16,
  d: 'Lakhi Shah Banjara and his son carry the Guru’s body to their home near Raisina village and burn the house to cremate it. Bhai Jaita takes the head to Anandpur in the Punjab. Gurdwaras are raised at both places in Delhi in 1783.',
  src: [WS('Gurdwara Rakab Ganj Sahib'), WS('Gurdwara Sis Ganj Sahib')],
  fx: [{ arrow: [SIS_GANJ, [28.6440, 77.2190], [28.6300, 77.2090], RAKAB], c: 'white', label: 'The body, to Raisina' },
       { arrow: [SIS_GANJ, [28.7000, 77.1850], [28.8000, 77.1400], [28.8900, 77.0900]], c: 'gold', label: 'The head, to Anandpur' },
       { mark: SIS_GANJ, label: 'Sis Ganj' }, { zone: [28.6190, 77.2047, 0.25], c: 'gold', label: 'Rakab Ganj: the cremation' }] },

{ y: 1696, disp: 'c. 1696', t: 'Ghaziuddin Khan’s madrasa', k: 'edu', at: MADRASA, lm: 'Ghaziuddin’s Madrasa', wiki: 'Madrasa Ghaziuddin Khan', span: 4,
  d: 'Ghaziuddin Khan, a leading Mughal noble, founds a madrasa with a mosque and his own tomb outside the Ajmeri Gate about 1696; the date is uncertain. It closes for want of funds, reopening in 1792. Delhi College is set up there in 1825.',
  src: [WS('Madrasa Ghaziuddin Khan'), WS('Ghazi ud-Din Khan Feroze Jung I')],
  fx: [{ mark: MADRASA, label: 'Madrasa and tomb of Ghaziuddin Khan' }, { mark: AJMERI, label: 'Ajmeri Gate' }, { path: WALL, c: 'gold', dash: 1, label: 'City wall (approx.)' }] },

{ y: 1707, disp: 'c. 1707', t: 'Zeenat-ul-Masajid, the cloud mosque', k: 'temple', at: ZEENAT, lm: 'Zeenat-ul-Masajid', wiki: 'Zeenat-ul-Masajid', span: 4,
  d: 'Zinat-un-Nissa, Aurangzeb’s second daughter, builds a three-domed mosque at Daryaganj, in the south-east of the walled city. Sources date it between about 1700 and 1710. It is also called the Ghata Masjid, the cloud mosque.',
  src: [WS('Zeenat-ul-Masajid'), WS('Zinat-un-Nissa Begum')],
  fx: [{ mark: ZEENAT, label: 'Zeenat-ul-Masajid (Ghata Masjid)' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' }, { path: WALL, c: 'gold', dash: 1, label: 'City wall (approx.)' }] },

{ date: '1713-02-11', t: 'Farrukhsiyar takes the capital', k: 'crown', at: RED_FORT, wiki: 'Farrukhsiyar', span: 30,
  d: 'Farrukhsiyar, backed by the Sayyid brothers of Barha, defeats his uncle the emperor Jahandar Shah near Agra. Jahandar flees to Delhi, is given up and killed on 11 February 1713; next day Farrukhsiyar marches on the capital and takes the Red Fort.',
  src: [WS('Farrukhsiyar'), WS('Jahandar Shah'), WS('Sayyid brothers')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6200, 77.2480], [28.6480, 77.2440]]), c: 'red', label: 'Farrukhsiyar and the Sayyids from Agra' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' },
       { mark: HUMAYUN_TOMB, label: 'Humayun’s Tomb: Jahandar Shah’s grave' }] },

{ date: '1716-06-09', t: 'Banda Singh Bahadur executed', k: 'people', at: BANDA, wiki: 'Banda Singh Bahadur', span: 30,
  d: 'Banda Singh Bahadur, the Sikh commander taken at Gurdas Nangal, is brought to Delhi in an iron cage with 780 prisoners, who are executed a hundred a day. He is put to death at Mehrauli, near the Qutb, on 9 June 1716 (or 19 June).',
  src: [WS('Banda Singh Bahadur'), WS('Farrukhsiyar')],
  fx: [{ arrow: FROM_NORTH.concat([[28.6700, 77.2250], [28.6580, 77.2380]]), c: 'red', label: 'Prisoners brought from the Punjab' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort: the prisoners’ confinement' },
       { path: [[28.6540, 77.2390], [28.6100, 77.2250], [28.5600, 77.2000], BANDA], c: 'white', dash: 1, label: 'Banda taken to Mehrauli (route approximate)' },
       { mark: BANDA, label: 'Mehrauli: place of Banda’s execution, by Qutbuddin Bakhtiyar Kaki’s shrine' }, { mark: QUTB, label: 'Qutb Minar' }] },

{ date: '1719-02-28', t: 'The Sayyids unmake an emperor', k: 'crown', at: RED_FORT, wiki: 'Sayyid brothers', span: 8,
  d: 'The Sayyid brothers, kingmakers since 1713, depose Farrukhsiyar on 28 February 1719; he is blinded and later killed in prison. Two sickly princes reign for a few months each before Muhammad Shah is enthroned in September. By 1722 he is rid of both brothers.',
  src: [WS('Sayyid brothers'), WS('Farrukhsiyar')],
  fx: [{ zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort: four emperors in 1719' }, { mark: HUMAYUN_TOMB, label: 'Humayun’s Tomb: Farrukhsiyar’s grave' }] },

{ date: '1724', t: 'Jai Singh’s Jantar Mantar', k: 'tech', major: 1, at: JANTAR, lm: 'Jantar Mantar', wiki: 'Jantar Mantar, New Delhi', span: 8,
  d: 'Sawai Jai Singh of Jaipur, revising the calendar and the astronomical tables, builds an observatory of masonry instruments south-west of the city. It is one of five he builds; 13 instruments stand here. A plaque of 1910 wrongly says 1710; later research points to 1724.',
  src: [WS('Jantar Mantar, New Delhi'), WS('Sawai Jai Singh')],
  fx: [{ zone: [28.6271, 77.2164, 0.25], c: 'gold', label: 'Jantar Mantar' }, { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1737-03-28', t: 'Baji Rao at the gates', k: 'battle', war: 1, at: RAKAB, wiki: 'Bajirao I', span: 30,
  d: 'The Peshwa Baji Rao slips past the Mughal armies by the Jat and Mewati hill road and appears before Delhi. On 28 March 1737 his horsemen rout a force under Mir Hasan Khan Koka near Talkatora and Rikabganj, then turn south as the wazir approaches.',
  src: [WS('Bajirao I'), WS('Talkatora Gardens')],
  fx: [{ arrow: FROM_SW.concat([[28.6150, 77.1980]]), c: 'orange', label: 'Baji Rao by the Mewat hill road' }, { zone: [28.6200, 77.1990, 0.8], c: 'red', label: 'Fight near Talkatora and Rikabganj' },
       { mark: TALKATORA, label: 'Talkatora: Maratha camp' }, { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' },
       { arrow: [[28.6050, 77.1950], [28.5000, 77.1500], [28.4000, 77.1000]], c: 'white', label: 'The Marathas withdraw south' }] },

{ date: '1739-02-24', t: 'Karnal: the Mughal army broken', k: 'battle', g: NADIR, war: 1, at: EDGE_N, wiki: 'Battle of Karnal', whole: 1,
  d: 'Nadir Shah of Persia, having taken Kabul and crossed the Punjab, meets Muhammad Shah’s vast army at Karnal, north of Panipat, on 24 February 1739 and breaks it in three hours. The emperor surrenders and rides with his conqueror to Delhi.',
  src: [WS('Battle of Karnal'), WS("Nader Shah's invasion of India")],
  fx: [{ arrow: [[29.0400, 77.0300], [28.8800, 77.1000], [28.7800, 77.1400], SHALIMAR], c: 'red', label: 'Nadir Shah and the captive emperor, from Karnal' },
       { zone: [28.7206, 77.1542, 0.6], c: 'red', label: 'Shalimar Bagh: the Persian camp' }, { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1739-03-20', t: 'Nadir Shah enters Delhi', k: 'crown', g: NADIR, war: 1, at: RED_FORT, wiki: 'Nader Shah', span: 14,
  d: 'From his camp at Shalimar Bagh, Nadir Shah enters Delhi on 20 March 1739 with Muhammad Shah; the keys of the capital are surrendered to him. Next day he holds a durbar. Merchants refuse the low prices fixed for his troops, and fights break out.',
  src: [WS("Nader Shah's invasion of India"), WS("Aurangzeb's Sheesh Mahal")],
  fx: [{ arrow: [SHALIMAR, [28.6900, 77.1900], [28.6680, 77.2250], [28.6580, 77.2380]], c: 'red', label: 'Entry from Shalimar Bagh' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' },
       { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1739-03-22', t: 'The massacre of Delhi', k: 'battle', g: NADIR, war: 1, major: 1, at: SUNEHRI, lm: 'Sunehri Masjid', wiki: "Nader Shah's invasion of India", span: 4,
  d: 'A rumour that Nadir is dead sets off attacks on his soldiers on the night of 21 March. Next morning, from the Sunehri Masjid in Chandni Chowk, built in 1721–22, he orders a general massacre. In about six hours 20,000 to 30,000 people are killed.',
  src: [WS("Nader Shah's invasion of India"), WS('Sunehri Masjid (Chandni Chowk)')],
  fx: [{ mark: SUNEHRI, label: 'Sunehri Masjid: Nadir Shah gives the signal' }, { path: CHOWK, c: 'red', label: 'Chandni Chowk' }, { zone: [28.6546, 77.2334, 0.2], c: 'red', label: 'Dariba Kalan' },
       { zone: [28.6567, 77.2223, 0.2], c: 'red', label: 'Fatehpuri' }, { zone: [28.6498, 77.2258, 0.2], c: 'red', label: 'Hauz Qazi' }, { zone: [28.6463, 77.2240, 0.2], c: 'red', label: 'Ajmeri Gate' },
       { path: WALL, c: 'gold', dash: 1, label: 'City wall (approx.)' }] },

{ date: '1739-05-16', t: 'The Peacock Throne carried off', k: 'crown', g: NADIR, at: DIWAN_KHAS, wiki: 'Peacock Throne', span: 30,
  d: 'Nadir Shah leaves Delhi on 16 May 1739 with the imperial treasury, Shah Jahan’s Peacock Throne of 1635 and the Koh-i-Noor and Darya-i-Noor diamonds; the city has paid a fine of 20 million rupees. He returns the lands east of the Indus to Muhammad Shah.',
  src: [WS("Nader Shah's invasion of India"), WS('Peacock Throne'), WS('Koh-i-Noor')],
  fx: [{ mark: DIWAN_KHAS, label: 'Diwan-i-Khas: the throne’s hall' }, { arrow: [[28.6600, 77.2360]].concat(TO_NORTH), c: 'white', label: 'The plunder leaves for Persia' },
       { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' }] },

{ date: '1740', t: 'Ghaziuddinnagar founded', k: 'civic', at: GHAZIABAD, wiki: 'Ghaziabad', span: 45,
  d: 'Ghazi-ud-Din, a minister at Muhammad Shah’s court, founds a town east of the Hindon in 1740 and names it Ghaziuddinnagar after himself. The name is later shortened to Ghaziabad.',
  src: [WS('Ghaziabad')],
  fx: [{ zone: [28.6712, 77.4120, 1.0], c: 'gold', label: 'Ghaziuddinnagar (Ghaziabad), 1740' }, { mark: SHAHDARA, label: 'Shahdara' }, { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1748', t: 'Qudsia Begum’s garden', k: 'park', at: QUDSIA, lm: 'Qudsia Bagh', wiki: 'Qudsia Bagh', span: 5,
  d: 'Muhammad Shah dies in April 1748 and his son Ahmad Shah succeeds. A palace garden is laid out that year, north of the walls, for the new emperor’s mother, Qudsia Begum. In 1747–51 she has the Sunehri Masjid built by the fort.',
  src: [WS('Qudsia Bagh'), WS('Golden Mosque (Red Fort)'), WS('Ahmad Shah Bahadur')],
  fx: [{ zone: [28.6708, 77.2291, 0.3], c: 'green', label: 'Qudsia Bagh' }, { mark: KASHMIRI, label: 'Kashmiri Gate' }, { mark: SUNEHRI_FORT, label: 'Sunehri Masjid of the fort, 1747–51' },
       { path: WALL, c: 'gold', dash: 1, label: 'City wall (approx.)' }] },

{ y: 1753.3, disp: 'March–November 1753', t: 'Civil war in the suburbs', k: 'battle', war: 1, at: [28.6250, 77.2430], wiki: 'Safdar Jang', span: 16,
  d: 'Dismissed as wazir, Safdar Jang of Awadh fights the young Imad-ul-Mulk for six months, with Suraj Mal’s Jats on his side. In May the Jats sack the suburbs; the old city south of the walls is plundered and never recovers. Safdar Jang retires to Awadh.',
  src: [WS('Ghazi ud-Din Khan Feroze Jung III'), WS('Suraj Mal'), WS('Safdar Jang')],
  fx: [{ zone: [28.6250, 77.2430, 1.3], c: 'red', label: 'The old city: Safdar Jang’s quarter, plundered' }, { arrow: FROM_AGRA.concat([[28.6000, 77.2480]]), c: 'orange', label: 'Suraj Mal’s Jats from Bharatpur' },
       { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad: the emperor and Imad-ul-Mulk' }] },

{ date: '1754-06-02', t: 'An emperor deposed and blinded', k: 'crown', at: RED_FORT, wiki: 'Ahmad Shah Bahadur', span: 40,
  d: 'In May 1754 Malhar Rao Holkar’s Marathas, allied with the wazir Imad-ul-Mulk, rout the emperor’s camp at Sikandarabad, south-east of Delhi. On 2 June Imad-ul-Mulk deposes Ahmad Shah, who is later blinded, and enthrones Alamgir II. Ahmad Shah dies a prisoner in 1775.',
  src: [WS('Ahmad Shah Bahadur'), WS('Ghazi ud-Din Khan Feroze Jung III'), WS('Alamgir II')],
  fx: [{ arrow: [[28.4700, 77.6300], [28.5500, 77.4500], [28.6200, 77.3200], [28.6540, 77.2500]], c: 'orange', label: 'Imad-ul-Mulk and the Marathas from Sikandarabad' },
       { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' }, { mark: SALIMGARH, label: 'Salimgarh: the deposed emperor’s prison' }] },

{ y: 1754.8, disp: '1754', t: 'Safdarjung’s tomb', k: 'temple', at: SAFDARJUNG, lm: 'Safdarjung’s Tomb', wiki: 'Tomb of Safdar Jang', span: 7,
  d: 'Safdar Jang dies in Awadh on 5 October 1754. His son Shuja-ud-Daula obtains leave to bury him at Delhi and builds a tomb of sandstone and marble in a walled garden, designed by an Abyssinian architect. It is the last monumental garden-tomb of the Mughals.',
  src: [WS('Tomb of Safdar Jang'), WS('Safdar Jang')],
  fx: [{ zone: [28.5893, 77.2105, 0.3], c: 'gold', label: 'Safdarjung’s tomb and garden' }, { mark: HUMAYUN_TOMB, label: 'Humayun’s Tomb, its model' }] },

{ y: 1754.9, disp: '1754', t: 'Sharafabad becomes Bahadurgarh', k: 'civic', at: BAHADURGARH, wiki: 'Bahadurgarh', span: 50,
  d: 'In 1754 Alamgir II grants the town of Sharafabad, west of Delhi, to Bahadur Khan and Tej Khan, the Baloch chiefs of Farrukhnagar, who rename it Bahadurgarh. Another tradition credits Rathee Jats with founding it. A fort is built in 1793.',
  src: [WS('Bahadurgarh')],
  fx: [{ zone: [28.6933, 76.9332, 1.0], c: 'gold', label: 'Bahadurgarh (Sharafabad)' }, { road: '^Rohtak Road$', c: 'gold', label: 'The Rohtak road' }, { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1757-01-28', t: 'Abdali sacks Delhi', k: 'battle', g: AFGHAN, war: 1, at: RED_FORT, wiki: 'Sack of Delhi (1757)', span: 45,
  d: 'Ahmad Shah Abdali’s vanguard beats a Maratha force at Narela on 16 January 1757; he reaches Delhi on the 28th, meeting Alamgir II at the Fatehpuri mosque. The bazaars are sacked next day, and householders are tortured for money; the sack lasts until 22 February.',
  src: [WS('Sack of Delhi (1757)'), WS('Battle of Narela (1757)')],
  fx: [{ arrow: [[29.0000, 77.0300], NARELA, [28.7600, 77.1500], [28.6800, 77.2150]], c: 'red', label: 'Abdali from Lahore and Panipat' }, { zone: [28.8465, 77.0857, 1.5], c: 'red', label: 'Narela, 16 January' },
       { arrow: [[28.8200, 77.3000], LONI, SHAHDARA], c: 'red', label: 'Jahan Khan by Loni to Shahdara' }, { mark: FATEHPURI, label: 'Fatehpuri mosque' },
       { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad, sacked' }] },

{ date: '1757-08-11', t: 'The Marathas expel Najib', k: 'battle', g: AFGHAN, war: 1, at: RED_FORT, wiki: 'Battle of Delhi (1757)', span: 30,
  d: 'Abdali leaves the Rohilla chief Najib-ud-Daula in control of Delhi. Raghunath Rao and Malhar Rao Holkar camp across the river from the Red Fort and attack on 11 August 1757. After two weeks of fighting Najib gives up the city and withdraws.',
  src: [WS('Battle of Delhi (1757)'), WS('Najib ad-Dawlah')],
  fx: [{ arrow: [[28.2500, 77.4200], [28.4500, 77.3600], [28.5800, 77.3000], [28.6500, 77.2680]], c: 'orange', label: 'Raghunath Rao’s Marathas' }, { zone: [28.6550, 77.2680, 0.7], c: 'orange', label: 'Maratha camp across the river' },
       { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort: Najib’s Rohillas' }] },

{ date: '1759-11-29', t: 'Alamgir II murdered at Kotla', k: 'people', at: KOTLA, wiki: 'Alamgir II', span: 8,
  d: 'Told that a holy man wishes to see him, Alamgir II goes to Kotla Firoz Shah on 29 November 1759 and is stabbed to death by men of his wazir, Imad-ul-Mulk. He is buried in Humayun’s Tomb. Shah Jahan III is enthroned on 10 December.',
  src: [WS('Alamgir II'), WS('Feroz Shah Kotla'), WS('Shah Jahan III')],
  fx: [{ zone: [28.6355, 77.2450, 0.3], c: 'red', label: 'Kotla Firoz Shah' }, { path: [RED_FORT, [28.6450, 77.2440], KOTLA], c: 'white', dash: 1, label: 'From the Red Fort' }, { mark: HUMAYUN_TOMB, label: 'Humayun’s Tomb: his grave' }] },

{ date: '1760-01-09', t: 'Barari Ghat: Dattaji Scindia falls', k: 'battle', g: AFGHAN, war: 1, at: BARARI, wiki: 'Battle of Barari Ghat', span: 30,
  d: 'Dattaji Scindia posts his Marathas on the fords of the Yamuna north of Delhi against Abdali and the Rohillas. On 9 January 1760 they cross at Barari Ghat, by Burari; Dattaji is shot dead in the fight, and the Afghans enter Delhi the same day.',
  src: [WS('Battle of Barari Ghat'), WS('Afghan–Maratha War')],
  fx: [{ arrow: [[28.8200, 77.3600], [28.7800, 77.2900], BARARI], c: 'red', label: 'Abdali and Najib cross from the Doab' }, { zone: [28.7560, 77.2300, 1.2], c: 'red', label: 'Barari Ghat (about here)' },
       { arrow: [[28.7450, 77.2250], [28.7000, 77.2250], [28.6680, 77.2300]], c: 'red', label: 'The Afghans enter Delhi' },
       { arrow: [[28.7400, 77.2100], [28.6000, 77.0800], [28.4500, 76.9500]], c: 'white', label: 'The Marathas fall back towards Rewari' }] },

{ date: '1760-07-22', t: 'Sadashivrao Bhau takes Delhi', k: 'battle', g: AFGHAN, war: 1, at: RED_FORT, wiki: 'Capture of Delhi (1760)', span: 30,
  d: 'Sadashivrao Bhau’s Maratha army comes up from the Deccan, joined by Suraj Mal’s Jats. Its vanguard takes the city on 22 July 1760; the fort’s Afghan garrison capitulates about 1 August (accounts differ). On 10 October Shah Jahan III is deposed.',
  src: [WS('Capture of Delhi (1760)'), WS('Sadashivrao Bhau'), WS('Shah Jahan III')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6200, 77.2480], [28.6480, 77.2440]]), c: 'orange', label: 'Bhau’s army from Agra' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort: Afghan garrison' },
       { path: WALL, c: 'gold', dash: 1, label: 'The city, taken 22 July' }] },

{ date: '1761-01-14', t: 'Third Panipat', k: 'battle', g: AFGHAN, war: 1, major: 1, at: EDGE_N, wiki: 'Third Battle of Panipat', whole: 1,
  d: 'Abdali, with Najib-ud-Daula’s Rohillas and Shuja-ud-Daula of Awadh, destroys the Maratha army at Panipat, about 97 km north of Delhi, on 14 January 1761. The Marathas lose Delhi for ten years. Najib-ud-Daula holds the city until his death on 30 October 1770.',
  src: [WS('Third Battle of Panipat'), WS('Najib ad-Dawlah'), WS('Capture of Delhi (1771)')],
  fx: [{ arrow: [[28.6700, 77.2250]].concat(TO_NORTH.slice(1)), c: 'orange', label: 'The Maratha army marches north, autumn 1760' },
       { arrow: [[29.0400, 77.0600], [28.8800, 77.1300], [28.7700, 77.1800], [28.6800, 77.2300]], c: 'red', label: 'After Panipat: Delhi under Najib-ud-Daula' },
       { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1763-12-25', t: 'Suraj Mal killed on the Hindon', k: 'battle', war: 1, at: HINDON, wiki: 'Suraj Mal', span: 45,
  d: 'Suraj Mal, the Jat raja of Bharatpur and master of Agra fort since 1761, moves against Najib-ud-Daula. On the night of 25 December 1763 a Rohilla ambush near the Hindon river, east of Delhi, kills him. His son Jawahar Singh prepares to avenge him.',
  src: [WS('Suraj Mal'), WS('Battle of Delhi (1764)')],
  fx: [{ arrow: [[28.2500, 77.4500], [28.4000, 77.4200], [28.5500, 77.4100], HINDON], c: 'orange', label: 'Suraj Mal’s Jats from Bharatpur' }, { zone: [28.6720, 77.3950, 1.5], c: 'red', label: 'Ambush near the Hindon (about here)' },
       { arrow: [[28.6600, 77.2500], [28.6700, 77.3200], [28.6720, 77.3800]], c: 'red', label: 'Najib’s Rohillas from Delhi' }] },

{ date: '1764-11', t: 'Jawahar Singh besieges Delhi', k: 'battle', war: 1, at: RED_FORT, wiki: 'Battle of Delhi (1764)', span: 40,
  d: 'From November 1764 Jawahar Singh brings 30,000 Jats, 20,000 hired Marathas under Malhar Rao Holkar and 15,000 Sikhs against Najib-ud-Daula in Delhi. The city is bombarded and its suburbs plundered, but Holkar is bought off. Jawahar Singh makes peace and retires on 16 February 1765.',
  src: [WS('Battle of Delhi (1764)'), WS('Jawahar Singh')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6200, 77.2600], [28.6500, 77.2650]]), c: 'orange', label: 'Jats and Holkar’s Marathas' }, { arrow: FROM_NORTH.concat([[28.6800, 77.2150]]), c: 'yellow', label: 'Sikh horsemen from the Punjab' },
       { path: WALL, c: 'red', label: 'Najib-ud-Daula besieged in Shahjahanabad' }] },

{ date: '1771-02-10', t: 'The Marathas return', k: 'battle', g: RETURN, war: 1, at: RED_FORT, wiki: 'Capture of Delhi (1771)', span: 30,
  d: 'Ten years after Panipat a Maratha army under Visaji Krishna and Mahadji Scindia marches on Delhi, held by Najib’s son Zabita Khan. The city surrenders peacefully; the Rohilla garrison of the fort resists until the rampart is breached. The Marathas enter on 10 February 1771.',
  src: [WS('Capture of Delhi (1771)'), WS('Visaji Krushna Biniwale')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6200, 77.2480], [28.6480, 77.2440]]), c: 'orange', label: 'Visaji Krishna and Mahadji Scindia' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort: Zabita Khan’s Rohillas' } ] },

{ date: '1772-01-06', t: 'Shah Alam II comes home', k: 'crown', g: RETURN, at: RED_FORT, wiki: 'Shah Alam II', span: 45,
  d: 'Shah Alam II, emperor in name since 1760 and living at Allahabad, sets out in May 1771 under Mahadji Scindia’s escort and enters Delhi on 6 January 1772. His general Mirza Najaf Khan then wins back territory from the Rohillas and the Jats.',
  src: [WS('Shah Alam II'), WS('Mahadaji Shinde'), WS('Mirza Najaf Khan')],
  fx: [{ arrow: FROM_EAST.concat([[28.6560, 77.2450]]), c: 'green', label: 'Shah Alam from Allahabad, with a Maratha escort' }, { zone: [28.6561, 77.2408, 0.45], c: 'gold', label: 'Red Fort' },
       { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1782-04-26', t: 'Najaf Khan dies', k: 'people', at: NAJAF_TOMB, lm: 'Najaf Khan’s Tomb', wiki: 'Mirza Najaf Khan', span: 40,
  d: 'Mirza Najaf Khan, a Persian soldier in Mughal service and commander-in-chief since 1772, dies of tuberculosis on 26 April 1782. He is called the last great general of the empire; Najafgarh, west of Delhi, bears his name. His tomb near Safdarjung’s is never finished.',
  src: [WS('Mirza Najaf Khan'), WS('Najafgarh')],
  fx: [{ mark: NAJAF_TOMB, label: 'Najaf Khan’s unfinished tomb' }, { mark: SAFDARJUNG, label: 'Safdarjung’s Tomb' }, { zone: [28.6125, 76.9865, 1.0], c: 'gold', label: 'Najafgarh' },
       { mark: RED_FORT, label: 'Red Fort' }] },

{ date: '1783-03-08', t: 'Sikh camp at Tis Hazari', k: 'battle', g: SIKHS, war: 1, at: TIS_HAZARI, wiki: 'Baghel Singh', span: 12,
  d: 'Some 50,000 Sikh horsemen under Baghel Singh and Jassa Singh Ahluwalia reach Delhi on 8 March 1783. Baghel Singh’s 30,000 camp at Tis Hazari; Malka Ganj, Sabzi Mandi and Mughalpura are plundered. Next day Ahluwalia breaks in by the Ajmeri Gate and sacks Hauz Qazi.',
  src: [WS('Baghel Singh'), WS('Battle of Delhi (1783)'), WS('Sikh attacks on Delhi')],
  fx: [{ arrow: FROM_NORTH.concat([[28.6800, 77.2050], TIS_HAZARI]), c: 'yellow', label: 'The Dal Khalsa' }, { zone: [28.6662, 77.2181, 0.5], c: 'yellow', label: 'Tis Hazari: Baghel Singh’s camp' },
       { zone: [28.6764, 77.2089, 0.4], c: 'red', label: 'Malka Ganj' }, { mark: AJMERI, label: 'Ajmeri Gate, 9 March' }, { mark: HAUZ_QAZI, label: 'Hauz Qazi' },
       { path: WALL, c: 'gold', dash: 1, label: 'City wall (approx.)' }] },

{ date: '1783-03-11', t: 'The Sikhs in the Red Fort', k: 'battle', g: SIKHS, war: 1, major: 1, at: RED_FORT, wiki: 'Battle of Delhi (1783)', span: 6,
  d: 'On 11 March 1783 the Sikhs enter the Red Fort, beating Prince Mirza Shikoh. In the Diwan-i-Am Jassa Singh Ahluwalia is seated on the throne until Jassa Singh Ramgarhia objects. Begum Samru of Sardhana negotiates for the emperor; the main body leaves on 12 March.',
  src: [WS('Battle of Delhi (1783)'), WS('Baghel Singh')],
  fx: [{ arrow: [TIS_HAZARI, [28.6640, 77.2290], [28.6580, 77.2380], DIWAN_AM], c: 'yellow', label: 'From Tis Hazari into the fort' }, { mark: DIWAN_AM, label: 'Diwan-i-Am' },
       { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' }, { zone: [28.6662, 77.2181, 0.4], c: 'yellow', label: 'Tis Hazari: the talks, 12 March' }] },

{ y: 1783.5, disp: '1783', t: 'Baghel Singh’s gurdwaras', k: 'temple', g: SIKHS, at: SIS_GANJ, wiki: 'Gurdwara Sis Ganj Sahib', span: 14,
  d: 'By the settlement Baghel Singh stays on with 4,000 men, collects octroi duties and may build shrines at the Sikh sacred sites. In 1783 he raises Sis Ganj, Rakab Ganj, Bangla Sahib, Majnu ka Tilla and Mata Sundri among others. The present buildings are later.',
  src: [WS('Baghel Singh'), WS('Gurdwara Sis Ganj Sahib'), WS('Gurdwara Rakab Ganj Sahib'), WS('Majnu Ka Tilla')],
  fx: [{ mark: SIS_GANJ, label: 'Sis Ganj' }, { mark: RAKAB, label: 'Rakab Ganj' }, { mark: BANGLA, label: 'Bangla Sahib' }, { mark: MAJNU, label: 'Majnu ka Tilla' },
       { zone: [28.6662, 77.2181, 0.4], c: 'yellow', label: 'Tis Hazari: Baghel Singh’s 4,000' }] },

{ y: 1783.9, disp: '1783–84', t: 'The Chalisa famine', k: 'disaster', at: RED_FORT, wiki: 'Chalisa famine', whole: 1,
  d: 'Drought brings famine across north India in 1783–84, the year 1840 of the Vikram calendar: hence chalisa, “of the fortieth”. The Delhi territories are among the regions struck. With the famine just before it, over 30 per cent of villages around Delhi are emptied.',
  src: [WS('Chalisa famine')],
  fx: [{ zone: [28.6400, 77.1600, 26], c: 'orange', label: 'The Delhi territories' }, { path: WALL, c: 'gold', dash: 1, label: 'Shahjahanabad' }] },

{ date: '1784', t: 'Scindia, regent of the empire', k: 'crown', at: RED_FORT, wiki: 'Mahadaji Shinde', span: 40,
  d: 'With Najaf Khan dead and his lieutenants fighting one another, Shah Alam II turns to the Maratha chief Mahadji Scindia of Gwalior and in 1784 makes him regent of the empire, formally deputy (naib) Vakil-i-Mutlaq. In 1785 Scindia signs a treaty with the Sikh chiefs.',
  src: [WS('Mahadaji Shinde'), WS('Shah Alam II')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6200, 77.2480], [28.6480, 77.2440]]), c: 'orange', label: 'Scindia’s power reaches Delhi from Gwalior and Agra' }, { zone: [28.6561, 77.2408, 0.45], c: 'gold', label: 'Red Fort' }] },

{ date: '1788-07-18', t: 'Ghulam Qadir seizes the fort', k: 'battle', g: QADIR, war: 1, at: RED_FORT, wiki: 'Ghulam Kadir', span: 30,
  d: 'Ghulam Qadir, the Rohilla grandson of Najib-ud-Daula, joins the Mughal captain Ismail Beg and takes possession of the city and the Red Fort on 18 July 1788. On 30 July he deposes Shah Alam II and sets up the prince Bidar Bakht as Jahan Shah.',
  src: [WS('Ghulam Kadir'), WS('Jahan Shah (Mughal Emperor)')],
  fx: [{ arrow: [[28.9500, 77.5500], [28.8000, 77.4200], [28.7000, 77.3000], [28.6600, 77.2480]], c: 'red', label: 'Ghulam Qadir’s Rohillas from the Doab' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' },
       { mark: SHAHDARA, label: 'Shahdara' }] },

{ date: '1788-08-10', t: 'Shah Alam blinded', k: 'people', g: QADIR, war: 1, major: 1, at: RED_FORT, wiki: 'Shah Alam II', span: 4,
  d: 'Hunting for hidden treasure, Ghulam Qadir has Shah Alam II blinded on 10 August 1788. The imperial family is tortured, and 21 princes and princesses are said to die. The loss from the plunder of the palace is put at 25 crore rupees.',
  src: [WS('Ghulam Kadir'), WS('Shah Alam II')],
  fx: [{ zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort: the palace plundered' }, { mark: DIWAN_KHAS, label: 'Diwan-i-Khas' }, { mark: SALIMGARH, label: 'Salimgarh' }] },

{ date: '1788-10-02', t: 'Scindia restores the emperor', k: 'battle', g: QADIR, war: 1, at: RED_FORT, wiki: 'Capture of Delhi (1788)', span: 40,
  d: 'Scindia’s general Rana Khan, joined by Begum Samru, takes the city between 28 September and 2 October 1788. Ghulam Qadir quits the fort on 10 October and is executed near Mathura in March 1789. Blind Shah Alam is re-enthroned on 16 October under Maratha protection.',
  src: [WS('Capture of Delhi (1788)'), WS('Ghulam Kadir'), WS('Mahadaji Shinde')],
  fx: [{ arrow: FROM_AGRA.concat([[28.6200, 77.2480], [28.6480, 77.2440]]), c: 'orange', label: 'Rana Khan’s Marathas from Mathura' }, { zone: [28.6561, 77.2408, 0.45], c: 'red', label: 'Red Fort' },
       { arrow: [[28.6620, 77.2460], [28.7000, 77.3500], [28.7800, 77.4900]], c: 'white', label: 'Ghulam Qadir flees to Meerut' }] },

{ y: 1794.12, disp: 'February 1794', t: 'From Delhi to Palam', k: 'crown', at: RED_FORT, wiki: 'Daulat Rao Sindhia', span: 30,
  d: 'Mahadji Scindia dies in February 1794; his heir Daulat Rao inherits the regency. A Persian jingle mocks the emperor’s reach: “The empire of Shah Alam is from Delhi to Palam.” Scindia’s army, under French officers, holds Delhi until the British take it in September 1803.',
  src: [WS('Daulat Rao Sindhia'), WS('Shah Alam II'), WS('Pierre Cuillier-Perron'), WS('Battle of Delhi (1803)')],
  fx: [{ path: [RED_FORT, [28.6300, 77.1800], PALAM], c: 'white', dash: 1, label: 'From Delhi to Palam, about 17 km' }, { mark: PALAM, label: 'Palam' },
       { zone: [28.6561, 77.2408, 0.45], c: 'orange', label: 'Red Fort: Maratha garrison, 1788–1803' }] }
];
})();
