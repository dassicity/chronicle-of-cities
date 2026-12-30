/* Mumbai junctions, c. 2nd century – 1799. Coordinates are [lat, lon].
   k = icon kind · at = site · lm = landmark label left on the map afterwards · wiki = Wikipedia article (photo + source)
   fx = diagram: arrow / path / zone [lat, lon, radius km] / mark / poly / road · war = firelight · major = large tick
   Fleet and army routes, the town wall and ditch, and the limits of the old islands are drawn from written descriptions: approximate. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const T = p => 'https://theory.tifr.res.in/bombay/' + p;
const RISE = ['The Rise of Bombay (1902) — S. M. Edwardes, Internet Archive', 'https://archive.org/details/risebombayaretr00edwagoog'];
const KANHERI = [19.2083, 72.9064], JOGESHWARI = [19.1389, 72.8572], MANDAPESHWAR = [19.2450, 72.8538], ELEPHANTA = [18.9630, 72.9315];
const WALKESHWAR = [18.9456, 72.7932], BABULNATH = [18.9588, 72.8086], HAJI_ALI = [18.9828, 72.8090], MAHALAXMI = [18.9774, 72.8065];
const THANE = [19.1931, 72.9752], THANE_FORT = [19.1998, 72.9835];
const MAHIM_FORT = [19.0420, 72.8381], MAHIM_DARGAH = [19.0403, 72.8389], ST_MICHAEL = [19.0428, 72.8408];
const BANDRA_FORT = [19.0420, 72.8185], MOUNT_MARY = [19.0466, 72.8226], ST_ANDREW = [19.0551, 72.8246], MADH = [19.1323, 72.7948];
const CASTLE = [18.9316, 72.8374], GREEN = [18.9320, 72.8350], ST_THOMAS = [18.9319, 72.8337], DOCK = [18.9288, 72.8368];
const SION = [19.0466, 72.8676], WORLI = [19.0238, 72.8168], SEWRI = [19.0005, 72.8602], MAZAGAON = [18.9665, 72.8425], DONGRI = [18.9409, 72.8376];
const MUMBADEVI = [18.9520, 72.8307], BORI_BUNDER = [18.9399, 72.8355], TOWER = [18.9590, 72.8067];
const GHODBUNDER = [19.2967, 72.8883], BELAPUR = [19.0052, 73.0283], KARANJA = [18.8670, 72.9362];
// the town wall of 1716 (as WALLS in eras.js) and the ditch of 1739 outside it
const WALL = [[18.9268, 72.8338], [18.9285, 72.8318], [18.9325, 72.8312], [18.9365, 72.8325], [18.9398, 72.8350], [18.9400, 72.8385]];
const DITCH = [[18.9262, 72.8332], [18.9281, 72.8310], [18.9325, 72.8303], [18.9368, 72.8316], [18.9405, 72.8343], [18.9408, 72.8385]];
// sea approaches: round Colaba into the harbour from the south and from the north, and up Thane creek
const FROM_SOUTH = [[18.7200, 72.8000], [18.8600, 72.8350], [18.8950, 72.8550]];
const FROM_NORTH = [[19.4500, 72.7000], [19.2000, 72.7550], [19.0000, 72.7750], [18.9000, 72.7750], [18.8620, 72.8000], [18.8950, 72.8550]];
const TO_CASTLE = [[18.9250, 72.8500], [18.9316, 72.8420]];
const CREEK = [[18.9400, 72.9000], [19.0000, 72.9350], [19.0600, 72.9550], [19.1200, 72.9750], [19.1700, 72.9850], [19.1960, 72.9880]];
const RAIDS = 'Portuguese raids, 1509–34', SIDI = 'Sidi siege of Bombay, 1689–90';
const MARATHA = 'Maratha conquest of Salsette, 1737–39', SALSETTE = 'British capture of Salsette, 1774–75';

window.EVENTS1 = [
{ y: 150, disp: 'c. 2nd century', t: 'Monks cut the Kanheri caves', k: 'temple', major: 1, at: KANHERI, lm: 'Kanheri Caves', wiki: 'Kanheri Caves', span: 40,
  d: 'Buddhist monks cut cells and halls into a basalt hill in the forest of Salsette. Work runs from the 1st to the 10th century and leaves 109 caves; an inscription in the great prayer hall is dated to about 170 CE.',
  src: [['Kanheri Caves — Wikipedia', W('Kanheri_Caves')], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')], RISE],
  fx: [{ zone: [19.2083, 72.9064, 1.2], c: 'gold', label: 'Kanheri: 109 rock-cut caves' },
       { arrow: [[19.4200, 72.8200], [19.3100, 72.8600], [19.2500, 72.8900], KANHERI], c: 'white', label: 'From Sopara, the old port north of the map' },
       { mark: [19.1306, 72.8738], label: 'Mahakali (Kondivite) caves' }] },

{ y: 535, disp: 'c. 520–550', t: 'The Jogeshwari cave temple', k: 'temple', at: JOGESHWARI, lm: 'Jogeshwari Caves', wiki: 'Jogeshwari Caves', span: 14,
  d: 'A long Shaiva cave temple is cut into the rock at Jogeshwari, usually dated 520–550, under the Mauryas of the Konkan. The historian Walter Spink calls it the earliest major Hindu cave temple in India. Wikipedia’s article credits the Chalukyas instead.',
  src: [['Jogeshwari Caves — Wikipedia', W('Jogeshwari_Caves')], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')]],
  fx: [{ zone: [19.1389, 72.8572, 0.5], c: 'gold', label: 'Jogeshwari cave temple' }, { mark: [19.1306, 72.8738], label: 'Mahakali caves, Buddhist, older' }] },

{ y: 550, disp: 'c. 550', t: 'Elephanta’s great Shiva cave', k: 'temple', major: 1, at: ELEPHANTA, lm: 'Elephanta Caves', wiki: 'Elephanta Caves', span: 22,
  d: 'On Gharapuri island in the harbour, sculptors carve a pillared hall with a three-headed Shiva about six metres high. Most scholars date it to the mid-6th century and many credit the Kalachuri king Krishnaraja. The Portuguese later name the island Elephanta.',
  src: [['Elephanta Caves — Wikipedia', W('Elephanta_Caves')], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')]],
  fx: [{ zone: [18.9630, 72.9315, 0.7], c: 'gold', label: 'Gharapuri (Elephanta): five Hindu and two Buddhist caves' },
       { arrow: [[18.9300, 72.8480], [18.9450, 72.8900], [18.9610, 72.9260]], c: 'white', label: 'By boat across the harbour' }] },

{ y: 600, disp: 'c. 6th century', t: 'Mandapeshwar, cave and church', k: 'temple', at: MANDAPESHWAR, lm: 'Mandapeshwar Caves', wiki: 'Mandapeshwar Caves', span: 14,
  d: 'A small Shaiva cave shrine is cut at Mandapeshwar, near today’s Dahisar, at about the time of Jogeshwari; some date it to the 8th century. In 1544 the Portuguese build a church over it and use the cave for worship.',
  src: [['Mandapeshwar Caves — Wikipedia', W('Mandapeshwar_Caves')]],
  fx: [{ zone: [19.2450, 72.8538, 0.4], c: 'gold', label: 'Mandapeshwar cave shrine' }, { mark: MANDAPESHWAR, label: 'Ruins of the church of 1544, above the cave' }] },

{ y: 810, disp: 'c. 810', t: 'The Silharas rule from Thane', k: 'crown', at: THANE, wiki: 'Shilahara dynasty', span: 45,
  d: 'The Silhara family, first as governors for the Rashtrakutas, holds the north Konkan from about 810 to 1260 with its capital at Thane, then called Sristhanaka. The islands of Bombay and Salsette are part of the kingdom.',
  src: [['Shilahara dynasty — Wikipedia', W('Shilahara')], ['Thane — Wikipedia', W('Thane')], RISE],
  fx: [{ zone: [19.1931, 72.9752, 1.5], c: 'gold', label: 'Sristhanaka (Thane), the capital' },
       { arrow: [THANE, [19.1200, 72.9300], [19.0500, 72.8700], [18.9900, 72.8350]], c: 'white', label: 'Rule over Salsette and the islands' }] },

{ date: '1127', t: 'Walkeshwar temple and Banganga', k: 'temple', at: WALKESHWAR, lm: 'Banganga', wiki: 'Walkeshwar Temple', span: 6,
  d: 'Lakshman Prabhu, a minister of the Silhara court at Thane, builds a Shiva temple and the Banganga tank beside it at the tip of Malabar Hill. The Portuguese destroy the temple in the 16th century; both are rebuilt in 1715.',
  src: [['Walkeshwar Temple — Wikipedia', W('Walkeshwar_Temple')], ['Banganga Tank — Wikipedia', W('Banganga_Tank')]],
  fx: [{ zone: [18.9456, 72.7934, 0.3], c: 'gold', label: 'Walkeshwar temple and Banganga tank' }] },

{ y: 1294, disp: 'c. 1294', t: 'Bhimdev’s capital at Mahim', k: 'crown', at: MAHIM_FORT, wiki: 'Mahim', span: 16,
  d: 'A king remembered as Bhimdev, from the Yadavas of Devagiri or from Gujarat, makes Mahim island his capital, Mahikavati. Tradition credits him with a palace at Prabhadevi, the first Babulnath temple, coconut palms, and settlers including the Pathare Prabhus. He dies in 1303.',
  src: [['Raja Bhimdev — TIFR Bombay pages', T('persons/raja-bhimdev.html')], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')], RISE],
  fx: [{ zone: [19.0380, 72.8420, 1.1], c: 'gold', label: 'Mahikavati (Mahim)' }, { mark: BABULNATH, label: 'Babulnath: first temple' },
       { mark: [19.1144, 72.8776], label: 'Marol: his son’s capital, Pratappur' }] },

{ date: '1321-04-08', t: 'Friars killed at Thane', k: 'people', at: THANE, wiki: 'Thomas of Tolentino', span: 30,
  d: 'Three Franciscan friars and their lay interpreter are put to death at Thane between 8 and 11 April 1321. The Dominican Jordan Catala, who had travelled with them, moves the bodies to the church at Sopara and reports the deaths in a letter that October.',
  src: [['Thomas of Tolentino — Wikipedia', W('Thomas_of_Tolentino')], ['Jordan Catala — Wikipedia', W('Jordan_Catala')]],
  fx: [{ zone: [19.1931, 72.9752, 0.8], c: 'red', label: 'Thane, April 1321' },
       { arrow: [THANE, [19.2500, 72.9300], [19.2900, 72.8900], [19.3150, 72.8500]], c: 'white', label: 'Bodies taken to Sopara, north of the map' }] },

{ y: 1348, disp: '1348', t: 'The islands fall to Gujarat', k: 'battle', war: 1, at: [18.9770, 72.8355], wiki: 'Gujarat Sultanate', span: 30,
  d: 'An army from Gujarat under Malik Niku takes Pratappur, Thane and Mahim and beats the last Hindu ruler, Nagardev, in a battle at Byculla. Hindu rule over the islands ends. Most histories give 1348; the old Marathi chronicle’s date works out to 1347.',
  src: [RISE, ['History of Mumbai — Wikipedia', W('History_of_Mumbai')], ['14th-century Bombay — TIFR Bombay pages', T('history/c14.html')]],
  fx: [{ arrow: [[19.4300, 72.9600], [19.3000, 72.9300], [19.1931, 72.9752], [19.1144, 72.8776], [19.0400, 72.8420], [18.9770, 72.8355]], c: 'red', label: 'Malik Niku’s army from Gujarat' },
       { zone: [18.9770, 72.8355, 0.6], c: 'red', label: 'Battle at Byculla' }, { mark: [19.1144, 72.8776], label: 'Pratappur (Marol)' }, { mark: MAHIM_FORT, label: 'Mahim' }] },

{ date: '1429', t: 'The fight for Mahim', k: 'battle', war: 1, at: MAHIM_FORT, wiki: 'Mahim Fort', span: 30,
  d: 'When Gujarat’s governor of Mahim dies, a Bahmani general from the Deccan seizes Mahim and Salsette. Prince Zafar Khan of Gujarat comes with an army and 17 ships and wins them back by 1431. Mahim is by now Gujarat’s seat in the north Konkan.',
  src: [['History of Mumbai — Wikipedia', W('History_of_Mumbai')], RISE],
  fx: [{ arrow: [[19.2000, 73.2200], [19.1500, 73.0500], [19.0900, 72.9000], [19.0450, 72.8450]], c: 'orange', label: 'Bahmani army from the Deccan, 1429' },
       { arrow: [[19.4500, 72.7000], [19.2500, 72.7600], [19.1000, 72.7900], [19.0400, 72.8250]], c: 'green', label: 'Gujarat fleet: 17 ships' },
       { zone: [19.0400, 72.8400, 1.0], c: 'red', label: 'Mahim, retaken by 1431' }] },

{ y: 1431, disp: '1431', t: 'Haji Ali’s tomb in the sea', k: 'temple', at: HAJI_ALI, lm: 'Haji Ali Dargah', wiki: 'Haji Ali Dargah', span: 7,
  d: 'A dargah is built in 1431 for Sayyed Pir Haji Ali Shah Bukhari, a merchant from Bukhara turned Sufi, on an islet 500 metres off the shore at Mahalaxmi, reached only at low tide. The scholar-saint Makhdum Ali of Mahim dies the same year.',
  src: [['Haji Ali Dargah — Wikipedia', W('Haji_Ali_Dargah')], RISE],
  fx: [{ zone: [18.9828, 72.8090, 0.25], c: 'green', label: 'Haji Ali Dargah, on its islet' }, { path: [[18.9790, 72.8128], HAJI_ALI], c: 'white', dash: 1, label: 'Path covered at high tide' },
       { mark: MAHIM_DARGAH, label: 'Shrine of Makhdum Ali Mahimi' }] },

{ date: '1509-01-21', t: 'The Portuguese land at Mahim', k: 'battle', g: RAIDS, war: 1, at: MAHIM_FORT, wiki: 'Francisco de Almeida', span: 30,
  d: 'Francisco de Almeida’s fleet, sailing north to fight at Diu, takes a Gujarat vessel in Mahim creek and lands for wood and food. The people have fled; the sailors carry off cattle. It is the first Portuguese visit to the islands.',
  src: [['History of Bombay under Portuguese rule — Wikipedia', W('History_of_Bombay_under_Portuguese_rule_(1534%E2%80%931661)')], RISE],
  fx: [{ arrow: [[18.7200, 72.7600], [18.9000, 72.7700], [19.0000, 72.7900], [19.0380, 72.8280]], c: 'red', label: 'Almeida’s fleet from Cannanore' },
       { zone: [19.0420, 72.8381, 0.6], c: 'gold', label: 'Mahim' },
       { arrow: [[19.0380, 72.8280], [19.1500, 72.7700], [19.3100, 72.7450]], c: 'white', label: 'On to Diu' }] },

{ date: '1529', t: 'Sea fight off Bombay', k: 'battle', g: RAIDS, war: 1, at: [18.9200, 72.8600], wiki: 'Lopo Vaz de Sampaio', span: 30,
  d: 'In 1528–29 the governor Lopo Vaz de Sampaio meets a Gujarat fleet of 68 small warships near Bombay and destroys half of it; Heitor da Silveira brings in 22 prizes. Mahim fort is seized. Silveira’s men name Bombay “the island of the good life”.',
  src: [RISE, ['History of Bombay under Portuguese rule — Wikipedia', W('History_of_Bombay_under_Portuguese_rule_(1534%E2%80%931661)')]],
  fx: [{ arrow: FROM_SOUTH.concat([[18.9200, 72.8600]]), c: 'red', label: 'Sampaio’s fleet from Goa' },
       { zone: [18.9200, 72.8600, 1.5], c: 'red', label: 'Gujarat fleet beaten (about here)' }, { mark: MAHIM_FORT, label: 'Mahim fort seized' }] },

{ date: '1531', t: 'Four hundred sail in the harbour', k: 'battle', g: RAIDS, war: 1, at: [18.9300, 72.8330], wiki: 'Nuno da Cunha', span: 45,
  d: 'Governor Nuno da Cunha gathers some 400 vessels in Bombay harbour and reviews his troops on the future Esplanade before attacking Diu, where he fails. In March and April his captains burn Thane and Mahim; in 1532–33 he takes Bassein and makes Bombay tributary.',
  src: [RISE, ['History of Bombay under Portuguese rule — Wikipedia', W('History_of_Bombay_under_Portuguese_rule_(1534%E2%80%931661)')]],
  fx: [{ zone: [18.9250, 72.8520, 1.4], c: 'red', label: 'The fleet at anchor' }, { mark: [18.9300, 72.8330], label: 'Review of the troops' },
       { arrow: [[18.9500, 72.8650]].concat(CREEK.slice(1)), c: 'red', label: 'Thane burnt, 1531' }, { zone: [19.0420, 72.8381, 0.6], c: 'red', label: 'Mahim burnt' }] },

{ date: '1534-12-23', t: 'The Treaty of Bassein', k: 'crown', major: 1, at: CASTLE, wiki: 'Treaty of Bassein (1534)', whole: 1,
  d: 'Pressed by the Mughal emperor Humayun, Sultan Bahadur Shah of Gujarat cedes Bassein and its dependencies, the Bombay islands and Salsette among them, to Portugal. The treaty is signed aboard the galleon São Mateus; the places are handed over on 25 October 1535.',
  src: [['Treaty of Bassein (1534) — Wikipedia', W('Treaty_of_Bassein_(1534)')], ['History of Bombay under Portuguese rule — Wikipedia', W('History_of_Bombay_under_Portuguese_rule_(1534%E2%80%931661)')], RISE],
  fx: [{ zone: [18.9900, 72.8300, 5.5], c: 'blue', label: 'The Bombay islands' }, { zone: [19.1500, 72.8900, 11], c: 'blue', label: 'Salsette' },
       { arrow: [[19.0800, 72.8400], [19.2000, 72.8300], [19.3150, 72.8200]], c: 'white', label: 'Governed from Bassein, just north of the map' }] },

{ y: 1535, disp: 'c. 1534–40', t: 'St Michael’s, Mahim', k: 'temple', at: ST_MICHAEL, lm: 'St Michael’s, Mahim', wiki: "St. Michael's Church, Mumbai", span: 6,
  d: 'The Franciscan António do Porto founds a church and convent at Mahim about the time of the cession; it is called the oldest Franciscan church in Bombay. Sources give 1534 or 1540. The present building dates from 1973.',
  src: [["St. Michael's Church, Mumbai — Wikipedia", W("St._Michael%27s_Church,_Mumbai")], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')]],
  fx: [{ mark: ST_MICHAEL, label: 'St Michael’s (São Miguel)' }, { mark: MAHIM_FORT, label: 'Mahim fort and custom house' }] },

{ y: 1554, disp: 'c. 1554', t: 'Garcia de Orta’s manor', k: 'people', at: CASTLE, wiki: 'Garcia de Orta', span: 5,
  d: 'The physician and botanist Garcia de Orta is granted Bombay island by the viceroy for a yearly quit-rent, probably in 1554–55; Edwardes says 1538. He keeps a manor house and garden by the harbour. His book on Indian drugs is printed at Goa in 1563.',
  src: [['Garcia de Orta — Wikipedia', W('Garcia_de_Orta')], ['Bombay Castle — Wikipedia', W('Bombay_Castle')], RISE],
  fx: [{ zone: [18.9316, 72.8368, 0.3], c: 'green', label: 'The manor house and its garden' }, { zone: [18.9400, 72.8320, 1.6], c: 'gold', label: 'Bombaim island: seven villages, coconuts and rice' }] },

{ y: 1570, disp: 'c. 1570', t: 'An oratory on Bandra’s mount', k: 'temple', at: MOUNT_MARY, lm: 'Mount Mary', wiki: 'Basilica of Our Lady of the Mount, Bandra', span: 6,
  d: 'Jesuits put a wooden statue of Our Lady, brought from Portugal, in a mud oratory on the hill above Land’s End. It becomes a chapel in 1640. Muscat pirates cut off the statue’s forearm in 1700; the chapel is rebuilt in 1761.',
  src: [['History — Basilica of Our Lady of the Mount, Bandra', 'https://mountmarybasilicabandra.in/history.html'], ['Basilica of Our Lady of the Mount — Wikipedia', W('Basilica_of_Our_Lady_of_the_Mount,_Bandra')]],
  fx: [{ zone: [19.0466, 72.8226, 0.25], c: 'gold', label: 'Mount Mary oratory' }, { mark: [19.0420, 72.8185], label: 'Land’s End' }] },

{ date: '1575', t: 'St Andrew’s, Bandra', k: 'temple', at: ST_ANDREW, lm: 'St Andrew’s, Bandra', wiki: "St. Andrew's Church, Mumbai", span: 6,
  d: 'Bandra was given to the Jesuits in 1568; they build St Andrew’s by the shore in 1575. By 1603 nearly all Bandra is Catholic. A cyclone takes the roof off in 1618. Of the Portuguese churches of that century here, it alone still stands.',
  src: [["St. Andrew's Church, Mumbai — Wikipedia", W("St._Andrew%27s_Church,_Mumbai")], ['16th-century Bombay — TIFR Bombay pages', T('history/c16.html')]],
  fx: [{ mark: ST_ANDREW, label: 'St Andrew’s church' }, { zone: [19.0540, 72.8300, 1.0], c: 'purple', label: 'Bandra, a Jesuit estate' }] },

{ date: '1626-10-14', t: 'English and Dutch burn the manor', k: 'battle', war: 1, at: CASTLE, wiki: 'Bombay Castle', span: 12,
  d: 'An English and Dutch squadron enters the harbour on 13 October 1626. Next day 300 men land, burn the palm-leaf houses and take the Portuguese Great House; they leave it burning on the 15th. In 1652 the Company’s council at Surat urges buying Bombay.',
  src: [RISE, ['History of Bombay under Portuguese rule — Wikipedia', W('History_of_Bombay_under_Portuguese_rule_(1534%E2%80%931661)')]],
  fx: [{ arrow: FROM_NORTH.concat(TO_CASTLE), c: 'red', label: 'English and Dutch ships' }, { zone: [18.9316, 72.8368, 0.35], c: 'red', label: 'The Great House, burnt' }] },

{ date: '1640', t: 'The fort at Bandra', k: 'fort', at: BANDRA_FORT, lm: 'Bandra Fort', wiki: 'Castella de Aguada', span: 24,
  d: 'The Portuguese build Castella de Aguada, the fort of the watering place, at Land’s End to watch Mahim Bay and the channel to Mahim. It carries seven cannon. Another fort guards the mouth of Versova creek at Madh.',
  src: [['Castella de Aguada — Wikipedia', W('Castella_de_Aguada')], ['Madh Fort — Wikipedia', W('Madh_Fort')]],
  fx: [{ mark: BANDRA_FORT, label: 'Castella de Aguada' }, { mark: MADH, label: 'Madh (Versova) fort' }, { mark: MAHIM_FORT, label: 'Mahim fort' },
       { zone: [19.0330, 72.8260, 1.1], c: 'blue', label: 'Mahim Bay' }] },

{ date: '1661-06-23', t: 'Bombay in a queen’s dowry', k: 'crown', major: 1, at: CASTLE, wiki: 'Catherine of Braganza', span: 30,
  d: 'The marriage treaty of Charles II and Catherine of Braganza, signed at Whitehall, gives England the port and island of Bombay with Tangier and two million crowns. Abraham Shipman’s fleet arrives in September 1662; the Portuguese refuse to hand it over.',
  src: [['Catherine of Braganza — Wikipedia', W('Catherine_of_Braganza')], ['History of Bombay under British rule — Wikipedia', W('History_of_Bombay_under_British_rule_(1661%E2%80%931947)')], RISE],
  fx: [{ zone: [18.9400, 72.8320, 1.8], c: 'gold', label: 'Bombay island, promised to England' },
       { arrow: FROM_SOUTH.concat(TO_CASTLE), c: 'blue', label: 'Shipman’s fleet, 1662' },
       { arrow: [[18.9200, 72.8500], [18.8900, 72.8450], [18.8550, 72.8250]], c: 'white', label: 'Turned away, to Anjediva island far to the south' }] },

{ date: '1665-02-18', t: 'Cooke takes possession', k: 'crown', at: CASTLE, lm: 'Bombay Castle', wiki: 'Humphrey Cooke', span: 20,
  d: 'Shipman dies at Anjediva; barely a hundred of his soldiers are left. His successor Humphrey Cooke accepts Bombay island alone and takes delivery in the manor house in February 1665 (Edwardes says January). Within a year he also seizes Mahim, Sion, Dharavi and Wadala.',
  src: [['Humphrey Cooke — Wikipedia', W('Humphrey_Cooke')], ['History of Bombay under British rule — Wikipedia', W('History_of_Bombay_under_British_rule_(1661%E2%80%931947)')], RISE],
  fx: [{ zone: [18.9316, 72.8368, 0.35], c: 'gold', label: 'Manor house: possession given' }, { zone: [18.9400, 72.8320, 1.8], c: 'gold', label: 'Bombay island, 1665' },
       { zone: [19.0400, 72.8420, 0.9], c: 'orange', label: 'Mahim, taken 1665–66' }, { mark: SION, label: 'Sion' }, { mark: [19.0430, 72.8540], label: 'Dharavi' }, { mark: [19.0170, 72.8580], label: 'Wadala' }] },

{ date: '1668-09-23', t: 'Bombay passes to the Company', k: 'crown', major: 1, at: CASTLE, wiki: 'Seven Islands of Bombay', span: 20,
  d: 'By a charter of 27 March 1668 Charles II transfers Bombay to the East India Company for £10 a year. The island is handed over in September and Sir George Oxenden, president at Surat, becomes governor. The manor house is fortified as Bombay Castle.',
  src: [['History of Bombay under British rule — Wikipedia', W('History_of_Bombay_under_British_rule_(1661%E2%80%931947)')], ['17th-century Bombay — TIFR Bombay pages', T('history/c17.html')], RISE],
  fx: [{ zone: [18.9316, 72.8374, 0.3], c: 'gold', label: 'Bombay Castle' },
       { arrow: FROM_NORTH.concat(TO_CASTLE), c: 'blue', label: 'Governed from the Company’s factory at Surat' }] },

{ date: '1670-02-02', t: 'Aungier’s laws and courts', k: 'civic', at: CASTLE, wiki: 'Gerald Aungier', span: 8,
  d: 'Gerald Aungier, governor from 1669, sails down from Surat in January 1670. He publishes a code of laws and sets up courts, then draws in Gujarati, Parsi, Armenian and Bohra traders with freedom of worship. Bhimji Parekh’s press, Bombay’s first, arrives in 1674–75.',
  src: [['Gerald Aungier — Wikipedia', W('Gerald_Aungier')], RISE, ['Gerald Aungier, Founder of Bombay — Live History India', 'https://livehistoryindia.com/story/people/gerald-aungier-founder-of-bombay']],
  fx: [{ zone: [18.9316, 72.8374, 0.3], c: 'gold', label: 'Bombay Castle' }, { zone: [18.9340, 72.8350, 0.8], c: 'green', label: 'The new town north and west of the castle' },
       { arrow: FROM_NORTH.concat(TO_CASTLE), c: 'white', label: 'Merchants and weavers from Surat and Gujarat' }] },

{ date: '1673-02-20', t: 'A Dutch fleet off Bombay', k: 'battle', war: 1, at: [18.9000, 72.8500], wiki: 'Rijckloff van Goens', span: 20,
  d: 'Rijckloff van Goens appears with a Dutch fleet, by one account seven ships and 6,000 men, hoping to surprise the island. Aungier mans the fort, which has 120 guns, with 300 English, 400 Topasses, 500 militia and 300 Bhandaris. The Dutch sail away.',
  src: [['Rijckloff van Goens — Wikipedia', W('Rijckloff_van_Goens')], RISE, ['Gerald Aungier, Founder of Bombay — Live History India', 'https://livehistoryindia.com/story/people/gerald-aungier-founder-of-bombay']],
  fx: [{ arrow: FROM_SOUTH, c: 'red', label: 'Van Goens’s fleet' }, { zone: [18.9316, 72.8374, 0.35], c: 'gold', label: 'Bombay Castle: 120 guns' },
       { arrow: [[18.8950, 72.8650], [18.8750, 72.8450], [18.8550, 72.8050]], c: 'white', label: 'The Dutch withdraw' }] },

{ y: 1673.5, disp: 'c. 1673', t: 'A Tower of Silence', k: 'temple', at: TOWER, lm: 'Tower of Silence', wiki: 'Tower of Silence', span: 6,
  d: 'Aungier grants Parsi settlers land on Malabar Hill, where they build their first dakhma, or Tower of Silence. Sources date it between 1672 and 1675. The first recorded Parsi settler, Dorabji Nanabhai, had come in 1640, under the Portuguese.',
  src: [['Parsis — TIFR Bombay pages', T('history/ethnic/parsi.html')], ['Gerald Aungier — TIFR Bombay pages', T('persons/gerald-aungier.html')], RISE],
  fx: [{ zone: [18.9596, 72.8060, 0.3], c: 'green', label: 'Doongerwadi: the Parsi towers' }, { arrow: [[18.9340, 72.8340], [18.9480, 72.8200], [18.9580, 72.8085]], c: 'white', label: 'From the town' }] },

{ date: '1676', t: 'A mint, and a church begun', k: 'civic', at: CASTLE, wiki: 'India Government Mint, Mumbai', span: 4,
  d: 'A mint is set up at Bombay in 1676 to coin rupees, pies and bujruks. The same year the foundation of an English church is laid on the Green. Aungier dies at Surat on 30 June 1677; the church stands unfinished for forty years.',
  src: [['Gerald Aungier — Wikipedia', W('Gerald_Aungier')], ['St. Thomas Cathedral, Mumbai — Wikipedia', W('St._Thomas_Cathedral,_Mumbai')], RISE],
  fx: [{ zone: [18.9316, 72.8374, 0.25], c: 'gold', label: 'Bombay Castle and the mint' }, { mark: ST_THOMAS, label: 'Church foundations, 1676' }, { mark: GREEN, label: 'Bombay Green' }] },

{ date: '1680', t: 'A ring of small forts', k: 'fort', at: SEWRI, lm: 'Sewri Fort', wiki: 'Sewri Fort', span: 16,
  d: 'After the Sidi’s fleet burns houses at Mazagaon in 1672 and drives the people from Sion in 1673, the Company fortifies its shores. Sion fort is built between 1669 and 1677, Worli about 1675, Sewri and Mazagaon by 1680. Mahim fort is strengthened in 1684.',
  src: [['Sewri Fort — Wikipedia', W('Sewri_Fort')], ['Sion Hillock Fort — Wikipedia', W('Sion_Hillock_Fort')], ['Worli Fort — Wikipedia', W('Worli_Fort')], ['Mahim Fort — Wikipedia', W('Mahim_Fort')]],
  fx: [{ mark: SION, label: 'Sion fort, 1669–77' }, { mark: WORLI, label: 'Worli fort, c. 1675' }, { mark: SEWRI, label: 'Sewri fort, 1680' },
       { mark: MAZAGAON, label: 'Mazagaon fort, 1680' }, { mark: MAHIM_FORT, label: 'Mahim fort' }, { mark: DONGRI, label: 'Dongri fort' }, { zone: [18.9316, 72.8374, 0.3], c: 'gold', label: 'Bombay Castle' }] },

{ date: '1683-12', t: 'Keigwin’s rebellion', k: 'people', at: CASTLE, wiki: 'Richard Keigwin (colonial administrator)', span: 6,
  d: 'When the Company cuts the garrison’s pay, the soldiers seize the deputy governor in December 1683 and elect Captain Richard Keigwin governor in the King’s name. In November 1684 he hands the island to Sir Thomas Grantham for a general pardon. Nobody is killed.',
  src: [['Richard Keigwin — Wikipedia', W('Richard_Keigwin_(colonial_administrator)')], ['Keigwin, Richard — Dictionary of National Biography, Wikisource', 'https://en.wikisource.org/wiki/Dictionary_of_National_Biography,_1885-1900/Keigwin,_Richard'], RISE],
  fx: [{ zone: [18.9316, 72.8374, 0.3], c: 'red', label: 'Bombay Castle, held by the garrison' },
       { arrow: FROM_NORTH.concat(TO_CASTLE), c: 'blue', label: 'Grantham from Surat, November 1684' }] },

{ date: '1687', t: 'The Company’s seat moves from Surat', k: 'crown', at: CASTLE, wiki: 'Bombay Presidency', span: 20,
  d: 'The Company moves its western headquarters from Surat to Bombay and puts Bombay at the head of all its settlements in India. Sources date the change 1686 or 1687. The governor, Sir John Child, is already at war with the Mughals.',
  src: [['Bombay Presidency — Wikipedia', W('Bombay_Presidency')], ['17th-century Bombay — TIFR Bombay pages', T('history/c17.html')], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')]],
  fx: [{ arrow: FROM_NORTH.concat(TO_CASTLE), c: 'gold', label: 'Headquarters moved from Surat' }, { zone: [18.9316, 72.8374, 0.35], c: 'gold', label: 'Bombay Castle' }] },

{ date: '1689-02-15', t: 'The Sidi lands at Sewri', k: 'battle', g: SIDI, war: 1, major: 1, at: SEWRI, wiki: 'Yakut Khan', span: 22,
  d: 'After Company ships seize Mughal grain boats, Aurangzeb sends Sidi Yakut Khan of Janjira against Bombay. He lands at Sewri on 15 February 1689 (some give the 14th) with 14,000 men, or 20,000 by other accounts. Sewri, Mahim, Sion and Worli are abandoned.',
  src: [['Yakut Khan — Wikipedia', W('Yakut_Khan')], ['The Mughal Siege of British Bombay — Epoch Magazine', 'https://www.epoch-magazine.com/post/the-mughal-siege-of-british-bombay'], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')]],
  fx: [{ arrow: [[18.7200, 72.8700], [18.8700, 72.8650], [18.9500, 72.8700], [18.9950, 72.8680], SEWRI], c: 'red', label: 'Sidi Yakut Khan’s fleet from Janjira' },
       { mark: SEWRI, label: 'Sewri fort, taken first' }, { mark: MAHIM_FORT, label: 'Mahim, abandoned' }, { mark: SION, label: 'Sion, abandoned' }, { mark: WORLI, label: 'Worli, abandoned' },
       { zone: [18.9316, 72.8374, 0.35], c: 'gold', label: 'Bombay Castle' }] },

{ date: '1689-03', t: 'Guns on Dongri hill', k: 'battle', g: SIDI, war: 1, at: MAZAGAON, wiki: 'Mazgaon Fort', span: 9,
  d: 'Within days the Sidi’s army takes Mazagaon fort and moves down to Dongri hill, in cannon range of the town. By the end of February it has dug trenches and gun pits there; within a month the English guns are outmatched.',
  src: [['Mazagon Fort — Wikipedia', W('Mazagon_Fort')], ['The Mughal Siege of British Bombay — Epoch Magazine', 'https://www.epoch-magazine.com/post/the-mughal-siege-of-british-bombay'], RISE],
  fx: [{ arrow: [SEWRI, [18.9850, 72.8500], MAZAGAON, [18.9550, 72.8400], [18.9440, 72.8380]], c: 'red', label: 'Advance from Sewri' },
       { mark: MAZAGAON, label: 'Mazagaon fort, taken' }, { zone: [18.9440, 72.8376, 0.35], c: 'red', label: 'Batteries on Dongri hill' },
       { zone: [18.9316, 72.8374, 0.35], c: 'gold', label: 'Bombay Castle' }] },

{ date: '1689-04', t: 'Shut in the castle', k: 'battle', g: SIDI, war: 1, at: CASTLE, wiki: 'Anglo-Mughal war (1686–1690)', span: 7,
  d: 'From April 1689 the English hold only the castle and the town beside it, cut off by land and by the Sidi’s boats. The siege lasts some fifteen months. By its end nearly all the soldiers and most of the townspeople are dead.',
  src: [['Anglo-Mughal war (1686–1690) — Wikipedia', W('Anglo-Mughal_war_(1686%E2%80%931690)')], ['Yakut Khan — Wikipedia', W('Yakut_Khan')], ['The Mughal Siege of British Bombay — Epoch Magazine', 'https://www.epoch-magazine.com/post/the-mughal-siege-of-british-bombay']],
  fx: [{ zone: [18.9320, 72.8360, 0.6], c: 'gold', label: 'The castle and town, besieged' }, { zone: [18.9440, 72.8376, 0.35], c: 'red', label: 'Sidi batteries, Dongri' },
       { arrow: [[18.9440, 72.8376], [18.9370, 72.8372]], c: 'red', label: 'Bombardment' }, { path: [[18.9500, 72.8480], [18.9300, 72.8500], [18.9150, 72.8450]], c: 'red', dash: 1, label: 'Blockade by sea' },
       { zone: [18.9900, 72.8380, 3.2], c: 'orange', label: 'Rest of the island in the Sidi’s hands' }] },

{ date: '1690-02', t: 'Aurangzeb’s terms', k: 'crown', g: SIDI, war: 1, at: CASTLE, wiki: 'Sir John Child, 1st Baronet', span: 30,
  d: 'The Company’s envoys beg pardon at the emperor’s court. In February 1690 Aurangzeb agrees to restore its trade for a fine of Rs 150,000 and the removal of Sir John Child. Child dies in 1690 before he can be dismissed.',
  src: [['Yakut Khan — Wikipedia', W('Yakut_Khan')], ['Anglo-Mughal war (1686–1690) — Wikipedia', W('Anglo-Mughal_war_(1686%E2%80%931690)')], RISE],
  fx: [{ arrow: [CASTLE, [18.9800, 72.9200], [19.0600, 73.0300], [19.1000, 73.1100]], c: 'white', label: 'Envoys to Aurangzeb’s court' }, { zone: [18.9320, 72.8360, 0.6], c: 'gold', label: 'Bombay, still besieged' }] },

{ date: '1690-06-08', t: 'The Sidi sails away', k: 'battle', g: SIDI, war: 1, at: MAZAGAON, wiki: 'Mazgaon Fort', span: 20,
  d: 'On the emperor’s order Sidi Yakut Khan leaves Bombay on 8 June 1690, burning Mazagaon fort behind him. Only the castle is left whole. A plague that follows kills more people in four months than the siege had.',
  src: [['Mazagon Fort — Wikipedia', W('Mazagon_Fort')], RISE, ['History of Bombay under British rule — Wikipedia', W('History_of_Bombay_under_British_rule_(1661%E2%80%931947)')]],
  fx: [{ zone: [18.9665, 72.8425, 0.3], c: 'red', label: 'Mazagaon fort, razed' },
       { arrow: [[18.9665, 72.8480], [18.9300, 72.8600], [18.8900, 72.8650], [18.8550, 72.8650]], c: 'white', label: 'The Sidi returns to Janjira, to the south' }, { zone: [18.9316, 72.8374, 0.35], c: 'gold', label: 'Bombay Castle' }] },

{ y: 1692, disp: '1690s', t: 'Plague and an empty island', k: 'disaster', at: GREEN, wiki: 'History of Mumbai', span: 16,
  d: 'Plague wastes western India from 1686 to 1696. Of some 800 Europeans at Bombay about fifty are left, and in 1697 the garrison has 27 European soldiers. Two monsoons, the saying goes, are the age of a man. By 1718 the population is 16,000.',
  src: [RISE, ['AD 1694, darkest day of Bombay (quoting Anderson and Bruce) — Old Photos Bombay', 'https://oldphotosbombay.blogspot.com/2011/09/ad-1694-darkest-day-of-bombay.html']],
  fx: [{ zone: [18.9340, 72.8350, 0.9], c: 'red', label: 'The town: about fifty Europeans left' },
       { mark: [18.9262, 72.8330], label: 'Mendham’s Point burial ground (about here)' }] },

{ date: '1715', t: 'Rama Kamati rebuilds Walkeshwar', k: 'temple', at: WALKESHWAR, wiki: 'Banganga Tank', span: 8,
  d: 'Rama Kamat, a rich Saraswat Brahmin merchant, pays to rebuild the Walkeshwar temple and Banganga tank in 1715. Accused over a letter of October 1718 to the Maratha admiral Angre, he is jailed for life; Edwardes thought the letter forged.',
  src: [['Banganga Tank — Wikipedia', W('Banganga_Tank')], ['Walkeshwar Temple — Wikipedia', W('Walkeshwar_Temple')], RISE],
  fx: [{ zone: [18.9456, 72.7934, 0.3], c: 'gold', label: 'Walkeshwar and Banganga, rebuilt' }, { mark: CASTLE, label: 'Bombay Castle' }] },

{ date: '1716-06-01', t: 'A wall round the town', k: 'fort', at: [18.9330, 72.8345], wiki: 'English Fort of Bombay', span: 4,
  d: 'Governor Charles Boone carries out Aungier’s plan and walls the town from Dongri to Mendham’s Point. Wikipedia dates completion 1 June 1716; Edwardes, Christmas 1718. The three gates are the Apollo, Church and Bazaar gates. The walls stand until the 1860s.',
  src: [['English Fort of Bombay — Wikipedia', W('English_Fort_of_Bombay')], ['18th-century Bombay — TIFR Bombay pages', T('history/c18.html')], RISE],
  fx: [{ path: WALL, c: 'red', label: 'Town wall (approximate)' }, { mark: [18.9325, 72.8315], label: 'Church Gate (approx.)' }, { mark: [18.9395, 72.8352], label: 'Bazaar Gate (approx.)' },
       { mark: [18.9272, 72.8334], label: 'Apollo Gate (approx.)' }, { zone: [18.9316, 72.8374, 0.2], c: 'gold', label: 'Bombay Castle' }] },

{ date: '1718-12-25', t: 'St Thomas’ Church opens', k: 'temple', at: ST_THOMAS, lm: 'St Thomas’ Cathedral', wiki: 'St. Thomas Cathedral, Mumbai', span: 3,
  d: 'The chaplain Richard Cobbe finishes the church begun in 1676, and it opens for service on Christmas Day 1718, the first Anglican church in Bombay. The gate facing it becomes Churchgate. It is made a cathedral in 1837.',
  src: [['St. Thomas Cathedral, Mumbai — Wikipedia', W('St._Thomas_Cathedral,_Mumbai')], RISE],
  fx: [{ mark: ST_THOMAS, label: 'St Thomas’ Church' }, { mark: GREEN, label: 'Bombay Green' }, { mark: [18.9325, 72.8315], label: 'Church Gate' }, { path: WALL, c: 'red', label: 'Town wall (approximate)' }] },

{ date: '1728', t: 'A Mayor’s Court', k: 'civic', at: GREEN, wiki: "Mayor's Court (India)", span: 12,
  d: 'Under the royal charter of 1726 a Mayor’s Court, a court of record for civil suits, opens at Bombay in 1728. Captain Bates’s dam across the Great Breach at Mahalaxmi, a first attempt to shut out the sea, was stopped by the directors in 1727.',
  src: [["Mayor's Court (India) — Wikipedia", W("Mayor%27s_Court_(India)")], RISE, ['18th-century Bombay — TIFR Bombay pages', T('history/c18.html')]],
  fx: [{ zone: [18.9325, 72.8345, 0.5], c: 'gold', label: 'The walled town' }, { path: [[18.9780, 72.8113], [18.9874, 72.8138], [19.0000, 72.8165]], c: 'blue', dash: 1, label: 'The Great Breach: dam left unfinished, 1727' }] },

{ date: '1736', t: 'Lovji Wadia’s shipyard', k: 'industry', at: DOCK, wiki: 'Lovji Nusserwanjee Wadia', span: 20,
  d: 'The Company starts a shipyard at Bombay in 1735 and brings shipwrights from Surat. One of them, the Parsi Lovji Nusserwanjee, contracts in 1736 to build ships and docks, and is master builder until 1774. His descendants, the Wadias, follow him as master shipwrights.',
  src: [['Lovji Nusserwanjee Wadia — Wikipedia', W('Lovji_Nusserwanjee_Wadia')], ['Bombay Dockyard — Wikipedia', W('Bombay_Dockyard')], ['18th-century Bombay — TIFR Bombay pages', T('history/c18.html')]],
  fx: [{ zone: [18.9288, 72.8368, 0.3], c: 'gold', label: 'The Company’s yard' }, { arrow: FROM_NORTH.concat([[18.9240, 72.8480], [18.9285, 72.8400]]), c: 'white', label: 'Shipwrights from Surat' }] },

{ y: 1737, disp: 'c. 1737', t: 'Mumba Devi is moved', k: 'temple', at: MUMBADEVI, lm: 'Mumba Devi', wiki: 'Mumba Devi Temple', span: 4,
  d: 'The temple of Mumba Devi, the Koli goddess who gives Mumbai its name, stood near Bori Bunder, where the railway terminus is now. About 1737 it is pulled down and rebuilt at Phansi Talao in Bhuleshwar, while the English clear ground outside the town wall.',
  src: [['Mumba Devi Temple — Wikipedia', W('Mumba_Devi_Temple')], ['18th-century Bombay — TIFR Bombay pages', T('history/c18.html')]],
  fx: [{ mark: BORI_BUNDER, label: 'Old temple site, Bori Bunder' }, { arrow: [BORI_BUNDER, [18.9460, 72.8330], MUMBADEVI], c: 'gold', label: 'Moved north' },
       { mark: MUMBADEVI, label: 'Mumba Devi temple' }, { path: WALL, c: 'red', label: 'Town wall (approximate)' }] },

{ date: '1737-04', t: 'The Marathas take Thane', k: 'battle', g: MARATHA, war: 1, at: THANE_FORT, lm: 'Thane Fort', wiki: 'Thane', span: 45,
  d: 'In the spring of 1737 the army of Chimaji Appa, brother of Peshwa Baji Rao, takes the fort the Portuguese began at Thane in 1734. Ghodbunder and Belapur fall the same year. On 27 April Bombay’s council declines to help the Portuguese.',
  src: [['Thane — Wikipedia', W('Thane')], ['Chimaji Appa — Wikipedia', W('Chimaji_Appa')], ['Ghodbunder Fort — Wikipedia', W('Ghodbunder_Fort')], RISE],
  fx: [{ arrow: [[19.2400, 73.2000], [19.2200, 73.0600], [19.2050, 73.0000], THANE_FORT], c: 'orange', label: 'Chimaji Appa’s army from Kalyan' },
       { mark: THANE_FORT, label: 'Thane fort, unfinished' }, { mark: GHODBUNDER, label: 'Ghodbunder fort' }, { mark: BELAPUR, label: 'Belapur fort' },
       { zone: [19.1500, 72.8900, 11], c: 'orange', label: 'Salsette' }] },

{ date: '1739-02', t: 'Bandra and Versova fall', k: 'battle', g: MARATHA, war: 1, at: BANDRA_FORT, wiki: 'Madh Island', span: 30,
  d: 'To save Bassein the Portuguese give up their last posts on Salsette. The Marathas take Versova fort in February 1739, then Bandra and Dharavi. The Jesuit church of St Anne at Bandra is blown up to deny it to them. Karanja falls on 28 March.',
  src: [['Madh Fort — Wikipedia', W('Madh_Fort')], ['Battle of Vasai — Wikipedia', W('Battle_of_Vasai')], ["St. Andrew's Church, Mumbai — Wikipedia", W("St._Andrew%27s_Church,_Mumbai")], ['Chimaji Appa — Wikipedia', W('Chimaji_Appa')]],
  fx: [{ arrow: [THANE_FORT, [19.1700, 72.9200], [19.1400, 72.8400], MADH], c: 'orange', label: 'To Versova, February 1739' },
       { arrow: [[19.1400, 72.8400], [19.0900, 72.8350], [19.0560, 72.8300]], c: 'orange', label: 'To Bandra' },
       { mark: MADH, label: 'Versova (Madh) fort' }, { mark: BANDRA_FORT, label: 'Bandra fort' }, { mark: [19.3087, 72.7927], label: 'Dharavi island fort' },
       { mark: KARANJA, label: 'Karanja, 28 March' }] },

{ date: '1739-05-16', t: 'Bassein surrenders', k: 'battle', g: MARATHA, war: 1, major: 1, at: [19.3050, 72.8250], wiki: 'Battle of Vasai', whole: 1,
  d: 'After a siege begun on 17 February and mines sprung under the walls from 1 May, the Portuguese at Bassein, just north of this map, surrender on 16 May 1739. The garrison is shipped to Bombay. Two centuries of Portuguese rule over Salsette end.',
  src: [['Battle of Vasai — Wikipedia', W('Battle_of_Vasai')], ['Chimaji Appa — Wikipedia', W('Chimaji_Appa')]],
  fx: [{ arrow: [THANE_FORT, [19.2600, 72.9300], [19.2967, 72.8883], [19.3150, 72.8300]], c: 'orange', label: 'The Maratha army before Bassein' },
       { arrow: [[19.3250, 72.8000], [19.2000, 72.7550], [19.0000, 72.7750], [18.9000, 72.7750], [18.8620, 72.8000], [18.8950, 72.8550], [18.9250, 72.8500]], c: 'blue', label: 'The garrison carried to Bombay' },
       { zone: [19.1500, 72.8900, 11], c: 'orange', label: 'Salsette, now Maratha' }, { zone: [18.9800, 72.8350, 4.5], c: 'gold', label: 'Bombay, still English' }] },

{ y: 1739.5, disp: '1739', t: 'A ditch against the Marathas', k: 'fort', g: MARATHA, at: [18.9330, 72.8312], wiki: 'Fort (Mumbai precinct)', span: 4,
  d: 'With the Marathas now across Mahim creek, Bombay sends a present to Chimaji Appa and digs a ditch outside its wall, 2.75 miles long; the chief merchants subscribe Rs 30,000. Houses and trees before the walls are cleared, pushing the Indian town north.',
  src: [['English Fort of Bombay — Wikipedia', W('English_Fort_of_Bombay')], ['18th-century Bombay — TIFR Bombay pages', T('history/c18.html')], RISE],
  fx: [{ path: DITCH, c: 'blue', label: 'The ditch of 1739 (approximate)' }, { path: WALL, c: 'red', label: 'Town wall' },
       { zone: [18.9480, 72.8320, 0.7], c: 'green', label: 'The Indian town moves north' }, { arrow: [[19.0560, 72.8400], [19.0440, 72.8400]], c: 'orange', label: 'Marathas at Bandra, across the creek' }] },

{ date: '1750', t: 'The Bombay dry dock', k: 'industry', major: 1, at: DOCK, lm: 'Bombay Dock', wiki: 'Naval Dockyard (Mumbai)', span: 4,
  d: 'Lovji Wadia and his brother Sorabji finish the Bombay Dock in 1750 on the site of an old mud basin. It is called the first dry dock in Asia and is still in use. A second dock follows by 1762, a third about 1765.',
  src: [['Naval Dockyard (Mumbai) — Wikipedia', W('Naval_Dockyard_(Mumbai)')], ['Lovji Nusserwanjee Wadia — Wikipedia', W('Lovji_Nusserwanjee_Wadia')], RISE],
  fx: [{ zone: [18.9288, 72.8368, 0.25], c: 'gold', label: 'Bombay Dock, 1750' }, { zone: [18.9316, 72.8374, 0.2], c: 'white', label: 'Bombay Castle' }, { path: WALL, c: 'red', label: 'Town wall' }] },

{ date: '1769', t: 'Dongri blown up; Fort George', k: 'fort', at: DONGRI, lm: 'Fort George', until: 1862, wiki: 'Fort George, Mumbai', span: 4,
  d: 'Dongri hill, from which the Sidi shelled the town in 1689, overlooks the north wall. The old fort on it is blown up in 1769 (Wikipedia has the hill razed in 1739) and Fort George is built there. It is demolished in 1862.',
  src: [['Fort George, Bombay — Wikipedia', W('Fort_George,_Bombay')], RISE, ['18th-century Bombay — TIFR Bombay pages', T('history/c18.html')]],
  fx: [{ zone: [18.9409, 72.8376, 0.25], c: 'red', label: 'Dongri hill, then Fort George' }, { path: WALL, c: 'red', label: 'Town wall' }, { mark: [18.9395, 72.8352], label: 'Bazaar Gate' }] },

{ date: '1770', t: 'Cotton for China', k: 'industry', at: CASTLE, wiki: 'Mumbai Harbour', span: 22,
  d: 'A famine in China and an order there to grow more grain open a market for Indian cotton, and Bombay begins shipping it in 1770. Demand grows until short supply in the Maratha war, poor quality and fraud turn the Chinese to growing their own.',
  src: [RISE, ['Mumbai Harbour — Wikipedia', W('Mumbai_Harbour')]],
  fx: [{ zone: [18.9250, 72.8520, 1.2], c: 'gold', label: 'Bombay harbour: cotton ships load for China' },
       { arrow: [[18.9250, 72.8500], [18.8950, 72.8550], [18.8700, 72.8400], [18.8550, 72.8250]], c: 'gold', label: 'Outward for China' }] },

{ date: '1774-12-12', t: 'An expedition against Salsette', k: 'battle', g: SALSETTE, war: 1, at: CASTLE, wiki: 'First Anglo-Maratha War', span: 45,
  d: 'A report of 28 November that Portugal is fitting out a fleet to retake Salsette decides Governor Hornby to seize it first. On 12 December Brigadier-General Robert Gordon, with 620 Europeans, 1,000 sepoys and 200 gun lascars, moves on Thane.',
  src: [['Annexation of Thana — FIBIS wiki', 'https://wiki.fibis.org/w/Annexation_of_Thana'], RISE, ['First Anglo-Maratha War — Wikipedia', W('First_Anglo-Maratha_War')]],
  fx: [{ arrow: [[18.9300, 72.8480]].concat(CREEK), c: 'red', label: 'Gordon’s force up the creek to Thane' }, { mark: THANE_FORT, label: 'Thane fort, Maratha garrison' },
       { zone: [19.1500, 72.8900, 11], c: 'orange', label: 'Salsette, Maratha since 1737' }] },

{ date: '1774-12-28', t: 'Thane fort is stormed', k: 'battle', g: SALSETTE, war: 1, major: 1, at: THANE_FORT, wiki: 'Salsette Island', span: 12,
  d: 'An attempt to fill the ditch on 17 December costs about 100 Europeans; Commodore John Watson is mortally wounded. A breach is made on the 24th and the fort is stormed on the evening of 28 December 1774. Most of the garrison is killed.',
  src: [['Annexation of Thana — FIBIS wiki', 'https://wiki.fibis.org/w/Annexation_of_Thana'], RISE, ['History of Mumbai — Wikipedia', W('History_of_Mumbai')]],
  fx: [{ zone: [19.1998, 72.9835, 0.4], c: 'red', label: 'Thane fort, stormed 28 December' }, { arrow: [[19.1700, 72.9850], [19.1900, 72.9870], THANE_FORT], c: 'red', label: 'The assault' },
       { mark: THANE, label: 'Thane town' }] },

{ date: '1775-03-06', t: 'Salsette and the harbour islands', k: 'crown', g: SALSETTE, at: [19.1323, 72.7948], wiki: 'Treaty of Surat', whole: 1,
  d: 'Versova fort, Karanja, Elephanta and Hog Island are occupied with Salsette. By the Treaty of Surat, 6 March 1775, the claimant Peshwa Raghunathrao cedes Salsette and Bassein for English help. Calcutta annuls it; the Treaty of Purandar in 1776 leaves Salsette with Bombay.',
  src: [['First Anglo-Maratha War — Wikipedia', W('First_Anglo-Maratha_War')], ['Madh Fort — Wikipedia', W('Madh_Fort')], ['History of Mumbai — Wikipedia', W('History_of_Mumbai')]],
  fx: [{ zone: [19.1500, 72.8900, 11], c: 'gold', label: 'Salsette, English from 1774' }, { mark: MADH, label: 'Versova fort' }, { mark: ELEPHANTA, label: 'Elephanta' },
       { mark: KARANJA, label: 'Karanja' }, { mark: THANE_FORT, label: 'Thane fort' }] },

{ date: '1782-05-17', t: 'The Treaty of Salbai', k: 'crown', at: THANE_FORT, wiki: 'Treaty of Salbai', whole: 1,
  d: 'The treaty ending the First Maratha War, signed on 17 May 1782, leaves the Company in permanent possession of Salsette, Elephanta, Karanja and Hog Island. Bassein and the conquests in Gujarat go back to the Peshwa. Bombay’s harbour is now ringed by its own territory.',
  src: [['Treaty of Salbai — Wikipedia', W('Treaty_of_Salbai')], ['First Anglo-Maratha War — Wikipedia', W('First_Anglo-Maratha_War')], RISE],
  fx: [{ zone: [19.1500, 72.8900, 11], c: 'gold', label: 'Salsette, kept' }, { mark: ELEPHANTA, label: 'Elephanta, kept' }, { mark: KARANJA, label: 'Karanja, kept' },
       { arrow: [[19.2500, 72.8500], [19.3150, 72.8250]], c: 'orange', label: 'Bassein returned to the Peshwa' }] },

{ date: '1784', t: 'The Hornby Vellard', k: 'water', major: 1, at: [18.9827, 72.8126], lm: 'Hornby Vellard', wiki: 'Hornby Vellard', span: 9,
  d: 'Governor William Hornby starts a sea wall across the Great Breach between Mahalaxmi and Worli in 1782, against the directors’ wishes, and it is finished in 1784. The tide no longer floods the flats behind it. Legend ties the Mahalaxmi temple to its building.',
  src: [['Hornby Vellard — Wikipedia', W('Hornby_Vellard')], ['The Hornby Vellard — TIFR Bombay pages', T('architecture/civil/hornby-vellard.html')], RISE],
  fx: [{ road: 'Lala Lajpatrai Marg', c: 'gold', label: 'Hornby Vellard, now Lala Lajpatrai Marg' },
       { zone: [18.9790, 72.8215, 1.5], c: 'green', label: 'The Flats, drained: later Tardeo, Byculla, Kamathipura' },
       { mark: MAHALAXMI, label: 'Mahalaxmi temple' }, { mark: [19.0049, 72.8176], label: 'Worli (Love Grove) end' }] },

{ date: '1789', t: 'The first newspapers', k: 'edu', at: [18.9335, 72.8345], wiki: 'The Bombay Gazette', span: 3,
  d: 'The Bombay Herald, the town’s first newspaper, appears in 1789 and is renamed the Bombay Gazette in 1791. William Ashburner starts the Bombay Courier in 1790. The TIFR history names an earlier English paper, printed by Rustomji Kashaspathi in 1777.',
  src: [['The Bombay Gazette — Wikipedia', W('Bombay_Herald')], ['Bombay Courier — Wikipedia', W('Bombay_Courier')], ['18th-century Bombay — TIFR Bombay pages', T('history/c18.html')]],
  fx: [{ zone: [18.9335, 72.8345, 0.45], c: 'gold', label: 'The Fort' }, { path: WALL, c: 'red', label: 'Town wall' }] },

{ date: '1796', t: 'The Gate of Mercy synagogue', k: 'temple', at: [18.9523, 72.8364], lm: 'Gate of Mercy Synagogue', wiki: 'Gate of Mercy Synagogue', span: 4,
  d: 'Samaji Hasaji Divekar (Samuel Ezekiel), a Bene Israel officer in the Company’s army, builds a synagogue in 1796 in thanks for being spared when a prisoner of Tipu Sultan. The oldest in Mumbai, it is rebuilt at Mandvi, on Samuel Street, in 1860.',
  src: [['Gate of Mercy Synagogue — Wikipedia', W('Gate_of_Mercy_Synagogue')]],
  fx: [{ mark: [18.9523, 72.8364], label: 'Gate of Mercy synagogue (present site)' }, { zone: [18.9520, 72.8350, 0.5], c: 'purple', label: 'Mandvi, the bazaar north of the Fort' }] },

{ date: '1798', t: 'A Recorder’s Court', k: 'civic', at: [18.9300, 72.8340], wiki: 'Bombay High Court', span: 4,
  d: 'A charter of 1798 replaces the Mayor’s Court with a Recorder’s Court: the mayor, three aldermen and a Crown-appointed barrister, Sir William Syer. A Supreme Court replaces it in 1824. Work on the Sion causeway begins the same year.',
  src: [RISE, ['Bombay High Court — Wikipedia', W('Bombay_High_Court')], ['Legal history: the Recorder’s Courts — The Daily Star', 'https://www.thedailystar.net/law/2004/02/04/history.htm']],
  fx: [{ zone: [18.9325, 72.8345, 0.5], c: 'gold', label: 'The Fort: seat of the Recorder’s Court' }, { mark: SION, label: 'Sion: causeway to Salsette begun, 1798' }] }
];
})();
