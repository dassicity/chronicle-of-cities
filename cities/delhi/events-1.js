/* Delhi junctions, c. 400 – 1525. Coordinates are [lat, lon].
   k = icon kind · at = site · lm = landmark label left on the map afterwards · wiki = Wikipedia article (photo + source)
   fx = diagram: arrow / path / zone [lat, lon, radius km] / mark / poly / road · war = firelight · major = large tick
   Army routes, battlefields, camps and the limits of the older cities are drawn from written descriptions: approximate.
   Sites come from OpenStreetMap or the monument's Wikipedia article. The Yamuna is drawn on its present course. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const ASI = ['Delhi and Its Neighbourhood — Y. D. Sharma, Archaeological Survey of India (Internet Archive)', 'https://archive.org/details/DelhiAndItsNeighbourhood-ArchaeologicalSurvey'];
const STEPHEN = ['The Archaeology and Monumental Remains of Delhi (1876) — Carr Stephen, Internet Archive', 'https://archive.org/details/b28709548'];
const MALFUZAT = ['Malfuzat-i Timuri, Timur’s memoirs, in Elliot & Dowson, History of India vol. 3 (1871) — Internet Archive', 'https://archive.org/details/LtCD_the-history-of-india-as-told-by-its-own-historians-the-muhammadan-period-by-sir-'];
const ORIAS = ['The Travels of Ibn Battuta: Delhi, 1334–1341 — ORIAS, University of California, Berkeley', 'https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey/delhi-capital-muslim-india-1334-1341'];
// Mehrauli and the Qutb
const QUTB = [28.5244, 77.1855], IRON = [28.5247, 77.1850], ALAI_DARWAZA = [28.5242, 77.1857], ALAI_MINAR = [28.5258, 77.1854];
const LAL_KOT = [28.5277, 77.1814], ANANGTAL = [28.5272, 77.1833], YOGMAYA = [28.5257, 77.1822], RAI_PITHORA = [28.5197, 77.1945];
const SHAMSI = [28.5142, 77.1783], SULTAN_GHARI = [28.5334, 77.1371], BALBAN = [28.5197, 77.1888], KHAN_SHAHID = [28.5182, 77.1874];
const RAJON = [28.5203, 77.1834], GANDHAK = [28.5209, 77.1817], KAKI = [28.5192, 77.1803];
// the Tomara hills and older sites
const SURAJKUND = [28.4838, 77.2827], ANANGPUR = [28.4733, 77.2761], BAHAPUR = [28.5586, 77.2566], PURANA_QILA = [28.6094, 77.2442];
// Siri, Jahanpanah and the south
const SIRI = [28.5522, 77.2247], HAUZ_KHAS = [28.5550, 77.1919], MADRASA = [28.5533, 77.1933], FIROZ_TOMB = [28.5530, 77.1935];
const BIJAY_MANDAL = [28.5409, 77.2061], BEGUMPUR = [28.5392, 77.2065], SATPULA = [28.5317, 77.2236], KHIRKI = [28.5315, 77.2198];
const CHIRAGH = [28.5381, 77.2281], BAHLUL_TOMB = [28.5387, 77.2221], MOTH = [28.5626, 77.2180];
const TUGHLAQABAD = [28.5119, 77.2608], GHIYAS_TOMB = [28.5093, 77.2613], ADILABAD = [28.5060, 77.2681];
// the river side and the north
const KILOKRI = [28.5782, 77.2644], NIZAMUDDIN = [28.5914, 77.2420], KOTLA = [28.6353, 77.2443], TOPRA_PILLAR = [28.6358, 77.2456];
const RIDGE_PILLAR = [28.6738, 77.2119], PIR_GHAIB = [28.6763, 77.2132], KALAN = [28.6450, 77.2308], RAZIA_TOMB = [28.6454, 77.2316];
const WAZIRABAD = [28.7121, 77.2282], LONI = [28.7317, 77.2901], PALAM = [28.5919, 77.0828];
const MUBARAK_TOMB = [28.5738, 77.2238], MUHAMMAD_TOMB = [28.5910, 77.2183], BARA_GUMBAD = [28.5930, 77.2203], SHISH_GUMBAD = [28.5938, 77.2202], SIKANDAR_TOMB = [28.5963, 77.2216];
// Jahanpanah, the walled ground between Qila Rai Pithora and Siri (as WALLS in eras.js)
const JAHANPANAH = [[28.5440, 77.2260], [28.5460, 77.2130], [28.5400, 77.1990], [28.5330, 77.1900], [28.5290, 77.1950], [28.5300, 77.2080], [28.5330, 77.2200], [28.5390, 77.2280]];
// approaches: the road from the Punjab (Panipat, Sonipat), the road from the west by Palam, and the Yamuna from the north
const FROM_NW = [[29.0400, 77.0200], [28.8500, 77.1000], [28.7200, 77.1600]];
const FROM_WEST = [[28.7200, 76.7000], [28.6500, 76.9000], PALAM];
const DOWN_RIVER = [[29.0400, 77.1700], [28.8500, 77.2050], [28.7300, 77.2300], [28.6800, 77.2350]];
// opposite the Ridge on the east bank, where Timur camped before crossing (about here)
const EAST_BANK = [28.6850, 77.2550];
const TARAIN = 'Ghurid conquest, 1191–93', MONGOL = 'Mongol attacks on Delhi, 1299–1303', TIMUR = 'Timur’s invasion, 1398–99';

window.EVENTS1 = [
{ y: 400, disp: 'c. 400', t: 'The old town at Indraprastha', k: 'people', at: PURANA_QILA, wiki: 'Indraprastha', span: 22,
  d: 'Digs under Purana Qila found houses, wells and streets from Mauryan to Gupta and Rajput times, on the mound tradition calls Indraprastha. Ashoka’s edict at Bahapur, of the 3rd century BCE, is Delhi’s oldest writing. About 400 the iron pillar is forged, elsewhere.',
  src: [ASI, ['Indraprastha — Wikipedia', W('Indraprastha')], ['Ashokan Edicts in Delhi — Wikipedia', W('Ashokan_Edicts_in_Delhi')], ['Iron pillar of Delhi — Wikipedia', W('Iron_pillar_of_Delhi')]],
  fx: [{ zone: [28.6094, 77.2442, 0.6], c: 'gold', label: 'The Purana Qila mound: Indraprastha of tradition' }, { mark: BAHAPUR, label: 'Bahapur: Ashoka’s rock edict, 3rd century BCE (found 1966)' },
       { path: [[28.5586, 77.2566], [28.5850, 77.2500], [28.6094, 77.2442]], c: 'white', dash: 1, label: 'An old trunk route along the Yamuna (inferred)' }] },

{ y: 736, disp: 'c. 736 (tradition)', t: 'The Tomaras at Anangpur', k: 'crown', at: ANANGPUR, lm: 'Anangpur dam', wiki: 'Anangpur Dam', span: 26,
  d: 'Bardic tradition has Anangpal I found the Tomara line in 736 and rule from Anangpur in the Aravalli hills, where a stone dam 50 m long and ruined fortifications are ascribed to the family. The ASI is sure of them only from the late 900s.',
  src: [['Anangpur Dam — Wikipedia', W('Anangpur_Dam')], ['Tomaras of Delhi — Wikipedia', W('Tomaras_of_Delhi')], ['Surajkund — Wikipedia', W('Surajkund')], ASI],
  fx: [{ zone: [28.4733, 77.2761, 1.2], c: 'gold', label: 'Anangpur: dam and ruined fort, ascribed to Anangpal' }, { mark: PURANA_QILA, label: 'Indraprastha, the old town on the river' },
       { zone: [28.4900, 77.2300, 4.5], c: 'green', label: 'The Aravalli hills south of Delhi' }] },

{ y: 950, disp: 'c. 10th century', t: 'Suraj Kund, the sun’s pool', k: 'water', at: SURAJKUND, lm: 'Suraj Kund', wiki: 'Surajkund', span: 12,
  d: 'A Tomara king, Surajpal, known only from bardic tradition, is credited with Suraj Kund: a semicircular stepped stone embankment that holds the rain off the Aravalli hills, with a sun temple on its west. Firoz Shah Tughlaq repairs the steps four centuries later.',
  src: [['Surajkund — Wikipedia', W('Surajkund')], ASI],
  fx: [{ zone: [28.4838, 77.2827, 0.5], c: 'blue', label: 'Suraj Kund reservoir' }, { mark: ANANGPUR, label: 'Anangpur dam, upstream' },
       { arrow: [ANANGPUR, [28.4790, 77.2790], SURAJKUND], c: 'blue', label: 'Seasonal stream' }] },

{ y: 1052, disp: 'c. 1052', t: 'Anangpal builds Lal Kot', k: 'fort', major: 1, at: LAL_KOT, lm: 'Lal Kot', wiki: 'Qila Rai Pithora', span: 7,
  d: 'Anangpal II of the Tomaras raises Lal Kot, Delhi’s first known fortification, on the rocky ground at Mehrauli. Tradition, and a short inscription on the iron pillar read as Samvat 1109, date the founding of Dhillika to 1052; the walls are finished about 1060.',
  src: [['Qila Rai Pithora — Wikipedia', W('Qila_Rai_Pithora')], ['Anangpal Tomar — Wikipedia', W('Anangpal_Tomar')], ASI],
  fx: [{ zone: [28.5250, 77.1825, 0.7], c: 'red', label: 'Lal Kot (approximate)' }, { mark: ANANGTAL, label: 'Anang Tal, his tank' }, { mark: YOGMAYA, label: 'Yogmaya temple site' },
       { arrow: [ANANGPUR, [28.4950, 77.2300], [28.5150, 77.1950], LAL_KOT], c: 'white', label: 'From the old seat at Anangpur' }] },

{ y: 1055, disp: '11th century', t: 'The iron pillar is set up', k: 'temple', at: IRON, lm: 'Iron Pillar', wiki: 'Iron pillar of Delhi', span: 3,
  d: 'A 7.2-metre iron pillar, made about 400 as the standard of a Vishnu temple in memory of King Chandra, taken to be Chandragupta II, is set up in Lal Kot, by tradition by Anangpal. Where it first stood is disputed; Udayagiri is one proposal.',
  src: [['Iron pillar of Delhi — Wikipedia', W('Iron_pillar_of_Delhi')], ASI],
  fx: [{ mark: IRON, label: 'Iron pillar: over six tonnes, barely rusted' }, { zone: [28.5250, 77.1825, 0.7], c: 'red', label: 'Lal Kot (approximate)' },
       { arrow: [[28.3300, 77.4200], [28.4300, 77.3000], [28.4900, 77.2200], IRON], c: 'white', label: 'Brought from elsewhere, perhaps central India' }] },

{ y: 1152, disp: 'c. 1152', t: 'The Chauhans take Delhi', k: 'crown', at: LAL_KOT, wiki: 'Vigraharaja IV', span: 30,
  d: 'Vigraharaja IV, the Chauhan king of Ajmer, takes Delhi from the Tomaras, who stay on as vassals. An old manuscript gives 1152; the ASI says soon after his accession about 1153. His inscription of 1164 is on the Ashokan pillar later brought to Delhi.',
  src: [['Vigraharaja IV — Wikipedia', W('Vigraharaja_IV')], ASI],
  fx: [{ arrow: [[28.3000, 76.7200], [28.4000, 76.9500], [28.4900, 77.1200], LAL_KOT], c: 'orange', label: 'Chauhan army from Ajmer' }, { zone: [28.5250, 77.1825, 0.7], c: 'red', label: 'Lal Kot, the Tomara fort' }] },

{ y: 1180, disp: 'c. 1180', t: 'Qila Rai Pithora', k: 'fort', at: RAI_PITHORA, lm: 'Qila Rai Pithora', wiki: 'Prithviraj Chauhan', span: 8,
  d: 'Prithviraj III, called Rai Pithora, king from 1177, is credited with enclosing Lal Kot in rubble ramparts 5–6 m thick and up to 18 m high: Qila Rai Pithora, the first of Delhi’s “seven cities”. Excavation has questioned the attribution. His capital stays at Ajmer.',
  src: [ASI, ['Qila Rai Pithora — Wikipedia', W('Qila_Rai_Pithora')], ['Prithviraj Chauhan — Wikipedia', W('Prithviraj_Chauhan')]],
  fx: [{ zone: [28.5235, 77.1900, 1.5], c: 'orange', label: 'Qila Rai Pithora (approximate)' }, { zone: [28.5250, 77.1825, 0.7], c: 'red', label: 'Lal Kot, now its citadel' },
       { mark: RAI_PITHORA, label: 'Surviving ramparts' }] },

{ date: '1191', t: 'First battle of Tarain', k: 'battle', g: TARAIN, war: 1, at: LAL_KOT, wiki: 'First Battle of Tarain', whole: 1,
  d: 'Muhammad of Ghor seizes Tabarhindah and meets Prithviraj’s army early in 1191 at Tarain, some 130 km north of Delhi. Govindaraja, the chief of Delhi, fights in the Chauhan front line and wounds him with a javelin. The Ghurid army is routed.',
  src: [['First Battle of Tarain — Wikipedia', W('First_Battle_of_Tarain')], ['Prithviraj Chauhan — Wikipedia', W('Prithviraj_Chauhan')], ASI],
  fx: [{ arrow: [LAL_KOT, [28.7200, 77.1600], [28.8600, 77.0950]], c: 'orange', label: 'Delhi’s contingent marches north to Tarain' },
       { zone: [28.5235, 77.1880, 1.4], c: 'orange', label: 'Delhi, a Chauhan fort town' }] },

{ date: '1192', t: 'Second battle of Tarain', k: 'battle', g: TARAIN, war: 1, major: 1, at: LAL_KOT, wiki: 'Second Battle of Tarain', whole: 1,
  d: 'Muhammad of Ghor returns in 1192. On the same field he attacks at dawn, has his horse-archers feign retreat, then throws in his reserve. Prithviraj is captured and later killed. Muhammad goes home, leaving his slave general Qutb ud-Din Aibak in charge.',
  src: [['Second Battle of Tarain — Wikipedia', W('Second_Battle_of_Tarain')], ['Prithviraj Chauhan — Wikipedia', W('Prithviraj_Chauhan')], ASI],
  fx: [{ arrow: FROM_NW.concat([[28.6000, 77.1800], LAL_KOT]), c: 'red', label: 'The road from Tarain lies open' },
       { zone: [28.5235, 77.1880, 1.4], c: 'orange', label: 'Delhi' }] },

{ y: 1192.9, disp: '1192–93', t: 'Aibak takes Delhi', k: 'battle', g: TARAIN, war: 1, at: LAL_KOT, wiki: 'Qutb ud-Din Aibak', span: 24,
  d: 'Aibak takes Meerut and Baran, then Delhi, in 1192; the ASI’s history says 1193. At first a Tomara chief is kept on as vassal. The chronicler Hasan Nizami calls the fort unequalled in height and strength. It becomes the Ghurid headquarters in India.',
  src: [['Qutb ud-Din Aibak — Wikipedia', W('Qutb_ud-Din_Aibak')], ['Qila Rai Pithora — Wikipedia', W('Qila_Rai_Pithora')], ASI],
  fx: [{ arrow: [[28.9700, 77.6200], [28.8200, 77.4300], [28.6500, 77.2800], [28.5600, 77.2100], [28.5300, 77.1900]], c: 'red', label: 'Aibak, by way of Meerut' },
       { zone: [28.5235, 77.1880, 1.4], c: 'red', label: 'Qila Rai Pithora, taken' }, { zone: [28.5250, 77.1825, 0.7], c: 'gold', label: 'Lal Kot, Aibak’s seat' }] },

{ y: 1193.2, disp: '1193–98', t: 'A mosque from 27 temples', k: 'temple', at: IRON, lm: 'Quwwat-ul-Islam mosque', wiki: 'Qutb Minar complex', span: 3,
  d: 'Aibak builds Delhi’s first congregational mosque inside Lal Kot with the carved columns of 27 Hindu and Jain temples, as his inscription on the east gate records. Begun in 1192 or 1193, it is finished in 1198; a screen of five stone arches follows.',
  src: [['Qutb Minar complex — Wikipedia', W('Qutb_Minar_complex')], ASI],
  fx: [{ zone: [28.5247, 77.1851, 0.12], c: 'green', label: 'Quwwat-ul-Islam mosque: court 43 m by 33 m' }, { mark: IRON, label: 'Iron pillar, kept in the court' },
       { zone: [28.5250, 77.1825, 0.7], c: 'red', label: 'Lal Kot' }] },

{ date: '1199', t: 'The Qutb Minar is begun', k: 'temple', major: 1, at: QUTB, lm: 'Qutb Minar', wiki: 'Qutb Minar', span: 3,
  d: 'Aibak lays the foundation of the Qutb Minar beside his mosque, a tower of victory and a minaret for the call to prayer; its models are the brick towers of Ghazni. He probably raises only the first storey. The base is 14.3 m across.',
  src: [['Qutb Minar — Wikipedia', W('Qutb_Minar')], ASI],
  fx: [{ mark: QUTB, label: 'Qutb Minar: first storey' }, { zone: [28.5247, 77.1851, 0.12], c: 'green', label: 'Quwwat-ul-Islam mosque' }, { zone: [28.5250, 77.1825, 0.7], c: 'red', label: 'Lal Kot' }] },

{ date: '1206-06-25', t: 'Aibak, first sultan', k: 'crown', at: LAL_KOT, wiki: 'Mamluk dynasty (Delhi)', whole: 1,
  d: 'Muhammad of Ghor is assassinated in March 1206. On 25 June Aibak takes the throne at Lahore, and the Delhi Sultanate begins under the Mamluk, or Slave, kings. He rules from Lahore and dies there in 1210 in a fall at polo.',
  src: [['Qutb ud-Din Aibak — Wikipedia', W('Qutb_ud-Din_Aibak')], ['Mamluk dynasty (Delhi) — Wikipedia', W('Mamluk_dynasty_(Delhi)')], ASI],
  fx: [{ zone: [28.5235, 77.1880, 1.4], c: 'gold', label: 'Delhi, second city of the new sultanate' },
       { arrow: [LAL_KOT, [28.7200, 77.1600], [28.8600, 77.0950]], c: 'white', label: 'To Lahore, Aibak’s capital' }] },

{ date: '1211', t: 'Iltutmish makes Delhi the capital', k: 'crown', at: LAL_KOT, wiki: 'Iltutmish', span: 30,
  d: 'When Aibak dies the nobles at Lahore raise Aram Shah. Iltutmish, Aibak’s son-in-law and governor of Badaun, marches to Delhi, seizes power and defeats Aram Shah’s army in 1211. He rules from Delhi until 1236: the first sultan to make it his capital.',
  src: [['Iltutmish — Wikipedia', W('Iltutmish')], ASI],
  fx: [{ arrow: [[28.4700, 77.6300], [28.4900, 77.4500], [28.5100, 77.2800], [28.5230, 77.1950]], c: 'gold', label: 'Iltutmish from Badaun' },
       { arrow: FROM_NW.concat([[28.6200, 77.1800]]), c: 'red', label: 'Aram Shah’s army from Lahore, beaten' }, { zone: [28.5235, 77.1880, 1.4], c: 'gold', label: 'Delhi' }] },

{ y: 1220, disp: 'c. 1220', t: 'The Qutb Minar is finished', k: 'temple', at: QUTB, wiki: 'Qutb Minar', span: 3,
  d: 'Iltutmish adds three storeys of fluted red and buff sandstone to Aibak’s tower. In 1230 he doubles the mosque so that the minar stands inside it. After lightning in 1368 Firoz Shah Tughlaq rebuilds the top as two storeys with marble: 72.5 m, 379 steps.',
  src: [['Qutb Minar — Wikipedia', W('Qutb_Minar')], ASI],
  fx: [{ mark: QUTB, label: 'Qutb Minar: four storeys by c. 1220, five from 1368' }, { zone: [28.5248, 77.1851, 0.2], c: 'green', label: 'Mosque as enlarged in 1230' }] },

{ y: 1230, disp: 'c. 1230', t: 'Hauz-i-Shamsi', k: 'water', at: SHAMSI, lm: 'Hauz-i-Shamsi', wiki: 'Hauz-i-Shamsi', span: 5,
  d: 'Iltutmish digs a great rain-fed tank south of the town. The story is that the Prophet showed him the place in a dream and he found there the hoofprint of the Prophet’s horse. A century later Ibn Battuta admires its size and its island pavilion.',
  src: [['Hauz-i-Shamsi — Wikipedia', W('Hauz-i-Shamsi')], ASI],
  fx: [{ zone: [28.5142, 77.1783, 0.3], c: 'blue', label: 'Hauz-i-Shamsi' }, { mark: [28.5132, 77.1770], label: 'Domed pavilion of the hoofprint' }, { mark: GANDHAK, label: 'Gandhak ki Baoli, a stepwell of his reign' }, { mark: KAKI, label: 'Grave of the Sufi Qutbuddin Bakhtiyar Kaki, d. 1235 (ASI: 1236)' },
       { zone: [28.5250, 77.1825, 0.7], c: 'red', label: 'Lal Kot' }] },

{ date: '1231', t: 'Sultan Ghari', k: 'temple', at: SULTAN_GHARI, lm: 'Sultan Ghari', wiki: 'Sultan Ghari', span: 14,
  d: 'Iltutmish buries his eldest son and heir, Nasiruddin Mahmud, who died in Bengal in 1229, in an octagonal crypt under a walled platform with corner towers, west of the Qutb. Built of temple pillars and lintels, it is India’s first monumental Muslim tomb.',
  src: [ASI, ['Sultan Ghari — Wikipedia', W('Sultan_Ghari')]],
  fx: [{ mark: SULTAN_GHARI, label: 'Sultan Ghari’s tomb, 1231' }, { arrow: [QUTB, [28.5300, 77.1600], SULTAN_GHARI], c: 'white', label: 'West of the city' }] },

{ date: '1236-11-19', t: 'Razia takes the throne', k: 'crown', at: LAL_KOT, wiki: 'Razia Sultan', span: 22,
  d: 'After six months of misrule by her half-brother Ruknuddin Firuz, Iltutmish’s daughter Razia is enthroned on 19 November 1236 with the backing of Delhi’s townspeople: the only woman to rule the Sultanate. Deposed in April 1240, she is killed near Kaithal on 15 October.',
  src: [['Razia Sultan — Wikipedia', W('Razia_Sultan')], ASI],
  fx: [{ zone: [28.5235, 77.1880, 1.4], c: 'gold', label: 'Delhi: Razia enthroned' }, { mark: RAZIA_TOMB, label: 'Her grave by tradition, Bulbuli Khana' },
       { arrow: [LAL_KOT, [28.7200, 77.1600], [28.8600, 77.0950]], c: 'white', label: 'Kaithal, where she died, far to the north' }] },

{ y: 1287, disp: 'c. 1287', t: 'Balban’s tomb: a true arch', k: 'temple', at: BALBAN, lm: 'Balban’s tomb', wiki: 'Tomb of Balban', span: 4,
  d: 'Balban, once Iltutmish’s slave, is sultan from 18 February 1266 to January 1287. The rubble tomb believed to be his, now roofless, is the first building in India to use the true arch. His son Muhammad, killed fighting Mongols in 1285, lies nearby.',
  src: [ASI, ['Tomb of Balban — Wikipedia', W('Tomb_of_Balban')], ['Balban — Wikipedia', W('Balban')]],
  fx: [{ mark: BALBAN, label: 'Balban’s tomb' }, { mark: KHAN_SHAHID, label: 'Tomb of Khan Shahid' }, { mark: QUTB, label: 'Qutb Minar' }] },

{ y: 1287.5, disp: '1287–90', t: 'Kilokri, the New City', k: 'crown', at: KILOKRI, wiki: 'Jalal-ud-Din Khalji', span: 16,
  d: 'Balban’s grandson Kaiqubad moves the court to a palace and garden at Kilokri on the Yamuna, and dies there, probably murdered, on 1 February 1290. Jalal ud-Din Khalji, about seventy, is enthroned in the unfinished palace on 13 June and rules from it at first.',
  src: [['Jalal-ud-Din Khalji — Wikipedia', W('Jalal-ud-Din_Khalji')], ['Muiz ud din Qaiqabad — Wikipedia', W('Muiz_ud_din_Qaiqabad')], STEPHEN, ASI],
  fx: [{ zone: [28.5782, 77.2644, 0.9], c: 'gold', label: 'Kilokri: palace and New City (about here)' }, { arrow: [[28.5250, 77.1900], [28.5500, 77.2300], KILOKRI], c: 'white', label: 'The court leaves Old Delhi' },
       { zone: [28.5235, 77.1880, 1.4], c: 'orange', label: 'Old Delhi' }] },

{ y: 1299.9, disp: 'late 1299', t: 'The battle of Kili', k: 'battle', g: MONGOL, war: 1, at: [28.6300, 77.2000], wiki: 'Battle of Kili', span: 40,
  d: 'Qutlugh Khwaja of the Chagatai Mongols marches on Delhi to conquer it and camps at Kili, about 10 km out. Alauddin Khalji, sultan since 1296, leads the army out. His general Zafar Khan charges unbidden and is killed; on the third night the Mongols withdraw.',
  src: [['Battle of Kili — Wikipedia', W('Battle_of_Kili')], ['Alauddin Khalji — Wikipedia', W('Alauddin_Khalji')]],
  fx: [{ arrow: FROM_NW.concat([[28.6500, 77.1900]]), c: 'red', label: 'Qutlugh Khwaja’s Mongol army' }, { zone: [28.6300, 77.2000, 2.5], c: 'red', label: 'Kili: site uncertain, north of the city' },
       { arrow: [[28.5235, 77.1880], SIRI, [28.6000, 77.2100]], c: 'gold', label: 'Alauddin marches out by Siri' }, { zone: [28.5235, 77.1880, 1.4], c: 'gold', label: 'Delhi, crowded with refugees' }] },

{ y: 1303.7, disp: '1303', t: 'Mongols besiege Delhi', k: 'battle', g: MONGOL, war: 1, at: SIRI, wiki: 'Mongol invasion of India (1303)', span: 26,
  d: 'While Alauddin is at Chittor, Taraghai brings 30,000 or 40,000 Mongol horsemen to Delhi. Back just in time, the sultan entrenches at Siri behind a ditch and a rampart of house doors. The Mongols hold the roads and suburbs for two months, then leave.',
  src: [['Mongol invasion of India (1303) — Wikipedia', W('Mongol_invasion_of_India_(1303)')], ['Siri Fort — Wikipedia', W('Siri_Fort')]],
  fx: [{ arrow: FROM_NW.concat([[28.6200, 77.1900], [28.5750, 77.2150]]), c: 'red', label: 'Taraghai’s army' }, { zone: [28.5522, 77.2247, 0.9], c: 'gold', label: 'Alauddin’s entrenched camp at Siri' },
       { zone: [28.5235, 77.1880, 1.4], c: 'orange', label: 'Old Delhi' }, { mark: SHAMSI, label: 'The royal tank, raided' },
       { path: [[28.6200, 77.2700], [28.5700, 77.2850], [28.5300, 77.3050]], c: 'red', dash: 1, label: 'Yamuna fords held by the Mongols' }] },

{ y: 1303.9, disp: 'c. 1303', t: 'Siri, the second city', k: 'fort', g: MONGOL, major: 1, at: SIRI, lm: 'Siri', wiki: 'Siri Fort', span: 8,
  d: 'After the siege Alauddin walls his camp ground as Siri, the first city here founded by a sultan: an oval of rubble walls with flame-shaped battlements and, it is said, seven gates. His thousand-pillared palace is lost. West of it he digs the reservoir Hauz-i-Alai.',
  src: [ASI, ['Siri Fort — Wikipedia', W('Siri_Fort')], ['Hauz Khas Complex — Wikipedia', W('Hauz_Khas_Complex')]],
  fx: [{ zone: [28.5520, 77.2215, 0.85], c: 'red', label: 'Siri (approximate)' }, { zone: [28.5550, 77.1919, 0.35], c: 'blue', label: 'Hauz-i-Alai, later Hauz Khas' },
       { mark: [28.5483, 77.2141], label: 'Shahpur Jat: ruins inside the walls' }, { zone: [28.5235, 77.1880, 1.4], c: 'orange', label: 'Old Delhi' }] },

{ date: '1311', t: 'The Alai Darwaza', k: 'temple', at: ALAI_DARWAZA, lm: 'Alai Darwaza', wiki: 'Alai Darwaza', span: 3,
  d: 'Alauddin doubles the Qutb mosque. Its south gate, dated 1311, is the first building in India made wholly on Islamic principles of arch and dome, in red sandstone banded with marble. His second minar, meant to be twice the Qutb’s size, stops at 24.5 m.',
  src: [ASI, ['Alai Darwaza — Wikipedia', W('Alai_Darwaza')], ['Qutb Minar complex — Wikipedia', W('Qutb_Minar_complex')]],
  fx: [{ mark: ALAI_DARWAZA, label: 'Alai Darwaza, 1311' }, { mark: ALAI_MINAR, label: 'Alai Minar, unfinished' }, { mark: QUTB, label: 'Qutb Minar' },
       { mark: [28.5239, 77.1843], label: 'Alauddin’s tomb and college, 1316 (about here)' }] },

{ date: '1320-09-06', t: 'The battle of Lahrawat', k: 'battle', war: 1, at: [28.5750, 77.2150], wiki: 'Battle of Lahrawat', span: 40,
  d: 'Mubarak Shah is murdered on 9 July 1320 by his favourite Khusrau Khan, who takes the throne. Ghazi Malik Tughluq, governor of Dipalpur, marches in by Palam, beats him north of Siri and is proclaimed Ghiyas ud-Din Tughluq on 6 September; the ASI says 1321.',
  src: [['Battle of Lahrawat — Wikipedia', W('Battle_of_Lahrawat')], ['Khusrau Khan — Wikipedia', W('Khusrau_Khan')], ['Ghiyath al-Din Tughluq — Wikipedia', W('Ghiyath_al-Din_Tughluq')], ASI],
  fx: [{ arrow: FROM_WEST.concat([[28.5850, 77.1700], [28.5780, 77.2100]]), c: 'red', label: 'Tughluq from the Punjab, by Hansi and Palam' }, { zone: [28.5750, 77.2150, 1.3], c: 'red', label: 'Lahrawat plain (about here)' },
       { arrow: [SIRI, [28.5600, 77.2000], [28.5650, 77.2080]], c: 'orange', label: 'Khusrau Khan’s camp before Hauz-i-Alai' }, { zone: [28.5520, 77.2215, 0.85], c: 'gold', label: 'Siri' }] },

{ date: '1321', t: 'Tughlaqabad, the third city', k: 'fort', major: 1, at: TUGHLAQABAD, lm: 'Tughlaqabad', wiki: 'Tughlaqabad Fort', span: 9,
  d: 'Ghiyas ud-Din Tughluq builds a fortress city on a rocky hill 8 km east of the Qutb: sloping rubble walls 10–15 m high and 6.5 km round, a citadel, palaces and a gridded town, above a reservoir dammed between the hills. It empties after 1327.',
  src: [ASI, ['Tughlaqabad Fort — Wikipedia', W('Tughlaqabad_Fort')]],
  fx: [{ zone: [28.5135, 77.2610, 1.2], c: 'red', label: 'Tughlaqabad (approximate)' }, { mark: GHIYAS_TOMB, label: 'His tomb, once in the lake' },
       { path: [[28.5108, 77.2612], GHIYAS_TOMB], c: 'white', label: 'Causeway on 27 arches' }, { zone: [28.5060, 77.2640, 0.6], c: 'blue', label: 'The former reservoir' }] },

{ date: '1325-02', t: 'The pavilion at Afghanpur', k: 'crown', at: GHIYAS_TOMB, lm: 'Ghiyas ud-Din’s tomb', wiki: 'Ghiyath al-Din Tughluq', span: 12,
  d: 'Returning from Bengal in February 1325, Ghiyas ud-Din is killed when a wooden pavilion put up to welcome him at Afghanpur, near Tughlaqabad, collapses. Ibn Battuta blames his son Muhammad. He lies in his red sandstone fortress-tomb. Wikipedia places the death at Kara.',
  src: [STEPHEN, ASI, ['Ghiyath al-Din Tughluq — Wikipedia', W('Ghiyath_al-Din_Tughluq')]],
  fx: [{ mark: GHIYAS_TOMB, label: 'Tomb of Ghiyas ud-Din Tughluq' }, { zone: [28.5135, 77.2610, 1.2], c: 'red', label: 'Tughlaqabad' },
       { arrow: [[28.4000, 77.5800], [28.4500, 77.4200], [28.4900, 77.3100], [28.5080, 77.2750]], c: 'white', label: 'The sultan’s return from Bengal' }] },

{ date: '1325-04-03', t: 'Nizamuddin Auliya dies', k: 'temple', major: 1, at: NIZAMUDDIN, lm: 'Nizamuddin Dargah', wiki: 'Nizamuddin Auliya', span: 6,
  d: 'The Chishti saint Nizamuddin, born at Badaun, dies at his hospice in Ghiyaspur on 3 April 1325; his poet-disciple Amir Khusrau follows in October. Legend has him answer the angry Ghiyas ud-Din: “Delhi is still far.” The present tomb dates from 1562–63.',
  src: [['Nizamuddin Auliya — Wikipedia', W('Nizamuddin_Auliya')], ['Hazrat Nizamuddin Dargah — Wikipedia', W('Hazrat_Nizamuddin_Dargah')], ASI],
  fx: [{ zone: [28.5914, 77.2420, 0.3], c: 'green', label: 'Ghiyaspur: Nizamuddin’s shrine' }, { mark: [28.5919, 77.2419], label: 'His stepwell, dug while Tughlaqabad was building' },
       { mark: [28.5914, 77.2418], label: 'Jamaat Khana mosque, Khalji period' }, { mark: KILOKRI, label: 'Kilokri' }] },

{ y: 1326.5, disp: '1326–27', t: 'Jahanpanah, refuge of the world', k: 'fort', at: BIJAY_MANDAL, lm: 'Bijay Mandal', wiki: 'Jahanpanah', span: 11,
  d: 'Muhammad bin Tughluq walls in the suburbs lying between Old Delhi and Siri and calls the fourth city Jahanpanah; Timur later counts thirteen gates. Its palace of a thousand pillars stood by Bijay Mandal. He also builds Adilabad fort and the Satpula weir.',
  src: [ASI, ['Jahanpanah — Wikipedia', W('Jahanpanah')], ['Satpula — Wikipedia', W('Satpula')]],
  fx: [{ poly: JAHANPANAH, c: 'red', label: 'Jahanpanah (approximate)' }, { mark: BIJAY_MANDAL, label: 'Bijay Mandal and the Hazar Sutun palace' }, { mark: SATPULA, label: 'Satpula weir, in the city wall' },
       { mark: ADILABAD, label: 'Adilabad fort' }, { zone: [28.5520, 77.2215, 0.85], c: 'orange', label: 'Siri' }, { zone: [28.5235, 77.1880, 1.4], c: 'orange', label: 'Old Delhi' }] },

{ date: '1327', t: 'The capital goes to Daulatabad', k: 'people', at: TUGHLAQABAD, wiki: 'Muhammad bin Tughluq', whole: 1,
  d: 'In 1327 Muhammad bin Tughluq orders the court and Delhi’s people to Daulatabad in the Deccan, along a road with halting stations every two miles. Many die. Barani’s “not a cat or dog was left” is thought exaggerated; later they are brought back.',
  src: [['Muhammad bin Tughluq — Wikipedia', W('Muhammad_bin_Tughluq')], ASI],
  fx: [{ arrow: [[28.5350, 77.2100], [28.5000, 77.2500], [28.4500, 77.2900], [28.3900, 77.3200]], c: 'red', label: 'To Daulatabad in the Deccan' },
       { poly: JAHANPANAH, c: 'orange', label: 'Jahanpanah' }, { zone: [28.5135, 77.2610, 1.2], c: 'orange', label: 'Tughlaqabad' }] },

{ date: '1334', t: 'Ibn Battuta, judge of Delhi', k: 'people', at: BIJAY_MANDAL, wiki: 'Ibn Battuta', span: 30,
  d: 'The Moroccan traveller Ibn Battuta reaches Delhi in 1334. Muhammad bin Tughluq hires him at 5,000 silver dinars a year and makes him a judge. He describes the walls, the Qutb and the famine of 1335, and leaves in 1341 as envoy to China.',
  src: [ORIAS, ['Ibn Battuta — Wikipedia', W('Ibn_Battuta')], ASI],
  fx: [{ arrow: FROM_WEST.concat([[28.5700, 77.1500], BIJAY_MANDAL]), c: 'white', label: 'Ibn Battuta from the Indus, crossed in September 1333' }, { poly: JAHANPANAH, c: 'gold', label: 'Jahanpanah, the sultan’s city' },
       { mark: BIJAY_MANDAL, label: 'Palace of a thousand pillars' }, { mark: SHAMSI, label: 'Hauz-i-Shamsi, which he describes' }] },

{ y: 1343, disp: 'c. 1343', t: 'The great mosque of Jahanpanah', k: 'temple', at: BEGUMPUR, lm: 'Begumpur mosque', wiki: 'Begumpur Mosque', span: 5,
  d: 'The Friday mosque at Begumpur has a court 94 m by 88 m and a three-aisled hall behind 24 arches, the central one flanked by tapering minarets. One view dates it to Muhammad bin Tughluq, about 1343; the ASI credits Firoz Shah’s minister Junan Shah.',
  src: [ASI, ['Begumpur Mosque — Wikipedia', W('Begumpur_Mosque')]],
  fx: [{ mark: BEGUMPUR, label: 'Begumpur mosque' }, { mark: BIJAY_MANDAL, label: 'Bijay Mandal' }, { poly: JAHANPANAH, c: 'red', label: 'Jahanpanah (approximate)' }] },

{ y: 1352, disp: 'c. 1352', t: 'A college on the royal tank', k: 'edu', at: MADRASA, lm: 'Hauz Khas', wiki: 'Hauz Khas Complex', span: 5,
  d: 'Firoz Shah Tughlaq, sultan from March 1351, clears Alauddin’s silted reservoir and about 1352 builds a two-storeyed madrasa along its south and east banks. He dies on 20 September 1388 and is buried in the domed tomb at its corner.',
  src: [ASI, ['Hauz Khas Complex — Wikipedia', W('Hauz_Khas_Complex')], ['Firuz Shah Tughlaq — Wikipedia', W('Firuz_Shah_Tughlaq')]],
  fx: [{ zone: [28.5550, 77.1919, 0.35], c: 'blue', label: 'Hauz Khas, the royal tank' }, { path: [[28.5540, 77.1939], [28.5530, 77.1935], [28.5532, 77.1930]], c: 'gold', label: 'Madrasa wings' },
       { mark: FIROZ_TOMB, label: 'Tomb of Firoz Shah, 1388' }, { zone: [28.5520, 77.2215, 0.85], c: 'orange', label: 'Siri' }] },

{ date: '1354', t: 'Firozabad, on the river', k: 'fort', major: 1, at: KOTLA, lm: 'Kotla Firoz Shah', wiki: 'Feroz Shah Kotla', span: 16,
  d: 'Firoz Shah founds a fifth city on the Yamuna, some 9 km north of Siri; chroniclers have it stretch from Hauz Khas to the Ridge. Its citadel, the Kotla, held palaces, a stepwell and a Friday mosque, with steps down to the river.',
  src: [ASI, ['Feroz Shah Kotla — Wikipedia', W('Feroz_Shah_Kotla')], STEPHEN],
  fx: [{ zone: [28.6355, 77.2440, 0.5], c: 'red', label: 'Kotla Firoz Shah, the citadel' }, { zone: [28.6400, 77.2300, 2.4], c: 'orange', label: 'Firozabad (extent uncertain)' },
       { arrow: [[28.5350, 77.2100], [28.5800, 77.2300], [28.6250, 77.2400]], c: 'white', label: 'The court moves north to the river' }, { mark: PIR_GHAIB, label: 'Hunting palace on the Ridge, 1354' }] },

{ date: '1356', t: 'Ashoka’s pillars come to Delhi', k: 'civic', at: TOPRA_PILLAR, lm: 'Ashokan pillar', wiki: 'Delhi-Topra pillar', span: 12,
  d: 'Firoz Shah has a 13-metre Ashokan pillar lowered onto cotton at Topra, hauled on a 42-wheeled cart, 200 men to a rope, floated down the Yamuna and set on a stepped pyramid in the Kotla in 1356. A second, from Meerut, goes to the Ridge.',
  src: [STEPHEN, ASI, ['Delhi-Topra pillar — Wikipedia', W('Delhi-Topra_pillar')], ['Pillars of Ashoka — Wikipedia', W('Pillars_of_Ashoka')]],
  fx: [{ arrow: DOWN_RIVER.concat([[28.6500, 77.2470], TOPRA_PILLAR]), c: 'gold', label: 'By boat from Topra, 90 kos upriver' }, { mark: TOPRA_PILLAR, label: 'Delhi–Topra pillar' },
       { arrow: [[28.9700, 77.6200], [28.8300, 77.4200], [28.7200, 77.2800], RIDGE_PILLAR], c: 'gold', label: 'The Meerut pillar' }, { mark: RIDGE_PILLAR, label: 'Delhi–Meerut pillar' }, { mark: PIR_GHAIB, label: 'Pir Ghaib, part of the hunting palace' }] },

{ y: 1356.7, disp: '1356', t: 'The Lamp of Delhi', k: 'temple', at: CHIRAGH, lm: 'Chiragh Delhi', wiki: 'Nasiruddin Chiragh Dehlavi', span: 6,
  d: 'Nasiruddin Mahmud, Nizamuddin’s successor as head of the Chishtis and called Chiragh-i-Dehli, is stabbed by a wandering fakir and dies in Ramzan 757 (1356). He is buried in the room he lived in; Firoz Shah builds the tomb, and a village grows round it.',
  src: [STEPHEN, ASI, ['Nasiruddin Chiragh Dehlavi — Wikipedia', W('Nasiruddin_Chiragh_Dehlavi')]],
  fx: [{ zone: [28.5381, 77.2281, 0.3], c: 'green', label: 'Dargah of Chiragh-i-Dehli' }, { poly: JAHANPANAH, c: 'orange', label: 'Jahanpanah' }, { mark: NIZAMUDDIN, label: 'Nizamuddin’s shrine' }] },

{ y: 1375, disp: 'c. 1370s', t: 'The mosque of windows', k: 'temple', at: KHIRKI, lm: 'Khirki mosque', wiki: 'Khirki Mosque', span: 5,
  d: 'Khan-i-Jahan Junan Shah, Firoz Shah’s minister, is credited with seven mosques. Khirki, 52 m square, is almost wholly roofed: 81 small domes in clusters of nine, with four open courts for light. It bears no date; Wikipedia gives 1351–54. His Kalan Masjid is dated 1387.',
  src: [ASI, ['Khirki Mosque — Wikipedia', W('Khirki_Mosque')], ['Kalan Masjid — Wikipedia', W('Kalan_Masjid')]],
  fx: [{ mark: KHIRKI, label: 'Khirki mosque' }, { mark: SATPULA, label: 'Satpula weir' }, { mark: BEGUMPUR, label: 'Begumpur mosque' }, { mark: KALAN, label: 'Kalan Masjid, 1387' },
       { poly: JAHANPANAH, c: 'orange', label: 'Jahanpanah' }] },

{ y: 1394.5, disp: '1394–97', t: 'Two sultans, two cities', k: 'crown', at: KOTLA, wiki: 'Mahmud Shah II', span: 20,
  d: 'Firoz Shah’s heirs fight over the throne. From 1394 his grandson Mahmud Shah is sultan in Old Delhi, under the minister Mallu Iqbal Khan, while a cousin, Nusrat Shah, holds court in Firozabad. Provinces break away, and Timur hears of it.',
  src: [['Mahmud Shah II — Wikipedia', W('Mahmud_Shah_II')], ['Sack of Delhi (1398) — Wikipedia', W('Sack_of_Delhi_(1398)')], ASI],
  fx: [{ zone: [28.6355, 77.2440, 0.8], c: 'purple', label: 'Firozabad: Nusrat Shah' }, { poly: JAHANPANAH, c: 'gold', label: 'Jahanpanah, Siri and Old Delhi: Mahmud Shah' },
       { zone: [28.5520, 77.2215, 0.85], c: 'gold', label: 'Siri' }] },

{ date: '1398-12-10', t: 'Timur at Loni', k: 'battle', g: TIMUR, war: 1, at: LONI, wiki: 'Timur', span: 34,
  d: 'Timur, who crossed the Indus in September, comes down the Yamuna, raids the Ridge palace, crosses and storms Loni fort about 10 December. On Friday 13 December, camped opposite the Ridge, he has his captives killed for fear they will rise; his memoirs claim 100,000.',
  src: [MALFUZAT, ['Sack of Delhi (1398) — Wikipedia', W('Sack_of_Delhi_(1398)')]],
  fx: [{ arrow: FROM_NW.concat([[28.7500, 77.2300], LONI]), c: 'red', label: 'Timur from the Punjab, by Panipat' }, { zone: [28.7317, 77.2901, 0.9], c: 'red', label: 'Loni fort, stormed' },
       { arrow: [LONI, [28.7050, 77.2700], EAST_BANK], c: 'red', label: 'To the camp opposite the Ridge' }, { zone: [28.6850, 77.2550, 1.0], c: 'red', label: 'Timur’s camp (about here): the captives killed' },
       { mark: PIR_GHAIB, label: 'Jahan-numa, Firoz Shah’s palace: skirmish with Mallu Khan' }] },

{ date: '1398-12-17', t: 'Battle before Delhi', k: 'battle', g: TIMUR, war: 1, at: [28.5900, 77.2100], wiki: 'Sack of Delhi (1398)', span: 30,
  d: 'Timur fords the Yamuna on 15 December and digs in. On the 17th Mahmud Shah and Mallu Khan come out with, by his count, 10,000 horse, 40,000 foot and 125 armoured elephants. Their wings break; the sultan flees by night. Timur camps at Hauz Khas.',
  src: [MALFUZAT, ['Sack of Delhi (1398) — Wikipedia', W('Sack_of_Delhi_(1398)')], ASI],
  fx: [{ arrow: [EAST_BANK, [28.6780, 77.2250], [28.6350, 77.2150], [28.6000, 77.2100]], c: 'red', label: 'Timur crosses and advances' }, { zone: [28.5900, 77.2100, 1.8], c: 'red', label: 'The battle (site uncertain)' },
       { arrow: [[28.5420, 77.2150], [28.5650, 77.2120], [28.5800, 77.2100]], c: 'gold', label: 'Mahmud Shah’s army from Jahanpanah' }, { mark: HAUZ_KHAS, label: 'Timur’s camp at Hauz Khas' },
       { arrow: [[28.5340, 77.2110], [28.5292, 77.2118], [28.5180, 77.2100]], c: 'white', label: 'The sultan flees by the Hauz Rani gate' }] },

{ date: '1398-12-18', t: 'Timur’s name in the mosques', k: 'crown', g: TIMUR, war: 1, at: HAUZ_KHAS, wiki: 'Hauz Khas Complex', span: 12,
  d: 'On Wednesday 18 December Timur sets his throne in the idgah outside the walls. The city’s scholars beg quarter; he grants it for a ransom. His standard goes up on the gates, the Friday sermon is read in his name, and 120 captured elephants parade.',
  src: [MALFUZAT, ['Hauz Khas Complex — Wikipedia', W('Hauz_Khas_Complex')]],
  fx: [{ zone: [28.5550, 77.1919, 0.5], c: 'red', label: 'Timur’s camp at Hauz Khas' }, { poly: JAHANPANAH, c: 'gold', label: 'Jahanpanah, held to ransom' }, { zone: [28.5520, 77.2215, 0.85], c: 'gold', label: 'Siri' },
       { zone: [28.5235, 77.1880, 1.4], c: 'gold', label: 'Old Delhi' }] },

{ date: '1398-12-26', t: 'The sack of Delhi', k: 'disaster', g: TIMUR, war: 1, major: 1, at: BIJAY_MANDAL, wiki: 'Jahanpanah', span: 12,
  d: 'Soldiers sent in to collect the ransom and seize refugees meet resistance on Thursday 26 December. For three days the army kills, burns and takes captives through Siri, Jahanpanah and Old Delhi; only the clerics’ quarter is spared. Timur keeps the masons for Samarkand.',
  src: [MALFUZAT, ['Sack of Delhi (1398) — Wikipedia', W('Sack_of_Delhi_(1398)')], ASI],
  fx: [{ poly: JAHANPANAH, c: 'red', label: 'Jahanpanah, sacked' }, { zone: [28.5520, 77.2215, 0.85], c: 'red', label: 'Siri, sacked' }, { zone: [28.5235, 77.1880, 1.4], c: 'red', label: 'Old Delhi, sacked on the fourth day' },
       { arrow: [HAUZ_KHAS, [28.5480, 77.2000], BIJAY_MANDAL], c: 'red', label: 'From the camp at Hauz Khas' }, { mark: IRON, label: 'Old Delhi’s Friday mosque: last resistance' }] },

{ date: '1399-01-01', t: 'Timur marches away', k: 'battle', g: TIMUR, war: 1, at: KOTLA, wiki: 'Feroz Shah Kotla', span: 40,
  d: 'After fifteen days Timur leaves on 1 January 1399. He prays in Firoz Shah’s mosque at the Kotla, camps by the Ridge palace, then crosses the Yamuna near Wazirabad. The ASI’s verdict: building in Delhi all but stops and recovery takes long.',
  src: [MALFUZAT, ASI, ['Timur — Wikipedia', W('Timur')]],
  fx: [{ arrow: [HAUZ_KHAS, [28.5900, 77.2250], KOTLA, [28.6700, 77.2250], WAZIRABAD, [28.7600, 77.3000], [28.8500, 77.4200]], c: 'red', label: 'Timur’s withdrawal, north-east across the Doab' },
       { mark: KOTLA, label: 'Friday mosque of Firozabad' }, { mark: WAZIRABAD, label: 'Wazirabad: the crossing' }, { poly: JAHANPANAH, c: 'orange', label: 'The ruined cities' }] },

{ date: '1414-05-28', t: 'Khizr Khan and the Sayyids', k: 'crown', at: SIRI, wiki: 'Khizr Khan', span: 40,
  d: 'Mahmud Shah, the last Tughlaq, dies in 1413 and the nobles choose Daulat Khan Lodi. Khizr Khan, whom Timur left in charge of Multan and Lahore, takes Delhi on 28 May 1414. He strikes no coins of his own and rules as the Timurids’ deputy.',
  src: [['Khizr Khan — Wikipedia', W('Khizr_Khan')], ['Sayyid dynasty — Wikipedia', W('Sayyid_dynasty')], ASI],
  fx: [{ arrow: FROM_NW.concat([[28.6200, 77.1900], SIRI]), c: 'red', label: 'Khizr Khan from the Punjab' }, { zone: [28.5520, 77.2215, 0.85], c: 'gold', label: 'Siri' }, { zone: [28.6355, 77.2440, 0.8], c: 'gold', label: 'Firozabad' }] },

{ date: '1434-02-19', t: 'Mubarak Shah is murdered', k: 'crown', at: MUBARAK_TOMB, lm: 'Mubarak Shah’s tomb', wiki: 'Kotla Mubarakpur Complex', span: 8,
  d: 'Khizr Khan’s son Mubarak Shah, sultan from 1421, founds a town, Mubarakabad, on the Yamuna; nothing of it remains. He is killed on 19 February 1434. His octagonal tomb with a verandah, at Kotla Mubarakpur, sets the pattern for royal tombs for a century.',
  src: [ASI, ['Mubarak Shah II — Wikipedia', W('Mubarak_Shah_II')], ['Kotla Mubarakpur Complex — Wikipedia', W('Kotla_Mubarakpur_Complex')]],
  fx: [{ mark: MUBARAK_TOMB, label: 'Tomb of Mubarak Shah' }, { zone: [28.5738, 77.2238, 0.4], c: 'gold', label: 'Kotla Mubarakpur' }, { zone: [28.5520, 77.2215, 0.85], c: 'orange', label: 'Siri' }] },

{ y: 1445, disp: '1444–45', t: 'First tomb of Lodi Gardens', k: 'temple', at: MUHAMMAD_TOMB, lm: 'Muhammad Shah’s tomb', wiki: 'Lodi Gardens', span: 5,
  d: 'Muhammad Shah, the third Sayyid, dies in 1444 by the ASI’s reckoning, on 1 January 1445 by Wikipedia’s. His son Alam Shah builds his octagonal tomb, high-domed and ringed with small pavilions, the oldest monument in today’s Lodi Gardens.',
  src: [ASI, ['Lodi Gardens — Wikipedia', W('Lodi_Gardens')], ['Muhammad Shah IV — Wikipedia', W('Muhammad_Shah_IV')]],
  fx: [{ mark: MUHAMMAD_TOMB, label: 'Tomb of Muhammad Shah Sayyid' }, { zone: [28.5930, 77.2200, 0.5], c: 'green', label: 'The later Lodi Gardens' }, { mark: MUBARAK_TOMB, label: 'Mubarak Shah’s tomb' }] },

{ date: '1451-04-19', t: 'Bahlul Lodi takes the throne', k: 'crown', at: SIRI, wiki: 'Bahlul Lodi', span: 40,
  d: 'Bahlul Lodi, the Afghan governor of Sirhind, failed against Delhi in 1443 and 1447. With Alam Shah gone to Badaun, the minister Hamid Khan lets him in, and on 19 April 1451 he is sultan, founder of the Lodi line. He reigns 38 years.',
  src: [['Bahlul Lodi — Wikipedia', W('Bahlul_Lodi')], ['Alam Shah — Wikipedia', W('Alam_Shah')], ASI],
  fx: [{ arrow: FROM_NW.concat([[28.6200, 77.1900], SIRI]), c: 'gold', label: 'Bahlul Lodi from Sirhind' }, { zone: [28.5520, 77.2215, 0.85], c: 'gold', label: 'Siri' },
       { arrow: [[28.5600, 77.2400], [28.5200, 77.3700], [28.4800, 77.4800]], c: 'white', label: 'Alam Shah retires to Badaun' }] },

{ date: '1489-07-12', t: 'Bahlul’s five-domed tomb', k: 'temple', at: BAHLUL_TOMB, lm: 'Bahlul Lodi’s tomb', wiki: 'Tomb of Bahlul Lodi', span: 5,
  d: 'Bahlul Lodi dies on 12 July 1489 and his son Nizam Khan is crowned Sikandar on the 17th. Sikandar buries him beside the shrine at Chiragh Delhi, where he wished to lie, in a plain square hall with five domes.',
  src: [['Tomb of Bahlul Lodi — Wikipedia', W('Tomb_of_Bahlul_Lodi')], ['Bahlul Lodi — Wikipedia', W('Bahlul_Lodi')], ASI],
  fx: [{ mark: BAHLUL_TOMB, label: 'Tomb of Bahlul Lodi' }, { zone: [28.5381, 77.2281, 0.3], c: 'green', label: 'Chiragh Delhi and its dargah' }, { poly: JAHANPANAH, c: 'orange', label: 'Old walls of Jahanpanah' }] },

{ date: '1494', t: 'The Bara Gumbad mosque', k: 'temple', at: BARA_GUMBAD, lm: 'Bara Gumbad', wiki: 'Bara Gumbad', span: 4,
  d: 'An inscription dates the mosque beside the Bara Gumbad to 1494, under Sikandar Lodi: five arches, three domes, plaster cut with foliage and Quranic bands. The great domed hall itself, perhaps of 1490, may be a tomb or a gateway; no grave survives.',
  src: [ASI, ['Bara Gumbad — Wikipedia', W('Bara_Gumbad')]],
  fx: [{ mark: BARA_GUMBAD, label: 'Bara Gumbad and its mosque' }, { mark: SHISH_GUMBAD, label: 'Shish Gumbad, tiled Lodi tomb' }, { mark: MUHAMMAD_TOMB, label: 'Muhammad Shah’s tomb' }] },

{ y: 1505.3, disp: 'c. 1505', t: 'The mosque built on a lentil', k: 'temple', at: MOTH, lm: 'Moth ki Masjid', wiki: 'Moth ki Mosque', span: 5,
  d: 'Miyan Bhuwa, Sikandar Lodi’s minister, builds a five-arched, three-domed mosque on a raised court. The tale is that he sowed a grain of moth lentil the sultan picked up, resowing the crop until it paid for the building. Ibrahim Lodi later has him killed.',
  src: [ASI, ['Moth ki Mosque — Wikipedia', W('Moth_ki_Mosque')]],
  fx: [{ mark: MOTH, label: 'Moth ki Masjid' }, { zone: [28.5520, 77.2215, 0.85], c: 'orange', label: 'Siri' }, { mark: MUBARAK_TOMB, label: 'Kotla Mubarakpur' }] },

{ y: 1505.6, disp: '1504–06', t: 'The court moves to Agra', k: 'crown', major: 1, at: SIRI, wiki: 'Sikandar Lodi', whole: 1,
  d: 'Sikandar Lodi refounds Agra, down the Yamuna, in 1504–05 and shifts his base there to press the war on Gwalior. He dies at Agra in 1517. Delhi keeps its shrines and its royal tombs but is no longer where the sultan lives.',
  src: [['Sikandar Lodi — Wikipedia', W('Sikandar_Lodi')], ['Agra — Wikipedia', W('Agra')], ASI],
  fx: [{ arrow: [[28.5600, 77.2300], [28.5000, 77.2900], [28.4400, 77.3150], [28.3900, 77.3250]], c: 'gold', label: 'To Agra, the new capital' },
       { zone: [28.5520, 77.2215, 0.85], c: 'orange', label: 'Siri' }, { zone: [28.6355, 77.2440, 0.8], c: 'orange', label: 'Firozabad' }, { zone: [28.5235, 77.1880, 1.4], c: 'orange', label: 'Old Delhi' }] },

{ date: '1506', t: 'Rajon ki Baoli', k: 'water', at: RAJON, lm: 'Rajon ki Baoli', wiki: 'Rajon Ki Baoli', span: 4,
  d: 'Daulat Khan, an officer of Sikandar Lodi, builds a four-level stepwell with a mosque and a domed pavilion south of the Qutb; the pavilion’s inscription is dated 912 AH (1506). Its name comes from the masons, raj, who later lived there.',
  src: [ASI, ['Rajon Ki Baoli — Wikipedia', W('Rajon_Ki_Baoli')]],
  fx: [{ mark: RAJON, label: 'Rajon ki Baoli, 1506' }, { mark: GANDHAK, label: 'Gandhak ki Baoli, 13th century' }, { mark: BALBAN, label: 'Balban’s tomb' }, { mark: QUTB, label: 'Qutb Minar, repaired by Sikandar in 1503' }] },

{ date: '1517-11-21', t: 'Sikandar Lodi’s garden tomb', k: 'temple', at: SIKANDAR_TOMB, lm: 'Sikandar Lodi’s tomb', wiki: 'Tomb of Sikandar Lodi', span: 4,
  d: 'Sikandar dies at Agra on 21 November 1517. His son Ibrahim, the last sultan, buries him at Delhi in 1517–18 in an octagonal tomb set in a square walled garden with a gateway and a wall-mosque: the arrangement the Mughals will make their own.',
  src: [ASI, ['Tomb of Sikandar Lodi — Wikipedia', W('Tomb_of_Sikandar_Lodi')], ['Sikandar Lodi — Wikipedia', W('Sikandar_Lodi')]],
  fx: [{ zone: [28.5963, 77.2216, 0.12], c: 'green', label: 'Sikandar Lodi’s tomb and walled garden' }, { mark: BARA_GUMBAD, label: 'Bara Gumbad' }, { mark: SHISH_GUMBAD, label: 'Shish Gumbad' },
       { arrow: [[28.3900, 77.3250], [28.4600, 77.3050], [28.5400, 77.2600], [28.5900, 77.2300]], c: 'white', label: 'From Agra, where he died' }] }
];
})();
