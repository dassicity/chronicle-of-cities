/* Junctions, c. 890 – 1799. Coordinates are [lat, lon].
   k = icon kind · at = site · lm = landmark label left on the map afterwards · wiki = Wikipedia article (photo + source)
   fx = diagram: arrow / path / zone [lat, lon, radius km] / mark / poly · war = firelight · major = large tick */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const PETE = [12.9690, 77.5770], FORT = [12.9590, 77.5745], DELHI_GATE = [12.9629, 77.5760];
const SIEGE = 'Third Anglo-Mysore War · Siege of Bangalore';
window.EVENTS1 = [
{ y: 890, t: 'A hero stone names “Bengaluru”', k: 'temple', major: 1, at: [12.8770, 77.6270], lm: 'Begur temple', wiki: "Begur inscriptions and hero stones", span: 14,
  d: 'A memorial stone at the Nageshwara temple in Begur records a retainer who fell in “the battle of Bengaluru”. It is the earliest known use of the name — six centuries before the city was founded — in what was then Western Ganga country.',
  src: [['History of Bengaluru — Wikipedia', W('History_of_Bengaluru')], ['Bengaluru chronology — bengaluru.com', 'https://bengaluru.com/?p=7452']],
  fx: [{ zone: [12.8770, 77.6270, 0.9], label: 'Begur — Ganga-period village' }] },

{ y: 1004, disp: 'c. 1004', t: 'The Cholas take Gangavadi', k: 'battle', war: 1, major: 1, at: [12.9625, 77.6385], lm: 'Chokkanathaswamy temple, Domlur', wiki: "Domlur Chokkanathaswamy temple", span: 30,
  d: 'Chola armies under Rajaraja I overrun the Ganga country from the Tamil plains and hold it for a century. They leave the oldest standing temples in the city — at Domlur, Halasuru and Madivala. (Some sources date the conquest to 1024.)',
  src: [['Chola temples in Bangalore — Wikipedia', W('List_of_Chola_temples_in_Bangalore')]],
  fx: [{ arrow: [[12.72, 77.92], [12.84, 77.78], [12.95, 77.66]], c: 'red', label: 'Chola advance from the Tamil country' },
       { zone: [12.9625, 77.6385, 0.7], c: 'gold', label: 'Tombalur (Domlur)' }, { zone: [12.9755, 77.6245, 0.6], c: 'gold', label: 'Halasuru' }] },

{ y: 1117, disp: 'c. 1116–17', t: 'Hoysalas drive the Cholas out', k: 'battle', war: 1, at: [12.9755, 77.6245], wiki: 'Vishnuvardhana', span: 34,
  d: 'The Hoysala king Vishnuvardhana defeats the Chola viceroy at Talakad and takes all of Gangavadi. The villages of the Bengaluru plateau pass to the Hoysalas for the next two centuries.',
  src: [['History of Bengaluru — Wikipedia', W('History_of_Bengaluru')]],
  fx: [{ arrow: [[12.86, 77.30], [12.92, 77.45], [12.96, 77.58]], c: 'red', label: 'Hoysala advance from the south-west' }] },

{ y: 1247, t: 'An inscription mentions the tank of “Vengalur”', k: 'temple', at: [12.9225, 77.6175], lm: 'Someshwara temple, Madivala', wiki: "Old Madiwala Someshwara Temple, Bengaluru", span: 12,
  d: 'A Tamil inscription on the Someshwara temple at Madivala records a grant of land “below the big tank of Vengalur” — evidence of a settled, irrigated village by that name under the late Hoysalas.',
  src: [['Chola temples in Bangalore — Wikipedia', W('List_of_Chola_temples_in_Bangalore')]],
  fx: [{ zone: [12.9225, 77.6175, 0.6], label: 'Madivala temple village' }] },

{ y: 1343, disp: 'c. 1343', t: 'Vijayanagara inherits the plateau', k: 'crown', at: [13.1007, 77.5963], wiki: 'Vijayanagara Empire', span: 34,
  d: 'With the last Hoysala king dead, his territory is absorbed by the new Vijayanagara empire ruling from Hampi, far to the north. Local chiefs govern for it as feudatories.',
  src: [['History of Bengaluru — Wikipedia', W('History_of_Bengaluru')]],
  fx: [{ arrow: [[13.27, 77.48], [13.18, 77.54], [13.10, 77.59]], c: 'gold', label: 'Authority of Vijayanagara, from Hampi' }] },

{ y: 1418, disp: 'c. 1418', t: 'The Yelahanka chiefs', k: 'crown', at: [13.1007, 77.5963], lm: 'Yelahanka — seat of the Nadaprabhus', wiki: 'Yelahanka', span: 22,
  d: 'By tradition the Morasu Vokkaliga chief Jaya Gowda is recognised by Vijayanagara as lord of Yelahanka Nadu around this time. His great-grandson will be Kempe Gowda.',
  src: [['Kempe Gowda I — Wikipedia', W('Kempe_Gowda_I')]],
  fx: [{ zone: [13.1007, 77.5963, 1.2], label: 'Yelahanka Nadu' }] },

{ y: 1501, t: 'Devanahalli fort is founded', k: 'fort', at: [13.2480, 77.7120], lm: 'Devanahalli fort', wiki: 'Devanahalli Fort', span: 34,
  d: 'Malla Byre Gowda of the Avati clan builds a mud fort at Devanadoddi with the consent of Vijayanagara. Two and a half centuries later Tipu Sultan is born beside it.',
  src: [], fx: [{ zone: [13.2480, 77.7120, 0.8], label: 'Devanadoddi' }] },

{ y: 1537, t: 'Kempe Gowda founds Bengaluru', k: 'fort', major: 1, at: PETE, lm: 'Chickpet square', wiki: 'Kempe Gowda I', span: 4,
  d: 'Kempe Gowda I, chief of Yelahanka under Vijayanagara, moves his capital here and builds a mud fort and a walled market town. Legend has four ox-ploughs driven out from one square to mark two streets — Chickpet running east–west and Doddapet north–south — which are still the axes of the old city.',
  src: [['Bengaluru Pete — Wikipedia', W('Bengaluru_Pete')], ['Bangalore Fort — Wikipedia', W('Bangalore_Fort')]],
  fx: [{ path: [[12.9690, 77.5697], [12.9690, 77.5843]], c: 'gold', straight: 1, label: 'Chickpet street — Halasuru gate to Sondekoppa gate' },
       { path: [[12.9765, 77.5775], [12.9632, 77.5765]], c: 'orange', straight: 1, label: 'Doddapet — Yelahanka gate to the fort' },
       { mark: [12.9765, 77.5775], label: 'Yelahanka gate' }, { mark: [12.9690, 77.5843], label: 'Halasuru gate' },
       { mark: [12.9690, 77.5697], label: 'Sondekoppa gate' }, { mark: FORT, label: 'Mud fort' }] },

{ y: 1545, disp: 'c. 1540s', t: 'Tanks and temples for the new town', k: 'water', at: [12.9485, 77.5560], lm: 'Kempambudhi tank', wiki: "Dharmambudhi Lake", span: 6,
  d: 'A town on a ridge with no river needs stored rain. Kempe Gowda dams the valleys around it — Kempambudhi, Dharmambudhi, Sampangi — and endows the Bull Temple and the Gavi Gangadhareshwara cave temple to the south.',
  src: [['Bull Temple — Wikipedia', W('Dodda_Basavana_Gudi')], ['Gavi Gangadhareshwara Temple — Wikipedia', W('Gavi_Gangadhareshwara_Temple')]],
  fx: [{ zone: [12.9485, 77.5560, 0.4], c: 'blue', label: 'Kempambudhi tank' }, { zone: [12.9775, 77.5722, 0.4], c: 'blue', label: 'Dharmambudhi tank' }, { zone: [12.9695, 77.5928, 0.35], c: 'blue', label: 'Sampangi tank' },
       { mark: [12.9420, 77.5680], label: 'Bull Temple' }, { mark: [12.9480, 77.5630], label: 'Gavi Gangadhareshwara' }] },

{ y: 1565, t: 'Vijayanagara falls at Talikota', k: 'crown', at: PETE, wiki: 'Battle of Talikota', span: 30,
  d: 'The Deccan sultanates destroy the Vijayanagara army far to the north and sack Hampi. The empire lingers, but its chiefs — the Kempe Gowdas among them — are now effectively on their own, and exposed.',
  src: [], fx: [{ arrow: [[13.10, 77.56], [13.20, 77.52], [13.27, 77.50]], c: 'white', label: 'Imperial protection recedes north' }] },

{ y: 1597, disp: 'c. 1590s', t: 'Kempe Gowda II raises four watchtowers', k: 'fort', at: [12.9478, 77.5870], lm: 'Lalbagh tower', wiki: "Kempe Gowda I", span: 12,
  d: 'Kempe Gowda’s successor builds small towers on four rocks around the town — at Lalbagh, Kempambudhi, Halasuru and what is now Mekhri Circle. Folk memory says they marked how far the city would grow. It passed them in the 20th century.',
  src: [['Kempe Gowda I — Wikipedia', W('Kempe_Gowda_I')]],
  fx: [{ poly: [[12.9478, 77.5870], [12.9485, 77.5560], [13.0125, 77.5840], [12.9795, 77.6270]], c: 'gold', label: 'The four towers' },
       { mark: [12.9478, 77.5870], label: 'Lalbagh rock' }, { mark: [12.9485, 77.5560], label: 'Kempambudhi' }, { mark: [13.0125, 77.5840], label: 'Mekhri Circle' }, { mark: [12.9795, 77.6270], label: 'Halasuru' }] },

{ y: 1638, t: 'Bijapur takes the town', k: 'battle', war: 1, major: 1, at: PETE, wiki: 'Shahaji', span: 40,
  d: 'A Bijapur army under Ranadulla Khan, with the Maratha commander Shahaji Bhonsle as his second, forces Kempe Gowda III to give up Bengaluru. The Gowdas withdraw to Magadi and Savandurga; a century of Kempe Gowda rule ends.',
  src: [['History of Bengaluru — Wikipedia', W('History_of_Bengaluru')], ['Bengaluru chronology — bengaluru.com', 'https://bengaluru.com/?p=7452']],
  fx: [{ arrow: [[13.27, 77.47], [13.14, 77.52], [12.985, 77.573]], c: 'red', label: 'Adil Shahi army from Bijapur' },
       { arrow: [[12.968, 77.570], [12.965, 77.46], [12.958, 77.35]], c: 'white', label: 'Kempe Gowda III retires to Magadi' }] },

{ y: 1640, disp: 'c. 1639–40', t: 'Shahaji’s jagir', k: 'crown', at: FORT, wiki: 'Shahaji', span: 5,
  d: 'Bijapur grants Bengaluru to Shahaji as a personal fief. He holds court here for years; his sons — the young Shivaji briefly, and Ekoji — live in the town, and Marathi-speaking soldiers and traders settle in the pete.',
  src: [], fx: [{ zone: [12.9640, 77.5760, 1.2], c: 'green', label: 'Maratha jagir under Bijapur' }] },

{ y: 1669, t: 'Ekoji endows the Mallapura temple', k: 'temple', at: [13.0050, 77.5710], lm: 'Kadu Malleshwara temple', wiki: 'Kadu Malleshwara Temple', span: 9,
  d: 'A rock inscription records Shahaji’s son Ekoji granting the village of Medaraninganahalli to the Mallikarjuna temple at Mallapura. Two centuries later the suburb laid out here takes the temple’s name: Malleswaram.',
  src: [['Malleswaram — Wikipedia', W('Malleswaram')]], fx: [{ zone: [13.0050, 77.5710, 0.5], label: 'Mallapura' }] },

{ date: '1687-07', t: 'The Mughals seize Bengaluru', k: 'battle', war: 1, at: FORT, wiki: 'Aurangzeb', span: 40,
  d: 'With Bijapur itself fallen to Aurangzeb, his general Khasim Khan marches in and takes the town from Ekoji’s garrison — just as Ekoji was negotiating to sell it.',
  src: [['How Bengaluru was bought for Rs 3 lakh — Deccan Herald', 'https://www.deccanherald.com/india/karnataka/how-bengaluru-was-bought-for-rs-3-lakh-333-years-ago-859720.html']],
  fx: [{ arrow: [[13.27, 77.55], [13.12, 77.57], [12.980, 77.576]], c: 'red', label: 'Mughal army under Khasim Khan' }] },

{ y: 1689, disp: 'c. 1687–90', t: 'Sold to Mysore for three lakh rupees', k: 'crown', major: 1, at: FORT, wiki: 'Chikka Devaraja', span: 40,
  d: 'The Mughals have no use for a distant fort and need money. Chikkadevaraja Wodeyar of Mysore pays three lakh rupees and takes possession — sources give dates from 1687 to 1690. Bengaluru becomes a Mysore town.',
  src: [['How Bengaluru was bought for Rs 3 lakh — Deccan Herald', 'https://www.deccanherald.com/india/karnataka/how-bengaluru-was-bought-for-rs-3-lakh-333-years-ago-859720.html']],
  fx: [{ arrow: [[12.76, 77.36], [12.86, 77.47], [12.955, 77.570]], c: 'gold', label: 'Mysore takes possession, from Srirangapatna' }] },

{ y: 1690, disp: 'c. 1690', t: 'Kote Venkataramana temple', k: 'temple', at: [12.9596, 77.5742], lm: 'Kote Venkataramana temple', wiki: 'Kote Venkataramana Temple, Bangalore', span: 3,
  d: 'Chikkadevaraja Wodeyar marks the purchase by building a Vishnu temple inside the fort (“kote”). It still stands beside Tipu’s palace.',
  src: [], fx: [{ mark: [12.9596, 77.5742], label: 'Venkataramana temple, in the fort' }] },

{ y: 1751, disp: 'c. 1751', t: 'Tipu is born at Devanahalli', k: 'crown', at: [13.2465, 77.7105], lm: 'Tipu’s birthplace', wiki: 'Tipu Sultan', span: 30,
  d: 'Hyder Ali, then a cavalry officer of Mysore, has a son at Devanahalli fort. A small pillared enclosure outside the fort marks the place.',
  src: [], fx: [{ zone: [13.2465, 77.7105, 0.7], label: 'Devanahalli' }] },

{ y: 1759, disp: '1758–59', t: 'Hyder Ali is given Bengaluru', k: 'crown', major: 1, at: FORT, wiki: 'Hyder Ali', span: 6,
  d: 'For driving off a Maratha invasion, the Mysore court grants its commander Hyder Ali the fort and district of Bengaluru as his personal jagir. Within two years he controls the whole kingdom.',
  src: [['“Bangalore” — Encyclopædia Britannica, 1911', 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Bangalore']],
  fx: [{ zone: [12.9640, 77.5760, 1.3], c: 'orange', label: 'Hyder Ali’s jagir' }] },

{ y: 1760, t: 'Lalbagh is planted', k: 'park', at: [12.9507, 77.5848], lm: 'Lalbagh', wiki: 'Lal Bagh', span: 5,
  d: 'Hyder Ali lays out a walled pleasure garden south-east of the fort, modelled on the Mughal gardens at Sira. Tipu adds trees from Kabul, Persia and Mauritius; it is the seed of the “garden city”.',
  src: [], fx: [{ zone: [12.9507, 77.5848, 0.45], c: 'green', label: 'Lalbagh — about 40 acres at first' }] },

{ y: 1761, t: 'The fort is rebuilt in stone', k: 'fort', at: DELHI_GATE, lm: 'Delhi Gate', wiki: 'Bangalore Fort', span: 3,
  d: 'Hyder Ali replaces Kempe Gowda’s mud ramparts with an oval stone fort — a mile round, with a deep ditch and the Delhi Gate on the north facing the pete. It becomes his arsenal.',
  src: [], fx: [{ mark: DELHI_GATE, label: 'Delhi Gate' }, { mark: [12.9555, 77.5740], label: 'Mysore Gate' }] },

{ y: 1781, t: 'Tipu’s summer palace is begun', k: 'civic', at: [12.9593, 77.5737], lm: 'Tipu’s summer palace', wiki: "Tipu Sultan's Summer Palace", span: 3,
  d: 'Hyder Ali starts a two-storey teak palace inside the fort; Tipu finishes it in 1791 and calls it the “abode of happiness”. Weeks later the British are using it as their headquarters.',
  src: [], fx: [{ mark: [12.9593, 77.5737], label: 'Palace, inside the fort' }] },

{ date: '1791-03-05', t: 'Cornwallis camps before the town', k: 'battle', war: 1, g: SIEGE, at: [12.9900, 77.6050], wiki: 'Charles Cornwallis, 1st Marquess Cornwallis', span: 26,
  d: 'Lord Cornwallis, Governor-General, has marched an East India Company army up from Madras through Kolar and Hoskote. He encamps on the open ground north-east of the pete while Tipu’s field army shadows him.',
  src: [['Cornwallis’s dispatch — London Gazette, 1791', 'https://thegazette.co.uk/London/issue/13340/page/503/data.pdf'], ['Siege of Bangalore — Wikipedia', W('Siege_of_Bangalore')]],
  fx: [{ arrow: [[13.085, 77.86], [13.045, 77.75], [13.005, 77.66], [12.991, 77.612]], c: 'red', label: 'Company army from Madras, via Hoskote' },
       { zone: [12.9900, 77.6050, 1.0], c: 'red', label: 'British camp' }, { zone: [12.9470, 77.5450, 1.3], c: 'orange', label: 'Tipu’s field army (position approximate)' }] },

{ date: '1791-03-07', t: 'The pete is stormed', k: 'battle', war: 1, g: SIEGE, at: [12.9690, 77.5843], wiki: 'Siege of Bangalore', span: 4,
  d: 'At dawn the British blow in a gate of the walled town — traditionally identified as the Halasuru gate — and fight street by street. Lt-Col Moorhouse is killed at the gate. Tipu’s counter-attack fails; the pete’s grain stores feed the besiegers.',
  src: [['Cornwallis’s dispatch — London Gazette, 1791', 'https://thegazette.co.uk/London/issue/13340/page/503/data.pdf']],
  fx: [{ arrow: [[12.9880, 77.6030], [12.9790, 77.5930], [12.9700, 77.5850]], c: 'red', label: 'Assault on the pete gate' },
       { zone: [12.9690, 77.5770, 0.8], c: 'red', label: 'Pete taken, 7 March' },
       { arrow: [[12.9560, 77.5620], [12.9630, 77.5690], [12.9680, 77.5740]], c: 'orange', label: 'Tipu’s counter-attack, repulsed' }] },

{ date: '1791-03-21', t: 'The fort falls by night', k: 'battle', war: 1, major: 1, g: SIEGE, at: DELHI_GATE, wiki: 'Bangalore Fort', span: 3,
  d: 'After two weeks of battering from inside the pete, a breach opens near the Delhi Gate. The storming party goes in by moonlight; the commandant Bahadur Khan dies defending it, with a thousand or more of the garrison. A plaque on the wall marks the breach.',
  src: [['Siege of Bangalore — Wikipedia', W('Siege_of_Bangalore')], ['Cornwallis’s dispatch — London Gazette, 1791', 'https://thegazette.co.uk/London/issue/13340/page/503/data.pdf']],
  fx: [{ arrow: [[12.9670, 77.5790], [12.9648, 77.5772], [12.9630, 77.5762]], c: 'red', label: 'Storming party through the breach' },
       { zone: [12.9590, 77.5745, 0.5], c: 'red', label: 'Fort taken, night of 21 March' },
       { mark: [12.9660, 77.5785], label: 'Breaching batteries in the pete' }] },

{ date: '1792-03-18', t: 'Returned to Tipu', k: 'crown', g: SIEGE, at: FORT, wiki: 'Treaty of Seringapatam', span: 30,
  d: 'By the Treaty of Seringapatam Tipu gives up half his kingdom and two sons as hostages — but gets Bengaluru back. He dismantles part of the fort so it can never again be held against him.',
  src: [], fx: [{ arrow: [[12.958, 77.572], [12.87, 77.47], [12.77, 77.37]], c: 'white', label: 'British withdraw; Mysore resumes control' }] },

{ date: '1799-05-04', t: 'Tipu falls; the Wodeyars return', k: 'crown', war: 1, major: 1, at: FORT, wiki: 'Siege of Seringapatam (1799)', span: 40,
  d: 'Tipu Sultan is killed when the British storm Srirangapatna. The five-year-old Krishnaraja Wodeyar III is put on the throne of a reduced Mysore, with Dewan Purnaiah governing — and a British Resident watching. Purnaiah repairs the fort at Bengaluru.',
  src: [], fx: [{ arrow: [[12.76, 77.36], [12.86, 77.47], [12.955, 77.570]], c: 'gold', label: 'News and new rulers, from Srirangapatna' }] }
];
})();
