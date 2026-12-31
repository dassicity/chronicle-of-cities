/* New York City junctions, c. 3rd century – 25 November 1783. Coordinates are [lat, lon].
   k = icon kind · at = site · lm = landmark label left on the map afterwards · wiki = Wikipedia article (photo + source)
   fx = diagram: arrow / path / zone [lat, lon, radius km] / mark / poly / road · war = firelight · major = large tick
   Fleet and army routes, village sites, farm limits, the wall and the area of the 1776 fire are drawn from written descriptions: approximate.
   Dutch dates are New Style; English dates to 1752 are Old Style as the sources give them. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_'));
const WS = t => [t + ' — Wikipedia', W(t)];
const LPC_WARD = ['Aakawaxung Munahanung Archaeological Site, designation report (2021) — NYC Landmarks Preservation Commission', 'http://s-media.nyc.gov/agencies/lpc/lp/2648.pdf'];
const LPC_BOWNE = ['Bowne House, designation report — NYC Landmarks Preservation Commission', 'http://s-media.nyc.gov/agencies/lpc/lp/0143.pdf'];
const LPC_PAUL = ['St. Paul’s Chapel, designation report — NYC Landmarks Preservation Commission', 'http://s-media.nyc.gov/agencies/lpc/lp/0075.pdf'];
const MAAP = ['New York slave market — Mapping the African American Past, Columbia University', 'https://maap.columbia.edu/place/22.html'];
const NPS_AFBG = ['History & Culture — African Burial Ground, National Park Service', 'https://www.nps.gov/afbg/learn/historyculture/index.htm'];
const NPS_ZENGER = ['The Trial of John Peter Zenger — Federal Hall, National Park Service', 'https://www.nps.gov/feha/learn/historyculture/the-trial-of-john-peter-zenger.htm'];
const ABT_BK = ['Brooklyn — American Battlefield Trust', 'https://www.battlefields.org/learn/revolutionary-war/battles/brooklyn'];
const ABT_FW = ['Fort Washington — American Battlefield Trust', 'https://www.battlefields.org/learn/revolutionary-war/battles/fort-washington'];
const MAAP_LAND = ['Land of the Blacks — Mapping the African American Past, Columbia University', 'https://maap.columbia.edu/place/30.html'];
const MAAP_1712 = ['Slave Revolt of 1712 — Mapping the African American Past, Columbia University', 'https://maap.columbia.edu/place/34.html'];
const MAAP_1741 = ['Execution Grounds — Mapping the African American Past, Columbia University', 'https://maap.columbia.edu/place/6.html'];
const GOTHAM_BUY = ['Notes on the Manhattan Purchase — Gotham Center for New York City History', 'https://www.gothamcenter.org/blog/notes-on-the-manhattan-purchase'];
const GOTHAM_FIRE = ['The Carleton Commission and Evidence of Arson — Gotham Center for New York City History', 'https://www.gothamcenter.org/blog/the-carleton-commission-and-evidence-of-arson'];
const ARCH_LEISLER = ['Jacob Leisler — NYC Municipal Archives blog', 'https://www.archives.nyc/blog/tag/Jacob+Leisler'];
const ARCH_WALL = ['Return of the Dutch and what became of the wall — NYC Municipal Archives blog', 'https://www.archives.nyc/blog/2017/6/1/the-dutch-the-english-part-5-return-of-the-dutch-what-became-of-the-wall'];
const FTM = ['History of Fraunces Tavern — Fraunces Tavern Museum', 'https://www.frauncestavernmuseum.org/history'];
const FTM_TEA = ['The New York Tea Party — Fraunces Tavern Museum', 'https://www.frauncestavernmuseum.org/the-new-york-tea-party'];
const ASME = ['Josiah Hornblower — American Society of Mechanical Engineers', 'https://www.asme.org/topics-resources/content/josiah-hornblower'];
const ABT_PELL = ['Pell’s Point — American Battlefield Trust', 'https://www.battlefields.org/learn/revolutionary-war/battles/pells-point'];
const ABT_LEE = ['Fort Lee — American Battlefield Trust', 'https://www.battlefields.org/learn/revolutionary-war/battles/fort-lee'];
const ABT_HALE = ['Nathan Hale hanging site — American Battlefield Trust', 'https://www.battlefields.org/visit/heritage-sites/nathan-hale-hanging-site-marker-ny'];
const JAR_CULPER = ['George Washington’s Culper Spy Ring: Separating Fact from Fiction — Journal of the American Revolution', 'https://allthingsliberty.com/2021/06/george-washingtons-culper-spy-ring-separating-fact-from-fiction/'];
const B1775 = ['The Non-Fatal Battle of Golden Hill — Boston 1775', 'https://boston1775.blogspot.com/2013/01/the-non-fatal-battle-of-golden-hill.html'];
const SSRC = ['The forgotten story of the Flushing Remonstrance — The Immanent Frame, SSRC', 'https://tif.ssrc.org/2014/01/15/the-forgotten-story-of-the-flushing-remonstrance/'];
const NYC_ARCH = ['British conquest: New Amsterdam becomes New York — NYC Archaeological Repository', 'https://archaeology.cityofnewyork.us/collection/nyc-timeline/british-conquest-new-amsterdam-becomes-new-york'];
const POP_NJ = ['New Jersey: cities, 2025 estimates — City Population', 'https://citypopulation.de/en/usa/cities/newjersey/'];
const NSA = ['Book of Negroes — Nova Scotia Archives', 'https://archives.novascotia.ca/africanns/book-of-negroes/'];
// sites
const FORT = [40.7042, -74.0137], BOWLING = [40.7050, -74.0137], STADT = [40.7040, -74.0106], CITY_HALL = [40.7072, -74.0103], TRINITY = [40.7081, -74.0122];
const MARKET = [40.7056, -74.0078], ST_PAUL = [40.7113, -74.0092], COMMONS = [40.7129, -74.0061], GOLDEN = [40.7087, -74.0059], COLLECT = [40.7163, -74.0019];
const BURIAL = [40.7144, -74.0044], CORLEARS = [40.7128, -73.9812], BLACKS = [40.7254, -73.9968], WASH_SQ = [40.7309, -73.9976], FRAUNCES = [40.7033, -74.0113];
const COLLEGE = [40.7135, -74.0100], KIPS = [40.7364, -73.9747], HARLEM = [40.8000, -73.9400], HEIGHTS = [40.8095, -73.9636], JUMEL = [40.8344, -73.9386];
const FT_WASH = [40.8528, -73.9381], FT_LEE = [40.8500, -73.9625], KINGSBRIDGE = [40.8765, -73.9105], INWOOD = [40.8725, -73.9250];
const GOVERNORS = [40.6914, -74.0161], FERRY = [40.7029, -73.9946], BREUCKELEN = [40.6900, -73.9860], GRAVESEND = [40.5947, -73.9744], FLATBUSH = [40.6501, -73.9590];
const NEW_UTRECHT = [40.6081, -74.0004], JAMAICA = [40.7032, -73.8037], NEWTOWN = [40.7400, -73.8800], FLUSHING = [40.7631, -73.8289], BOWNE = [40.7629, -73.8249];
const JAMAICA_PASS = [40.6791, -73.9039], BATTLE_PASS = [40.6662, -73.9666], BATTLE_HILL = [40.6573, -73.9894], STONE_HOUSE = [40.6730, -73.9846], FT_PUTNAM = [40.6915, -73.9756];
const PAULUS = [40.7153, -74.0374], COMMUNIPAW = [40.7110, -74.0610], BERGEN = [40.7293, -74.0657], NEWARK = [40.7389, -74.1696];
const WARDS_POINT = [40.5010, -74.2500], CONFERENCE = [40.5029, -74.2538], SI_LANDING = [40.6400, -74.0765], PELHAM = [40.8649, -73.8034], WALLABOUT = [40.7025, -73.9735];
// the wall of 1653, as WALLS in eras.js
const WALL = [[40.7083, -74.0137], [40.7075, -74.0117], [40.7067, -74.0098], [40.7058, -74.0078], [40.7053, -74.0068]];
// sea approach: over the Lower Bay and through the Narrows to the Upper Bay
const NARROWS = [[40.4000, -73.9300], [40.5200, -74.0150], [40.6060, -74.0450], [40.6550, -74.0480]];
const TO_FORT = [[40.6900, -74.0280], [40.7010, -74.0200]];
const BAY_TO_GRAVESEND = [[40.4000, -73.9300], [40.5200, -74.0150], [40.5800, -74.0180]];
// up the East River through Hell Gate, and through the Kill Van Kull into Newark Bay
const HELL_GATE = [[40.7700, -73.9370], [40.7805, -73.9290], [40.7880, -73.9165], [40.7950, -73.9030], [40.8000, -73.8800], [40.8025, -73.8200]];
const NEWARK_BAY = [[40.6060, -74.0450], [40.6480, -74.0750], [40.6490, -74.1000], [40.6450, -74.1250], [40.6480, -74.1480], [40.6700, -74.1360], [40.7000, -74.1150], [40.7140, -74.1160]];
const FLAG_ROUTE = [[40.8700, -73.9150], [40.8100, -73.9450], [40.7500, -73.9800], [40.7230, -73.9930], [40.7129, -74.0061], BOWLING];
const KIEFT = 'Kieft’s War, 1643–45', PEACH = 'The Peach War, 1655', TAKEOVER = 'The English takeover, 1664', ORANGE = 'New Orange, 1673–74';
const LEISLER = 'Leisler’s Rebellion, 1689–91', REVOLT = 'Slave revolt of 1712 and “conspiracy” of 1741', LIBERTY = 'Stamp Act to Golden Hill, 1765–70';
const TO_WAR = 'New York prepares for war, 1775–76', LONG_ISLAND = 'Battle of Long Island, 1776', MANHATTAN = 'The fall of Manhattan, 1776', OCCUPIED = 'Occupied New York, 1776–83';

window.EVENTS1 = [
{ y: 250, disp: 'c. 3rd century', t: 'Shell heaps on Pelham Bay', k: 'people', at: PELHAM, wiki: 'Pelham Bay Park', nophoto: 1, span: 30,
  d: 'People gather shellfish along the Sound and leave heaps of shell. Digs in Pelham Bay Park after 2012 find more than a hundred artefacts, some dated to the 3rd century CE. The Siwanoy later hold ceremonies and bury their dead here.',
  src: [WS('Pelham Bay Park')],
  fx: [{ zone: [40.8649, -73.8034, 1.3], c: 'gold', label: 'Pelham Bay: shell middens' }] },

{ y: 1000, disp: 'before 1524', t: 'Lenape villages around the harbour', k: 'people', major: 1, at: WARDS_POINT, lm: 'Ward’s Point', wiki: "Ward's Point", nophoto: 1, whole: 1,
  d: 'Munsee-speaking Lenape fish, gather oysters and plant around the harbour. Ward’s Point, used for some 8,000 years, holds the largest known pre-European burial ground in the city. The Wecquaesgeek live at Shorakapok, in today’s Inwood, and a Munsee band at Werpoes.',
  src: [LPC_WARD, WS("Ward's Point"), WS('Inwood Hill Park'), WS('Collect Pond')],
  fx: [{ zone: [40.5025, -74.2470, 0.7], c: 'gold', label: 'Ward’s Point: camp, village and burial ground' }, { mark: INWOOD, label: 'Shorakapok' }, { mark: COLLECT, label: 'Werpoes, by the Collect Pond' },
       { mark: CORLEARS, label: 'Rechtauck, by Corlears Hook' }] },

{ date: '1524', t: 'Verrazzano enters the harbour', k: 'crown', major: 1, at: [40.6060, -74.0450], wiki: 'Giovanni da Verrazzano', span: 35,
  d: 'Sailing for the king of France in La Dauphine, Giovanni da Verrazzano meets Lenape in about 30 canoes in New York Bay and takes the river mouth for a lake. Estêvão Gomes, sailing for Spain in 1524–25, names the Hudson Rio de San Antonio.',
  src: [WS('Giovanni da Verrazzano'), WS('Estêvão Gomes')],
  fx: [{ arrow: NARROWS.slice(0, 3), c: 'blue', label: 'La Dauphine from the south' }, { zone: [40.6600, -74.0450, 2.5], c: 'gold', label: 'The Upper Bay: Lenape canoes' },
       { arrow: [[40.5700, -74.0200], [40.5350, -73.9300], [40.5500, -73.7500]], c: 'white', label: 'On along Long Island' }] },

{ date: '1609-09-11', t: 'Hudson sails into the bay', k: 'crown', major: 1, at: [40.6600, -74.0450], wiki: 'Halve Maen', span: 35,
  d: 'Henry Hudson, an Englishman in Dutch service, reaches the river mouth on 3 September. An arrow kills his crewman John Colman on the 6th. He enters the Upper Bay on the 11th, buys oysters and beans, and sails up almost to Albany.',
  src: [WS('Henry Hudson'), WS('Halve Maen')],
  fx: [{ arrow: NARROWS, c: 'orange', label: 'The Halve Maen from Delaware Bay' }, { arrow: [[40.6850, -74.0300], [40.7600, -74.0130], [40.8500, -73.9520], [40.9200, -73.9150]], c: 'white', label: 'Up the river that takes his name' },
       { zone: [40.6700, -74.0450, 1.8], c: 'gold', label: '28 canoes meet the ship, 12 September' }] },

{ date: '1613', t: 'Juan Rodriguez stays on Manhattan', k: 'people', at: [40.7080, -74.0110], wiki: 'Juan Rodriguez (trader)', nophoto: 1, span: 10,
  d: 'A free trader from Santo Domingo, son of an African woman and a Portuguese sailor, leaves a Dutch ship and stays to trade, with hatchets, knives, a musket and a sword. He is the first person from overseas recorded as living on the island.',
  src: [WS('Juan Rodriguez (trader)'), ['Juan Rodriguez and the Beginnings of New York City — CUNY Dominican Studies Institute', 'https://academicworks.cuny.edu/dsi_pubs/17/']],
  fx: [{ zone: [40.7080, -74.0110, 0.5], c: 'gold', label: 'Lower Manhattan: his trading post (site unknown)' }, { arrow: NARROWS.concat(TO_FORT), c: 'orange', label: 'The Jonge Tobias from the Caribbean' }] },

{ y: 1614, disp: '1613–14', t: 'Block’s ship burns', k: 'disaster', at: [40.7100, -74.0130], wiki: 'Adriaen Block', span: 20,
  d: 'Adriaen Block’s ship Tyger burns at its mooring off southern Manhattan. With Lenape help his crew build a small vessel, the Onrust, over the winter. In it he passes Hell Gate and charts the Sound; his map of 1614 first names New Netherland.',
  src: [WS('Adriaen Block'), WS('Hell Gate')],
  fx: [{ zone: [40.7100, -74.0130, 0.3], c: 'red', label: 'The Tyger burns (about here)' },
       { arrow: [[40.7000, -74.0100], [40.7060, -73.9930], [40.7400, -73.9670]].concat(HELL_GATE, [[40.8000, -73.7850], [40.8450, -73.7500]]), c: 'orange', label: 'The Onrust through Hell Gate to the Sound' }] },

{ date: '1624-05', t: 'Thirty families land', k: 'people', at: GOVERNORS, lm: 'Governors Island', wiki: 'Cornelius Jacobsen May', span: 14,
  d: 'The ship Nieu Nederlandt brings about 30 families, many of them French-speaking Walloons, for the Dutch West India Company. They land on Noten Eylant, today’s Governors Island; most are sent on to other posts. Forty-five more colonists and 103 animals follow in June 1625.',
  src: [WS('New Netherland'), WS('Governors Island'), WS('Cornelius Jacobsen May')],
  fx: [{ arrow: NARROWS.concat([[40.6830, -74.0280]]), c: 'orange', label: 'The Nieu Nederlandt from Amsterdam' }, { zone: [40.6914, -74.0161, 0.45], c: 'gold', label: 'Noten Eylant (Nut Island)' },
       { arrow: [[40.7000, -74.0230], [40.8000, -73.9850], [40.9200, -73.9150]], c: 'white', label: 'Families sent on to Fort Orange (Albany)' }] },

{ date: '1625', t: 'Fort Amsterdam laid out', k: 'fort', major: 1, at: FORT, lm: 'Fort Amsterdam', until: 1790, wiki: 'Fort Amsterdam', span: 4,
  d: 'The Company picks the tip of Manhattan for its main fort, able to watch any ship entering the river. The engineer Cryn Fredericks stakes it out in 1625 beside today’s Bowling Green, and building starts by 1626. New Amsterdam grows round it.',
  src: [WS('Fort Amsterdam'), WS('New Amsterdam')],
  fx: [{ zone: [40.7042, -74.0137, 0.13], c: 'gold', label: 'Fort Amsterdam' }, { zone: [40.7050, -74.0118, 0.4], c: 'orange', label: 'New Amsterdam' }] },

{ y: 1626.2, disp: '1626', t: 'The first enslaved Africans', k: 'people', at: [40.7047, -74.0125], wiki: 'Dutch West India Company', nophoto: 1, span: 6,
  d: 'The West India Company brings eleven African men to New Amsterdam in 1625 or 1626; names such as Paul d’Angola and Simon Congo record their origins. They clear land, farm and build the fort. Three Angolan women follow by 1628.',
  src: [WS('History of slavery in New York (state)'), WS('African Burial Ground National Monument'), WS('Land of the Blacks (Manhattan)')],
  fx: [{ arrow: NARROWS.concat(TO_FORT), c: 'purple', label: 'Company ships' }, { zone: [40.7042, -74.0137, 0.13], c: 'gold', label: 'Fort built with their labour' }] },

{ date: '1626-05-24', t: 'The “purchase” of Manhattan', k: 'crown', major: 1, at: BOWLING, wiki: 'Peter Minuit', span: 24,
  d: 'Pieter Schagen’s letter of November 1626 reports the island bought from its Native people for 60 guilders in goods. Director Peter Minuit was probably the buyer. No deed survives, the sellers are unnamed; each side understood land rights differently. Sources give 24 or 26 May.',
  src: [GOTHAM_BUY, WS('Peter Minuit'), WS('New Netherland'), WS('Fort Amsterdam')],
  fx: [{ poly: [[40.7010, -74.0140], [40.7100, -74.0150], [40.7560, -74.0040], [40.8500, -73.9450], [40.8730, -73.9260], [40.8650, -73.9130], [40.8340, -73.9350], [40.7960, -73.9300], [40.7440, -73.9720], [40.7120, -73.9780], [40.7060, -74.0020]], c: 'gold', label: 'Manhattan (present shore, simplified)' },
       { mark: BOWLING, label: 'Meeting place by later tradition' }] },

{ date: '1630-07-12', t: 'Pavonia, across the river', k: 'people', at: PAULUS, wiki: 'Pavonia, New Netherland', span: 12,
  d: 'Michael Pauw of Amsterdam gets a patent for the Hudson’s west bank and makes deals with Lenape in July and November 1630. His agent sets up a post and ferry at Paulus Hook; enslaved Africans work the plantation. He later sells back to the Company.',
  src: [WS('Pavonia, New Netherland'), WS('Communipaw')],
  fx: [{ zone: [40.7200, -74.0450, 1.4], c: 'gold', label: 'Pavonia' }, { path: [PAULUS, [40.7100, -74.0250], [40.7060, -74.0165]], c: 'white', dash: 1, label: 'Ferry to New Amsterdam' }, { mark: COMMUNIPAW, label: 'Communipaw' }] },

{ date: '1639-06-16', t: 'Bronck’s farm on the mainland', k: 'people', at: [40.8036, -73.9258], lm: 'Bronck’s farm', until: 1700, wiki: 'Jonas Bronck', span: 12,
  d: 'The ship Fire of Troy is seen in the harbour on 16 June 1639. Its passenger Jonas Bronck farms some 274 hectares on the mainland, giving his name to the Bronx River and the Bronx. His friend Jochem Kuyter settles at Harlem.',
  src: [WS('Jonas Bronck'), WS('Jochem Pietersen Kuyter')],
  fx: [{ zone: [40.8060, -73.9220, 0.95], c: 'gold', label: 'Bronck’s land (extent approximate)' }, { mark: [40.8130, -73.9360], label: 'Kuyter’s farm, Zedendaal' }] },

{ date: '1641', t: 'Raids on Staten Island', k: 'battle', war: 1, g: KIEFT, at: [40.6051, -74.0600], wiki: 'David Pietersz. de Vries', span: 24,
  d: 'Director Willem Kieft demands tribute from the Lenape. Blaming Raritans for stolen pigs, he sends soldiers to Staten Island, where they kill several; Raritans burn David de Vries’s farm there and kill four men. In August a Wecquaesgeek man kills Claes Swits at Turtle Bay.',
  src: [WS("Kieft's War"), WS('David Pietersz. de Vries'), WS('Staten Island')],
  fx: [{ arrow: [[40.7000, -74.0210], [40.6600, -74.0500], [40.6250, -74.0640]], c: 'red', label: 'Kieft’s soldiers' }, { zone: [40.6000, -74.0800, 1.8], c: 'red', label: 'De Vries’s farm and Raritan village (sites approximate)' },
       { mark: [40.7542, -73.9703], label: 'Turtle Bay: Claes Swits killed' }] },

{ date: '1643-02-25', t: 'The massacre at Pavonia', k: 'battle', war: 1, major: 1, g: KIEFT, at: COMMUNIPAW, wiki: "Kieft's War", nophoto: 1, span: 9,
  d: 'Wecquaesgeek and Tappan people, fleeing attacks from the north, camp near the Dutch for safety. On the night of 25 February 1643, against his councillors’ advice, Kieft sends 129 soldiers to Communipaw. They kill about 120 people, women and children among them.',
  src: [WS("Kieft's War"), WS('Pavonia, New Netherland')],
  fx: [{ arrow: [[40.7030, -74.0185], [40.7020, -74.0350], [40.7100, -74.0590]], c: 'red', label: 'Soldiers from Fort Amsterdam' }, { zone: [40.7110, -74.0610, 0.6], c: 'red', label: 'The refugees’ camp (about here)' }] },

{ date: '1643-02-25', t: 'Killings at Corlears Hook', k: 'battle', war: 1, g: KIEFT, at: CORLEARS, lm: 'Corlears Hook', wiki: 'Willem Kieft', span: 6,
  d: 'The same night another party attacks a second refugee camp on Manhattan’s East River shore and kills about 40. The two massacres unite the peoples around the harbour: in late 1643 some 1,500 fighters burn outlying farms, and settlers crowd into New Amsterdam.',
  src: [WS("Kieft's War"), WS('Jonas Bronck')],
  fx: [{ arrow: [[40.7060, -74.0110], [40.7110, -73.9980], [40.7125, -73.9845]], c: 'red', label: 'Armed colonists from the town' }, { zone: [40.7128, -73.9812, 0.3], c: 'red', label: 'Camp at Corlears Hook (about here)' }] },

{ date: '1643-08', t: 'Anne Hutchinson’s household killed', k: 'battle', war: 1, g: KIEFT, at: [40.8870, -73.8145], wiki: 'Anne Hutchinson', span: 16,
  d: 'Anne Hutchinson, banished from Massachusetts for her religious teaching, had settled in 1642 near the river now named after her. Siwanoy fighters kill her, six of her children and others in August 1643; a daughter of nine, Susanna, is taken captive.',
  src: [WS('Anne Hutchinson'), WS('Pelham Bay Park')],
  fx: [{ zone: [40.8870, -73.8145, 0.7], c: 'red', label: 'The Hutchinson farm (exact site unknown)' }, { zone: [40.8060, -73.9220, 0.8], c: 'orange', label: 'Bronck’s land' }] },

{ date: '1644-02', t: 'Land for the “half-free”', k: 'people', at: BLACKS, wiki: 'Land of the Blacks (Manhattan)', span: 7,
  d: 'In February 1644 eleven African men petition for freedom after 18 or 19 years’ service. Kieft grants them and their wives “half-freedom” and farmland north of the town, a buffer in his war; their children stay enslaved. About 30 African-owned farms follow.',
  src: [MAAP_LAND, WS('Land of the Blacks (Manhattan)'), WS('History of slavery in New York (state)')],
  fx: [{ zone: [40.7254, -73.9968, 0.9], c: 'green', label: 'Farms of free and half-free Africans' }, { mark: WASH_SQ, label: 'Washington Square today' }, { path: [[40.7090, -74.0110], [40.7135, -73.9985], [40.7230, -73.9935], [40.7290, -73.9910]], c: 'white', dash: 1, label: 'The old Lenape path, later the Bowery' }] },

{ date: '1645-08', t: 'Peace after Kieft’s War', k: 'crown', g: KIEFT, at: FORT, wiki: 'Wecquaesgeek', span: 30,
  d: 'A truce, brokered in part by the Hackensack leader Oratam, ends the war in August 1645. More than 1,600 Native people have been killed. The Company recalls Kieft; he drowns in a shipwreck off Wales in 1647.',
  src: [WS("Kieft's War"), WS('Pavonia, New Netherland')],
  fx: [{ zone: [40.7042, -74.0137, 0.3], c: 'gold', label: 'Fort Amsterdam' }, { arrow: [[40.8800, -74.0450], [40.8000, -74.0400], [40.7100, -74.0220]], c: 'green', label: 'Oratam of the Hackensack' },
       { arrow: [[40.8700, -73.9100], [40.8000, -73.9500], [40.7100, -74.0100]], c: 'green', label: 'Wecquaesgeek and their allies' }] },

{ date: '1645-12-19', t: 'Lady Moody’s Gravesend', k: 'people', at: GRAVESEND, lm: 'Gravesend', wiki: 'Deborah Moody', nophoto: 1, span: 12,
  d: 'Deborah, Lady Moody, an Anabaptist driven out of Massachusetts, receives a patent for Gravesend on 19 December 1645, two years after settling there. It allows freedom of worship. The town square of her plan can still be read in the streets.',
  src: [WS('Deborah Moody'), WS('Gravesend, Brooklyn')],
  fx: [{ zone: [40.5960, -73.9740, 0.5], c: 'gold', label: 'Gravesend: the town square' }, { zone: [40.5930, -73.9760, 2.0], c: 'green', label: 'Land of the patent (approximate)' }] },

{ date: '1646', t: 'Breuckelen, across the East River', k: 'people', at: BREUCKELEN, lm: 'Breuckelen', until: 1700, wiki: 'Sarah Rapelje', span: 8,
  d: 'The Company charters the village of Breuckelen in 1646, near today’s Fulton and Hoyt streets, naming it after a town near Utrecht. Walloon families such as the Rapeljes already farm at Wallabout Bay, and boats can be hired to Manhattan by 1642.',
  src: [WS('Brooklyn'), WS('Joris Jansen Rapelje'), WS('Fulton Ferry, Brooklyn')],
  fx: [{ zone: [40.6900, -73.9860, 0.45], c: 'gold', label: 'Breuckelen' }, { zone: [40.6980, -73.9720, 0.6], c: 'green', label: 'Rapelje’s farm at the Wallabout' }, { path: [FERRY, [40.7055, -73.9985], [40.7075, -74.0018]], c: 'white', dash: 1, label: 'The ferry' }] },

{ date: '1647-05-11', t: 'Stuyvesant takes charge', k: 'crown', at: FORT, wiki: 'Peter Stuyvesant', span: 6,
  d: 'Peter Stuyvesant lands on 11 May 1647 as director-general. He rules strictly, calls an advisory board of Nine Men that September, and stays 17 years. In 1651 he buys a farm, or bouwerie, north of the town: the origin of the Bowery.',
  src: [WS('Peter Stuyvesant'), WS('Bergen, New Netherland'), WS('Stuyvesant Farm')],
  fx: [{ arrow: NARROWS.concat(TO_FORT), c: 'orange', label: 'From Amsterdam by way of Curaçao' }, { zone: [40.7042, -74.0137, 0.13], c: 'gold', label: 'Fort Amsterdam' }, { zone: [40.7304, -73.9871, 0.6], c: 'green', label: 'Stuyvesant’s bouwerie, 1651' }] },

{ date: '1652', t: 'Farm villages on Long Island', k: 'people', at: NEWTOWN, wiki: 'Elmhurst, Queens', nophoto: 1, span: 24,
  d: 'In 1652 English Puritans found Middelburgh, later Newtown and now Elmhurst; Dutch settlers begin New Utrecht; and Midwout, or Flatbush, has its town patent. Jamaica follows in 1656 and Bushwick in 1661. These villages shape Brooklyn and Queens for two centuries.',
  src: [WS('Elmhurst, Queens'), WS('New Utrecht, Brooklyn'), WS('Flatbush'), WS('Jamaica, Queens'), WS('Bushwick, Brooklyn')],
  fx: [{ zone: [40.7400, -73.8800, 0.6], c: 'gold', label: 'Middelburgh (Newtown), 1652' }, { zone: [40.6081, -74.0004, 0.5], c: 'orange', label: 'New Utrecht, 1652' }, { zone: [40.6501, -73.9590, 0.5], c: 'orange', label: 'Midwout (Flatbush), by 1652' },
       { mark: JAMAICA, label: 'Jamaica, 1656' }, { mark: [40.7130, -73.9400], label: 'Boswijck (Bushwick), 1661' }] },

{ date: '1653-02-02', t: 'New Amsterdam becomes a city', k: 'civic', major: 1, at: STADT, lm: 'Stadt Huys', until: 1699, wiki: 'New Amsterdam', span: 4,
  d: 'On 2 February 1653 New Amsterdam receives municipal rights. Stuyvesant tells the new magistrates that his own authority is undiminished. The town has a city hall, the Stadt Huys, on the waterfront; by 1655 about 1,500 people live here.',
  src: [WS('New Amsterdam'), WS('Peter Stuyvesant'), ['New Amsterdam records — NYC Municipal Archives', 'https://www.archives.nyc/newamsterdam']],
  fx: [{ zone: [40.7050, -74.0110, 0.42], c: 'gold', label: 'The city of New Amsterdam' }, { mark: STADT, label: 'Stadt Huys (city hall)' }, { mark: FORT, label: 'Fort Amsterdam' }] },

{ y: 1653.5, disp: '1653', t: 'A wall across the island', k: 'fort', at: [40.7067, -74.0098], wiki: 'Wall Street', nophoto: 1, span: 4,
  d: 'Fearing an English attack by land from New England, Stuyvesant orders a ditch and palisade from river to river: 2,340 feet long and 9 feet high. Colonists and enslaved Africans build it. No attack comes. It stands until 1699 and leaves Wall Street its name.',
  src: [WS('Wall Street')],
  fx: [{ path: WALL, c: 'gold', label: 'The wall of 1653' }, { arrow: [[40.7300, -73.9880], [40.7180, -73.9970], [40.7090, -74.0080]], c: 'red', label: 'The feared English attack' }] },

{ date: '1654-09', t: 'The first Jewish community', k: 'temple', at: [40.7043, -74.0110], wiki: 'Asser Levy', nophoto: 1, span: 6,
  d: 'Twenty-three Jewish refugees from Recife in Brazil land in September 1654. Stuyvesant asks to send them away; the Company tells him to let them stay. Shearith Israel dates from this year. Asser Levy fights for the right to stand guard and be a burgher.',
  src: [WS('Congregation Shearith Israel'), WS('Asser Levy'), WS('First Shearith Israel Graveyard')],
  fx: [{ arrow: NARROWS.concat(TO_FORT), c: 'blue', label: 'Refugees from Recife, Brazil' }, { mark: [40.7043, -74.0110], label: 'Mill Street: synagogue of 1730' }, { mark: [40.7125, -73.9983], label: 'Graveyard at Chatham Square, from 1683' }] },

{ date: '1655-09-15', t: 'Munsee canoes at New Amsterdam', k: 'battle', war: 1, g: PEACH, at: [40.7025, -74.0135], wiki: 'Peach War', nophoto: 1, span: 8,
  d: 'While Stuyvesant seizes New Sweden, about 500 Munsee land from 64 canoes at dawn, perhaps angered by the killing of a woman picking peaches. They search houses, then agree to leave. An arrow wounds a colonist, the guard fires, and three die on each side.',
  src: [WS('Peach War')],
  fx: [{ arrow: [[40.7900, -73.9950], [40.7400, -74.0170], [40.7060, -74.0200]], c: 'red', label: '64 canoes (route approximate)' }, { zone: [40.7050, -74.0115, 0.4], c: 'red', label: 'New Amsterdam occupied for a day' }] },

{ date: '1655-09-15', disp: 'September 1655', t: 'Pavonia and Staten Island raided', k: 'battle', war: 1, g: PEACH, at: [40.7180, -74.0400], wiki: 'Communipaw', span: 26,
  d: 'The Munsee cross to Pavonia and Staten Island. Stuyvesant counts 40 settlers killed, 100 taken captive and 28 farms destroyed. Captives held at Paulus Hook are exchanged for powder, guns and cloth from October. Outlying farms lie abandoned.',
  src: [WS('Peach War'), WS('Pavonia, New Netherland')],
  fx: [{ arrow: [[40.7050, -74.0200], [40.7120, -74.0320]], c: 'red', label: 'To Pavonia' }, { arrow: [[40.6950, -74.0280], [40.6600, -74.0500], [40.6200, -74.0650]], c: 'red', label: 'To Staten Island' },
       { zone: [40.7200, -74.0480, 1.2], c: 'red', label: 'Pavonia burnt' }, { zone: [40.6000, -74.0850, 1.6], c: 'red', label: 'Staten Island colony destroyed' }, { mark: PAULUS, label: 'Paulus Hook: captives exchanged' }] },

{ date: '1657-12-27', t: 'The Flushing Remonstrance', k: 'people', major: 1, at: FLUSHING, lm: 'Flushing', wiki: 'Flushing Remonstrance', span: 14,
  d: 'Thirty Flushing residents, none a Quaker, sign a protest on 27 December 1657 against Stuyvesant’s ban on Quaker worship. He jails their leaders. In 1662 he banishes John Bowne for hosting meetings; Bowne appeals in Amsterdam, and the Company orders tolerance in 1663.',
  src: [WS('Flushing Remonstrance'), WS('John Bowne'), SSRC, LPC_BOWNE, ['Flushing Remonstrance (text) — Wikisource', 'https://en.wikisource.org/wiki/Flushing_Remonstrance']],
  fx: [{ zone: [40.7640, -73.8280, 0.6], c: 'gold', label: 'Vlissingen (Flushing)' }, { mark: BOWNE, label: 'John Bowne’s house, about 1661' },
       { path: [FLUSHING, [40.7480, -73.8700], [40.7200, -73.9500], [40.7029, -73.9946]], c: 'white', dash: 1, label: 'The petition goes to New Amsterdam (route approximate)' }] },

{ date: '1658', t: 'Nieuw Haarlem', k: 'people', at: HARLEM, lm: 'Harlem', wiki: 'Harlem', nophoto: 1, span: 14,
  d: 'Stuyvesant’s government organises a farming village on the flat land by the Harlem River in 1658 and incorporates it in 1660 as Nieuw Haarlem. Earlier farms here had been destroyed in the wars. The Lenape trail to the south is rebuilt as a road.',
  src: [WS('Harlem'), WS('History of Harlem')],
  fx: [{ zone: [40.8000, -73.9400, 0.8], c: 'gold', label: 'Nieuw Haarlem' }, { path: [[40.7090, -74.0110], [40.7230, -73.9935], [40.7500, -73.9780], [40.7850, -73.9510], HARLEM], c: 'white', dash: 1, label: 'Road to New Amsterdam (approximate)' }] },

{ date: '1660', t: 'Cortelyou maps the town', k: 'civic', at: [40.7050, -74.0110], wiki: 'Castello Plan', span: 3,
  d: 'The surveyor Jacques Cortelyou draws New Amsterdam in 1660, with the fort, wall and canal. His original is lost; a copy sold to Cosimo de’ Medici turns up near Florence in 1900 as the Castello Plan. Most of these streets survive.',
  src: [WS('Castello Plan'), WS('New Amsterdam'), WS('Broad Street (Manhattan)')],
  fx: [{ path: WALL, c: 'gold', label: 'The wall' }, { path: [[40.7030, -74.0112], [40.7045, -74.0115], [40.7060, -74.0110]], c: 'blue', label: 'The Heere Gracht (Broad Street canal)' }, { mark: FORT, label: 'Fort Amsterdam' }, { mark: STADT, label: 'Stadt Huys' }] },

{ date: '1660', t: 'Bergen, a palisaded village', k: 'people', at: BERGEN, lm: 'Bergen', wiki: 'Bergen, New Netherland', span: 12,
  d: 'Having bought the peninsula again from the Lenape in 1658, Stuyvesant lets settlers return if they live together. Cortelyou lays out Bergen, 800 feet square inside a palisade. Its court of September 1661 makes it New Jersey’s oldest municipality; Bergen Square keeps the plan.',
  src: [WS('Bergen, New Netherland'), WS('Peach War')],
  fx: [{ zone: [40.7293, -74.0657, 0.3], c: 'gold', label: 'Bergen village' }, { path: [BERGEN, COMMUNIPAW, [40.7030, -74.0420], [40.7030, -74.0180]], c: 'white', dash: 1, label: 'Road and ferry to Manhattan, 1661' }] },

{ date: '1664-08-27', t: 'English frigates in Gravesend Bay', k: 'battle', g: TAKEOVER, at: [40.5900, -74.0060], wiki: 'Richard Nicolls', nophoto: 1, span: 30,
  d: 'Charles II grants his brother James, Duke of York, a territory that includes New Netherland. Colonel Richard Nicolls brings four warships and about 300 soldiers; some accounts say 450. English towns on Long Island send militia, and the force moves on Breuckelen.',
  src: [WS('Conquest of New Netherland'), NYC_ARCH, WS('Peter Stuyvesant')],
  fx: [{ arrow: BAY_TO_GRAVESEND.concat([[40.5900, -74.0080]]), c: 'red', label: 'Nicolls’s four ships' }, { arrow: [[40.6000, -73.9950], [40.6500, -73.9700], [40.6950, -73.9900]], c: 'red', label: 'Troops and militia to Breuckelen' }, { mark: GRAVESEND, label: 'Gravesend' }] },

{ date: '1664-09-04', t: 'The town will not fight', k: 'crown', g: TAKEOVER, at: FORT, wiki: 'Conquest of New Netherland', span: 8,
  d: 'English ships move close to the fort on 4 September. Stuyvesant, short of powder, wants to resist, but 93 leading citizens, his own son among them, ask him to yield. Nicolls promises to leave property, inheritance law and worship alone.',
  src: [WS('Conquest of New Netherland')],
  fx: [{ arrow: [[40.6400, -74.0480], [40.6800, -74.0300], [40.7000, -74.0190]], c: 'red', label: 'English ships' }, { zone: [40.7042, -74.0137, 0.13], c: 'orange', label: 'Fort Amsterdam' }, { mark: FERRY, label: 'English troops at the ferry' }] },

{ date: '1664-09-08', t: 'New Amsterdam becomes New York', k: 'crown', major: 1, g: TAKEOVER, at: FORT, wiki: 'Articles of Surrender of New Netherland', whole: 1,
  d: 'The articles are agreed at Stuyvesant’s farm and signed on 6 September 1664. On the 8th (29 August Old Style) the Dutch garrison marches down Beaver Street to its ship and Nicolls takes over. The town becomes New York, the fort Fort James.',
  src: [WS('Conquest of New Netherland'), WS('Peter Stuyvesant'), WS('Fort George (New York)')],
  fx: [{ mark: [40.7304, -73.9871], label: 'Stuyvesant’s farm: terms agreed' }, { zone: [40.7050, -74.0110, 0.45], c: 'red', label: 'New York' }, { arrow: [[40.7000, -74.0200], [40.6550, -74.0480], [40.6060, -74.0450], [40.5000, -73.9900]], c: 'orange', label: 'The garrison sails for Holland' }] },

{ date: '1666-05', t: 'Puritans found Newark', k: 'people', at: NEWARK, lm: 'Newark', wiki: 'Robert Treat', span: 20,
  d: 'Robert Treat leads settlers from New Haven, unhappy at joining Connecticut, to the Passaic River in May 1666. They plan a town run by their church; the land is bought from the Lenape in July 1667. Newark is now New Jersey’s largest city.',
  src: [WS('Robert Treat'), WS('Newark, New Jersey'), POP_NJ],
  fx: [{ arrow: [[40.5200, -74.0150]].concat(NEWARK_BAY, [[40.7330, -74.1520]]), c: 'blue', label: 'From Connecticut by sea (approximate)' }, { zone: [40.7389, -74.1696, 0.9], c: 'gold', label: 'Newark' }] },

{ date: '1673-08-09', t: 'A Dutch fleet retakes New York', k: 'battle', war: 1, g: ORANGE, at: FORT, wiki: 'Reconquest of New Netherland', span: 14,
  d: 'A Dutch fleet of 21 ships under Evertsen and Binckes anchors off Staten Island while Governor Lovelace is away. On 9 August 1673 (30 July Old Style) it trades fire with Fort James and lands 600 men by Broadway. Captain Manning surrenders.',
  src: [WS('Reconquest of New Netherland'), WS('Francis Lovelace')],
  fx: [{ arrow: NARROWS.concat([[40.6900, -74.0330], [40.7060, -74.0200]]), c: 'orange', label: 'Evertsen and Binckes: 21 ships' }, { arrow: [[40.7130, -74.0175], [40.7110, -74.0110], [40.7075, -74.0125], FORT], c: 'red', label: '600 men march down Broadway' }, { zone: [40.7042, -74.0137, 0.15], c: 'red', label: 'Fort James' }] },

{ date: '1674-11-10', t: 'New Orange handed back', k: 'crown', g: ORANGE, at: FORT, wiki: 'Anthony Colve', span: 6,
  d: 'For fifteen months the town is New Orange and the fort Willem Hendrick. Governor Anthony Colve strengthens the wall against New England. The Treaty of Westminster trades the colony for Suriname, and Edmund Andros takes over for the Duke of York on 10 November 1674.',
  src: [WS('Reconquest of New Netherland'), ARCH_WALL, WS('Wall Street')],
  fx: [{ path: WALL, c: 'orange', label: 'The wall, rebuilt by Colve' }, { zone: [40.7042, -74.0137, 0.15], c: 'gold', label: 'Fort Willem Hendrick' }, { zone: [40.7050, -74.0110, 0.45], c: 'orange', label: 'New Orange' }] },

{ date: '1676', t: 'The canal becomes Broad Street', k: 'road', at: [40.7050, -74.0116], wiki: 'Broad Street (Manhattan)', nophoto: 1, span: 3,
  d: 'The Heere Gracht, a tidal inlet the Dutch had made into a canal, is filled in 1676: market sellers left it littered, and few boats were still small enough to use it. The new Broad Street runs from the shore towards the wall.',
  src: [WS('Broad Street (Manhattan)')],
  fx: [{ path: [[40.7030, -74.0112], [40.7045, -74.0115], [40.7060, -74.0110]], c: 'blue', label: 'The canal, filled 1676' }, { road: '^Broad Street$', c: 'gold', label: 'Broad Street' }] },

{ date: '1686-04', t: 'Dongan’s city charter', k: 'civic', at: STADT, wiki: 'Thomas Dongan, 2nd Earl of Limerick', span: 6,
  d: 'Governor Thomas Dongan calls New York’s first elected assembly in October 1683; that November the province is divided into counties, among them Kings, Queens and Richmond. In spring 1686 he grants the city a charter, about three months before Albany’s.',
  src: [WS('Thomas Dongan, 2nd Earl of Limerick'), WS('Province of New York'), WS('Dongan Charter'), WS('Staten Island')],
  fx: [{ mark: STADT, label: 'Stadt Huys' }, { mark: FORT, label: 'Fort James: the assembly of 1683' }, { path: WALL, c: 'gold', label: 'The built-up city ends at the wall' }] },

{ date: '1689-05-31', t: 'The militia takes the fort', k: 'battle', g: LEISLER, at: FORT, wiki: "Leisler's Rebellion", span: 4,
  d: 'News arrives that William and Mary have replaced James II. After Lieutenant Governor Nicholson says he would rather see the town on fire than be commanded, the militia occupies Fort James. Next day the captains call on Jacob Leisler, a German-born merchant, to take command.',
  src: [WS("Leisler's Rebellion")],
  fx: [{ arrow: [[40.7080, -74.0095], [40.7060, -74.0125], FORT], c: 'orange', label: 'The city militia' }, { zone: [40.7042, -74.0137, 0.15], c: 'red', label: 'Fort James seized' }] },

{ date: '1689-12', t: 'Leisler rules New York', k: 'crown', g: LEISLER, at: FORT, wiki: 'Jacob Leisler', span: 8,
  d: 'In December 1689 Leisler takes a royal letter addressed to Nicholson, or whoever is in charge, as his authority and calls himself lieutenant governor. Artisans and small traders support him; great merchants do not. His expedition against French Canada in 1690 fails.',
  src: [WS("Leisler's Rebellion"), WS('Jacob Leisler')],
  fx: [{ zone: [40.7042, -74.0137, 0.15], c: 'gold', label: 'Leisler’s seat' }, { arrow: [[40.7100, -74.0170], [40.8000, -73.9850], [40.9200, -73.9150]], c: 'orange', label: 'Militia up the Hudson to Albany' }] },

{ date: '1691-05-16', t: 'Leisler is hanged', k: 'battle', g: LEISLER, at: [40.7112, -74.0048], wiki: 'Henry Sloughter', span: 6,
  d: 'English troops besiege the fort until Governor Henry Sloughter arrives on 19 March 1691 and Leisler gives up. Tried for treason, he and his son-in-law Jacob Milborne are hanged on 16 May near today’s Park Row. The quarrel divides city politics; Parliament later clears them.',
  src: [ARCH_LEISLER, WS("Leisler's Rebellion"), WS('Jacob Leisler')],
  fx: [{ arrow: NARROWS.concat(TO_FORT), c: 'red', label: 'Ingoldesby’s troops, then Sloughter' }, { zone: [40.7042, -74.0137, 0.2], c: 'red', label: 'The fort besieged, early 1691' }, { mark: [40.7112, -74.0048], label: 'The gallows (about here)' }] },

{ date: '1693', t: 'The King’s Bridge', k: 'road', at: KINGSBRIDGE, lm: 'King’s Bridge', wiki: 'Marble Hill, Manhattan', nophoto: 1, span: 10,
  d: 'The merchant Frederick Philipse builds a toll bridge over Spuyten Duyvil Creek in 1693, joining Manhattan to the mainland. Roads to Albany and Boston cross it. Farmers tired of the toll get a free bridge nearby on 1 January 1759.',
  src: [WS('Marble Hill, Manhattan'), WS('Spuyten Duyvil Creek')],
  fx: [{ zone: [40.8765, -73.9105, 0.25], c: 'gold', label: 'King’s Bridge' }, { path: [[40.7500, -73.9790], [40.8000, -73.9500], [40.8344, -73.9400], [40.8620, -73.9270], KINGSBRIDGE, [40.8950, -73.8960]], c: 'white', dash: 1, label: 'The Kingsbridge road (approximate)' }] },

{ date: '1697-05-06', t: 'Trinity Church chartered', k: 'temple', at: TRINITY, lm: 'Trinity Church', wiki: 'Trinity Church (Manhattan)', nophoto: 1, span: 6,
  d: 'The Anglican parish gets its royal charter on 6 May 1697; the first church opens in 1698 at Broadway and Wall Street. Captain Kidd lends tackle to hoist the stones. In 1705 Queen Anne’s grant raises its land to 215 acres.',
  src: [WS('Trinity Church (Manhattan)'), WS('William Kidd')],
  fx: [{ mark: TRINITY, label: 'Trinity Church' }, { poly: [[40.7120, -74.0100], [40.7135, -74.0155], [40.7280, -74.0105], [40.7300, -74.0060], [40.7200, -74.0060]], c: 'green', label: 'The church farm, 1705 (approximate)' }] },

{ date: '1699', t: 'A new City Hall', k: 'civic', at: CITY_HALL, lm: 'City Hall', until: 1812, wiki: 'Federal Hall', nophoto: 1, span: 4,
  d: 'The wall comes down in 1699 and its stones go into a new City Hall on Wall Street, finished in 1703. It holds courts, a debtors’ prison and later a library. After independence the same building becomes Federal Hall.',
  src: [WS('Federal Hall'), ARCH_WALL, WS('Wall Street')],
  fx: [{ mark: CITY_HALL, label: 'City Hall, 1699–1703' }, { path: WALL, c: 'white', dash: 1, label: 'Line of the wall, demolished' }, { mark: STADT, label: 'The old Stadt Huys' }] },

{ date: '1711-12-13', t: 'The slave market on Wall Street', k: 'people', major: 1, at: MARKET, wiki: 'History of slavery in New York (state)', nophoto: 1, span: 4,
  d: 'On 13 December 1711 the Common Council makes the market house at the foot of Wall Street the place to buy, sell and hire enslaved Africans and Native people. It runs until 1762. In 1703 some 42% of the city’s households held slaves.',
  src: [MAAP, WS('Wall Street'), WS('History of slavery in New York (state)')],
  fx: [{ zone: [40.7056, -74.0078, 0.12], c: 'red', label: 'The slave market, 1711–62' }, { arrow: NARROWS.concat([[40.6880, -74.0270], [40.6990, -74.0120], [40.7040, -74.0058]]), c: 'purple', label: 'Slave ships from Africa and the Caribbean' }] },

{ date: '1712-04-06', t: 'The slave revolt of 1712', k: 'battle', war: 1, g: REVOLT, at: [40.7098, -74.0093], wiki: 'New York Slave Revolt of 1712', span: 4,
  d: 'On the night of 6 April 1712 more than 20 enslaved people set fire to a building on Maiden Lane and attack those who come to put it out. Eight or nine white residents die; 21 to 23 Black people are executed. Slave laws tighten.',
  src: [MAAP_1712, WS('New York Slave Revolt of 1712')],
  fx: [{ zone: [40.7098, -74.0093, 0.2], c: 'red', label: 'Maiden Lane near Broadway' }, { arrow: [[40.7050, -74.0130], [40.7075, -74.0118], [40.7095, -74.0100]], c: 'orange', label: 'Soldiers and militia' }, { mark: MARKET, label: 'The slave market' }] },

{ y: 1712.6, disp: 'c. 1712', t: 'The African burial ground', k: 'people', at: BURIAL, lm: 'African Burial Ground', wiki: 'African Burial Ground National Monument', nophoto: 1, span: 5,
  d: 'Trinity bars Africans from its churchyard in 1697. They bury their dead outside the town, in ground first recorded about 1712 though perhaps used from the 1630s; about 15,000 people may lie there. Builders find it in 1991 and 419 burials are recovered.',
  src: [NPS_AFBG, WS('African Burial Ground National Monument')],
  fx: [{ zone: [40.7144, -74.0044, 0.17], c: 'purple', label: 'The burial ground, about 6 acres' }, { mark: TRINITY, label: 'Trinity churchyard' }, { mark: COLLECT, label: 'Collect Pond' }] },

{ date: '1735-08-04', t: 'Zenger’s trial', k: 'civic', major: 1, at: CITY_HALL, wiki: 'John Peter Zenger', span: 4,
  d: 'John Peter Zenger, whose Weekly Journal attacks Governor Cosby, is jailed for libel in 1734. At City Hall on 4 August 1735 Andrew Hamilton of Philadelphia argues that truth is a defence. The jury acquits (on the 5th, some say), a landmark for press freedom.',
  src: [NPS_ZENGER, WS('John Peter Zenger'), WS('William Cosby')],
  fx: [{ mark: CITY_HALL, label: 'City Hall: jail and court' }, { mark: FORT, label: 'The governor’s house in Fort George' }] },

{ date: '1741-03-18', t: 'Fire in the fort', k: 'disaster', g: REVOLT, at: FORT, wiki: 'Fort George (New York)', nophoto: 1, span: 4,
  d: 'The governor’s house in Fort George burns on 18 March 1741, with the chapel. A dozen more fires follow within weeks. On 6 April, after four in a day, a crowd seizes an enslaved man, Cuffee, and within days about 100 enslaved people are jailed.',
  src: [WS('New York Conspiracy of 1741')],
  fx: [{ zone: [40.7042, -74.0137, 0.17], c: 'red', label: 'Fort George burns' }, { zone: [40.7070, -74.0095, 0.5], c: 'orange', label: 'Thirteen fires, March and April' }] },

{ date: '1741-05-11', t: 'The “conspiracy” trials', k: 'people', g: REVOLT, at: CITY_HALL, wiki: 'New York Conspiracy of 1741', nophoto: 1, span: 6,
  d: 'On a servant’s changing testimony, judges find a plot to burn the city. From May to August 1741, 30 Black men and four white people are executed, 13 at the stake; some 70 Black people are deported. Historians still dispute whether any plot existed.',
  src: [MAAP_1741, WS('New York Conspiracy of 1741')],
  fx: [{ mark: CITY_HALL, label: 'City Hall: the trials' }, { zone: [40.7070, -74.0095, 0.5], c: 'red', label: 'The city in 1741: one person in five enslaved' }] },

{ date: '1754-10-31', t: 'King’s College founded', k: 'edu', at: TRINITY, wiki: 'Columbia University', nophoto: 1, span: 5,
  d: 'Eight students begin lessons beside Trinity Church in July 1754; George II’s charter for King’s College follows on 31 October. It later builds near today’s Park Place and in 1784 reopens as Columbia. The New York Society Library is also founded in 1754.',
  src: [WS('Columbia University'), WS('Trinity Church (Manhattan)'), WS('New York Society Library')],
  fx: [{ mark: TRINITY, label: 'First classes, by Trinity Church' }, { zone: [40.7135, -74.0100, 0.15], c: 'gold', label: 'The college building, near Park Place' }, { mark: CITY_HALL, label: 'City Hall: the Society Library' }] },

{ date: '1755', t: 'America’s first steam engine', k: 'industry', at: [40.7786, -74.1275], wiki: 'Schuyler Copper Mine', span: 20,
  d: 'The Schuyler family’s copper mine above the Passaic, open since the 1710s, keeps flooding. An engine ordered from the Hornblowers of Cornwall arrives in 1753 and starts pumping in 1755: the first steam engine assembled in America.',
  src: [WS('Schuyler Copper Mine'), ASME],
  fx: [{ zone: [40.7786, -74.1275, 0.6], c: 'gold', label: 'Schuyler copper mine' }, { arrow: NARROWS.slice(0, 2).concat(NEWARK_BAY), c: 'white', label: 'Engine parts from Cornwall (route approximate)' }] },

{ date: '1765-10-07', t: 'The Stamp Act Congress', k: 'civic', g: LIBERTY, at: CITY_HALL, wiki: 'Stamp Act Congress', span: 6,
  d: 'Delegates from nine colonies meet at City Hall from 7 to 25 October 1765, the first joint answer to a British tax. Their Declaration of Rights and Grievances says only colonial assemblies may tax colonists. Merchants agree on the 31st to boycott English goods.',
  src: [WS('Stamp Act Congress'), WS('Stamp Act 1765'), WS('Federal Hall')],
  fx: [{ mark: CITY_HALL, label: 'City Hall: the congress' }, { mark: FORT, label: 'Fort George: the stamped paper' }] },

{ date: '1765-11-01', t: 'Riot against the stamps', k: 'battle', war: 1, g: LIBERTY, at: BOWLING, wiki: 'Cadwallader Colden', span: 4,
  d: 'On the day the Stamp Act takes effect, a crowd parades an effigy of acting governor Cadwallader Colden to Fort George, where the stamps are held. They smash his coach and burn it on Bowling Green. Parliament repeals the act in March 1766.',
  src: [WS('Cadwallader Colden'), WS('Stamp Act 1765'), WS('City Hall Park')],
  fx: [{ arrow: [COMMONS, [40.7100, -74.0095], [40.7070, -74.0125], BOWLING], c: 'orange', label: 'The crowd marches down Broadway' }, { zone: [40.7050, -74.0137, 0.12], c: 'red', label: 'Bonfire on Bowling Green' }, { mark: FORT, label: 'Fort George' }] },

{ date: '1766', t: 'St Paul’s Chapel', k: 'temple', at: ST_PAUL, lm: 'St Paul’s Chapel', wiki: "St. Paul's Chapel", span: 5,
  d: 'Trinity parish finishes a chapel in a field on Broadway in 1766, begun two years earlier, for people living far from the main church. It is the tallest building in town. It survives the fire of 1776 and is Manhattan’s oldest church building.',
  src: [WS("St. Paul's Chapel"), LPC_PAUL],
  fx: [{ mark: ST_PAUL, label: 'St Paul’s Chapel' }, { mark: TRINITY, label: 'Trinity Church, the mother church' }] },

{ date: '1770-01-19', t: 'The Battle of Golden Hill', k: 'battle', war: 1, g: LIBERTY, at: GOLDEN, wiki: 'Battle of Golden Hill', span: 4,
  d: 'Soldiers keep cutting down the Liberty Poles set up on the Commons since 1766. On 19 January 1770 Isaac Sears seizes soldiers posting handbills, and a crowd meets redcoats with bayonets on John Street. Several are hurt; whether anyone died is disputed.',
  src: [WS('Battle of Golden Hill'), B1775, WS('City Hall Park')],
  fx: [{ zone: [40.7087, -74.0059, 0.15], c: 'red', label: 'Golden Hill, near John and William streets' }, { arrow: [COMMONS, [40.7110, -74.0060], [40.7092, -74.0060]], c: 'red', label: 'Soldiers from the barracks' }, { mark: COMMONS, label: 'Commons: the Liberty Pole' }] },

{ date: '1774-04-22', t: 'New York’s own tea party', k: 'battle', at: [40.7022, -74.0085], wiki: 'New York Tea Party', span: 26,
  d: 'The Sons of Liberty turn back the tea ship Nancy at Sandy Hook. When the London docks on 22 April 1774, they find 18 chests hidden by Captain Chambers, tip the tea into the harbour and burn the chests.',
  src: [WS('New York Tea Party'), FTM_TEA, ['Association of the Sons of Liberty in New York, 1773 — Avalon Project, Yale', 'https://avalon.law.yale.edu/18th_century/assoc_sons_ny_1773.asp']],
  fx: [{ arrow: NARROWS.concat([[40.6880, -74.0270], [40.7000, -74.0100]]), c: 'red', label: 'The London' }, { zone: [40.7022, -74.0085, 0.2], c: 'red', label: 'Tea thrown into the East River (about here)' }, { mark: FRAUNCES, label: 'Fraunces Tavern: a meeting place' }] },

{ date: '1775-08-23', t: 'HMS Asia fires on the town', k: 'battle', war: 1, g: TO_WAR, at: [40.7025, -74.0155], wiki: 'HMS Asia (1764)', span: 5,
  d: 'After news of Lexington, Isaac Sears’s men seize the arsenal on 23 April 1775. On the night of 23 August patriots, King’s College students among them, haul cannon from the Battery. The warship Asia fires a broadside; a ball goes through Fraunces Tavern’s roof.',
  src: [FTM, WS('Fraunces Tavern'), WS('Isaac Sears'), WS('HMS Asia (1764)')],
  fx: [{ arrow: [[40.6960, -74.0230], [40.7000, -74.0170], FRAUNCES], c: 'red', label: 'Broadside from the Asia' }, { arrow: [[40.7030, -74.0150], [40.7070, -74.0125], COMMONS], c: 'blue', label: 'The cannon hauled away' }, { mark: FRAUNCES, label: 'Fraunces Tavern' }] },

{ date: '1776-04-13', t: 'Washington fortifies the city', k: 'fort', g: TO_WAR, at: BOWLING, wiki: 'New York and New Jersey campaign', nophoto: 1, span: 18,
  d: 'With Boston free, George Washington reaches New York on 13 April 1776 and takes a house facing Bowling Green. His men dig forts in Brooklyn and on Governors Island, and later at the island’s north end. A large British force is coming.',
  src: [WS('Battle of Long Island'), WS('Governors Island'), WS('New York and New Jersey campaign')],
  fx: [{ arrow: [[41.0000, -73.7200], [40.8950, -73.8800], KINGSBRIDGE, [40.8100, -73.9450], [40.7230, -73.9930], BOWLING], c: 'blue', label: 'The army from Boston' }, { mark: FT_PUTNAM, label: 'Fort Putnam' }, { mark: GOVERNORS, label: 'Governors Island battery' },
       { mark: [40.6777, -74.0085], label: 'Fort Defiance, Red Hook (about here)' }, { mark: [40.6985, -73.9945], label: 'Fort Stirling' }, { mark: FT_WASH, label: 'Fort Washington, from June' }] },

{ date: '1776-07-02', t: 'The British on Staten Island', k: 'battle', war: 1, g: TO_WAR, at: SI_LANDING, wiki: 'William Howe, 5th Viscount Howe', span: 34,
  d: 'General William Howe’s ships pass the Narrows on 2 July 1776 and troops land unopposed on Staten Island. His brother Admiral Howe, Clinton and thousands of Hessians follow. By mid-August over 400 ships and 32,000 troops are here.',
  src: [WS('Battle of Long Island'), WS('New York and New Jersey campaign'), WS('Hessian (soldier)')],
  fx: [{ arrow: NARROWS.slice(0, 3).concat([[40.6400, -74.0600]]), c: 'red', label: 'Howe’s fleet from Halifax' }, { zone: [40.6100, -74.1000, 4.0], c: 'red', label: 'British and Hessian camps' }] },

{ date: '1776-07-09', t: 'The king’s statue pulled down', k: 'crown', g: TO_WAR, at: BOWLING, lm: 'Bowling Green', wiki: 'Bowling Green (New York City)', nophoto: 1, span: 4,
  d: 'The Declaration of Independence is read to the troops on the Commons on 9 July 1776. Soldiers and townspeople then rush to Bowling Green and pull down the gilded lead statue of George III, put up in 1770. By tradition it becomes 42,088 musket balls.',
  src: [WS('Bowling Green (New York City)'), WS('Battle of Long Island')],
  fx: [{ arrow: [COMMONS, [40.7100, -74.0095], [40.7070, -74.0125], BOWLING], c: 'blue', label: 'The crowd runs down Broadway' }, { mark: COMMONS, label: 'Commons: the Declaration read' }, { zone: [40.7050, -74.0137, 0.1], c: 'gold', label: 'The statue of George III' }] },

{ date: '1776-08-22', t: 'Landing at Gravesend Bay', k: 'battle', war: 1, g: LONG_ISLAND, at: [40.5963, -74.0010], wiki: 'Hessian (soldier)', span: 22,
  d: 'At 8 a.m. on 22 August 1776, 4,000 British troops land unopposed on Long Island; by noon there are 15,000 with 40 guns. Cornwallis camps at Flatbush. Washington, told of only 8,000 or 9,000, keeps half his army on Manhattan.',
  src: [WS('Battle of Long Island'), ABT_BK],
  fx: [{ arrow: [[40.6050, -74.0620], [40.6000, -74.0400], [40.5950, -74.0060]], c: 'red', label: 'From Staten Island' }, { arrow: [[40.5990, -73.9950], [40.6200, -73.9720], FLATBUSH], c: 'red', label: 'Cornwallis to Flatbush' },
       { path: [[40.6480, -74.0050], BATTLE_HILL, BATTLE_PASS, [40.6740, -73.9450], [40.6790, -73.9100]], c: 'blue', label: 'The American line on Guan Heights' }] },

{ date: '1776-08-27', t: 'Outflanked at Jamaica Pass', k: 'battle', war: 1, major: 1, g: LONG_ISLAND, at: JAMAICA_PASS, wiki: 'Battle of Long Island', span: 18,
  d: 'Howe leads 10,000 men on a night march through Jamaica Pass, watched by five militia officers. At 9 a.m. on 27 August he fires two signal guns behind the American line. Hessians storm Battle Pass and Sullivan’s force collapses. It is the war’s largest battle.',
  src: [WS('Battle of Long Island'), WS('Prospect Park (Brooklyn)'), ABT_BK],
  fx: [{ arrow: [[40.6400, -73.9450], [40.6480, -73.9100], [40.6650, -73.8900], JAMAICA_PASS, [40.6800, -73.9550], [40.6780, -73.9720]], c: 'red', label: 'Howe’s night march' }, { arrow: [FLATBUSH, [40.6590, -73.9620], BATTLE_PASS], c: 'orange', label: 'Hessians at Battle Pass' },
       { arrow: [[40.6250, -74.0200], [40.6450, -74.0080], [40.6560, -73.9950]], c: 'red', label: 'Grant’s attack on the Gowanus road' }, { mark: BATTLE_HILL, label: 'Battle Hill' }] },

{ date: '1776-08-27', t: 'The Marylanders at Gowanus', k: 'battle', war: 1, g: LONG_ISLAND, at: STONE_HOUSE, lm: 'Old Stone House', wiki: 'Maryland 400', span: 6,
  d: 'As Lord Stirling’s men flee over Gowanus Creek, he and some 270 Marylanders charge the British around the Vechte house. Stirling is captured. Tradition says 256 Marylanders died; recent research suggests about a tenth of that. American losses: about 300 dead, over 1,000 captured.',
  src: [WS('Battle of Long Island'), WS('Old Stone House (Brooklyn)'), WS('Maryland 400')],
  fx: [{ arrow: [[40.6650, -73.9920], [40.6700, -73.9880], STONE_HOUSE], c: 'blue', label: 'The Marylanders’ charge' }, { arrow: [[40.6800, -73.9720], [40.6765, -73.9790], STONE_HOUSE], c: 'red', label: 'Cornwallis from the rear' },
       { arrow: [[40.6700, -73.9900], [40.6760, -73.9930], [40.6850, -73.9900]], c: 'white', label: 'Stirling’s men escape over the creek' }, { mark: [40.6890, -73.9930], label: 'Washington watches from Cobble Hill (about here)' }] },

{ date: '1776-08-30', t: 'Escape across the East River', k: 'battle', war: 1, g: LONG_ISLAND, at: FERRY, lm: 'Fulton Ferry', wiki: 'John Glover (general)', span: 7,
  d: 'Trapped on Brooklyn Heights, Washington has every boat gathered. Through the night of 29–30 August 1776 John Glover’s Marblehead men and others row 9,000 troops to Manhattan. Morning fog hides the last boats, and by 7 a.m. all are over without a life lost.',
  src: [WS('Battle of Long Island'), WS('John Glover (general)')],
  fx: [{ zone: [40.6940, -73.9900, 0.8], c: 'blue', label: 'The Brooklyn lines' }, { arrow: [FERRY, [40.7055, -73.9985], [40.7075, -74.0020]], c: 'blue', label: '9,000 men rowed over by night' }, { arrow: [[40.6700, -73.9700], [40.6830, -73.9800]], c: 'red', label: 'Howe’s siege trenches' }] },

{ date: '1776-09-07', t: 'A submarine attacks the flagship', k: 'tech', g: MANHATTAN, at: [40.6850, -74.0260], wiki: 'Turtle (submersible)', nophoto: 1, span: 6,
  d: 'On the night of 7 September 1776 Sergeant Ezra Lee pedals David Bushnell’s one-man Turtle out to HMS Eagle off Governors Island. He cannot fix his mine; it explodes in the river. It is called the first submarine attack; one historian doubts it happened.',
  src: [WS('Turtle (submersible)'), WS("Landing at Kip's Bay")],
  fx: [{ arrow: [[40.7005, -74.0175], [40.6950, -74.0230], [40.6870, -74.0260]], c: 'blue', label: 'The Turtle' }, { zone: [40.6850, -74.0260, 0.2], c: 'red', label: 'HMS Eagle (approximate; some place it off Liberty Island)' }] },

{ date: '1776-09-11', t: 'Peace talks on Staten Island', k: 'crown', g: MANHATTAN, at: CONFERENCE, lm: 'Conference House', wiki: 'Staten Island Peace Conference', span: 16,
  d: 'Benjamin Franklin, John Adams and Edward Rutledge meet Admiral Lord Howe at Christopher Billop’s manor on 11 September 1776. Howe cannot recognise independence; the Americans will not give it up. They part after three hours, and the war resumes.',
  src: [WS('Staten Island Peace Conference'), WS('Conference House')],
  fx: [{ arrow: [[40.5060, -74.4000], [40.5080, -74.2660], CONFERENCE], c: 'blue', label: 'The delegates from Perth Amboy' }, { arrow: [[40.6300, -74.0850], [40.5700, -74.1500], [40.5100, -74.2400]], c: 'red', label: 'Lord Howe' }, { mark: CONFERENCE, label: 'Billop’s manor' }] },

{ date: '1776-09-15', t: 'The landing at Kip’s Bay', k: 'battle', war: 1, g: MANHATTAN, at: KIPS, wiki: "Landing at Kip's Bay", span: 14,
  d: 'Five warships pound the East River shore for an hour on 15 September 1776, then 4,000 British and Hessians land. The Connecticut militia runs, and Washington cannot rally it. Putnam’s men slip north up the west side. New York will be British for seven years.',
  src: [WS("Landing at Kip's Bay"), WS('Battle of Harlem Heights')],
  fx: [{ arrow: [[40.7375, -73.9610], [40.7372, -73.9680], KIPS], c: 'red', label: 'Flatboats from Newtown Creek' }, { arrow: [KIPS, [40.7300, -73.9880], [40.7129, -74.0061]], c: 'red', label: 'A brigade takes the city' },
       { arrow: [[40.7100, -74.0100], [40.7450, -74.0020], [40.7900, -73.9760], [40.8150, -73.9580]], c: 'blue', label: 'Putnam’s 4,000 escape north' }, { zone: [40.7482, -73.9788, 0.5], c: 'orange', label: 'Inclenberg (Murray Hill): Howe’s halt' }] },

{ date: '1776-09-16', t: 'The Battle of Harlem Heights', k: 'battle', war: 1, g: MANHATTAN, at: HEIGHTS, wiki: 'Battle of Harlem Heights', span: 8,
  d: 'British light infantry chase Thomas Knowlton’s scouts towards Washington’s lines on 16 September 1776. The Americans counter-attack and push them back to a buckwheat field where Barnard College stands. Knowlton is killed, but the army’s spirits lift. Washington’s headquarters is the Morris house.',
  src: [WS('Battle of Harlem Heights'), WS('Morris–Jumel Mansion')],
  fx: [{ arrow: [[40.7980, -73.9690], [40.8080, -73.9640], [40.8150, -73.9590]], c: 'red', label: 'British light infantry' }, { arrow: [[40.8230, -73.9510], [40.8160, -73.9570], HEIGHTS], c: 'blue', label: 'The American counter-attack' }, { mark: JUMEL, label: 'Morris house: Washington’s headquarters' }] },

{ date: '1776-09-21', t: 'The Great Fire', k: 'disaster', major: 1, g: MANHATTAN, at: [40.7075, -74.0135], wiki: 'Great Fire of New York (1776)', span: 4,
  d: 'On the night of 20 September fire breaks out, by one account in a tavern near Whitehall Slip, and burns up the west side. Trinity Church and 400 to 1,000 buildings are lost, up to a quarter of the city. The cause is never proved.',
  src: [WS('Great Fire of New York (1776)'), GOTHAM_FIRE, WS('Trinity Church (Manhattan)')],
  fx: [{ poly: [[40.7025, -74.0125], [40.7055, -74.0128], [40.7090, -74.0112], [40.7125, -74.0105], [40.7122, -74.0140], [40.7075, -74.0145], [40.7040, -74.0145]], c: 'red', label: 'The burnt district (approximate)' }, { arrow: [[40.7025, -74.0122], [40.7060, -74.0133], [40.7110, -74.0118]], c: 'orange', label: 'Spread north on the wind' },
       { mark: TRINITY, label: 'Trinity Church, burnt' }, { mark: ST_PAUL, label: 'St Paul’s, saved' }] },

{ date: '1776-09-22', t: 'Nathan Hale hanged as a spy', k: 'people', g: MANHATTAN, at: [40.7658, -73.9628], wiki: 'Nathan Hale', span: 14,
  d: 'Captain Nathan Hale of Connecticut, aged 21, had crossed to Long Island posing as a schoolmaster to spy. He is caught on 21 September 1776 and hanged next morning by the Dove Tavern, near today’s Third Avenue and 66th Street; other sites are claimed.',
  src: [WS('Nathan Hale'), ABT_HALE, WS('Great Fire of New York (1776)')],
  fx: [{ mark: [40.7658, -73.9628], label: 'Dove Tavern and artillery park (about here)' }, { arrow: [[40.8400, -73.5700], [40.7700, -73.7500], [40.7420, -73.9000]], c: 'blue', label: 'Hale’s way from Huntington (approximate)' }] },

{ date: '1776-10-18', t: 'Pell’s Point: Glover buys time', k: 'battle', war: 1, g: MANHATTAN, at: PELHAM, wiki: "Battle of Pell's Point", span: 22,
  d: 'Howe tries to get behind Washington, landing at Throgs Neck on 12 October 1776 and, blocked there, at Pell’s Point on the 18th. John Glover’s 750 men fire on 4,000 from behind stone walls. The delay lets the American army reach White Plains.',
  src: [WS("Battle of Pell's Point"), ABT_PELL, WS('Pelham Bay Park')],
  fx: [{ arrow: HELL_GATE.concat([[40.8080, -73.8080], [40.8200, -73.8150]]), c: 'red', label: 'Through Hell Gate to Throgs Neck, 12 October' }, { arrow: [[40.8150, -73.7850], [40.8380, -73.7700], [40.8570, -73.7980]], c: 'red', label: 'Landing at Pell’s Point, 18 October' },
       { zone: [40.8780, -73.8130, 0.7], c: 'blue', label: 'Glover’s stone walls' }, { arrow: [[40.8344, -73.9386], KINGSBRIDGE, [40.9200, -73.8650]], c: 'blue', label: 'Washington to White Plains' }] },

{ date: '1776-11-16', t: 'Fort Washington falls', k: 'battle', war: 1, major: 1, g: MANHATTAN, at: FT_WASH, lm: 'Fort Washington', wiki: 'Battle of Fort Washington', span: 9,
  d: 'Some 8,000 British and Hessians storm the last American post on Manhattan from three sides on 16 November 1776. Margaret Corbin takes over her dead husband’s cannon. Colonel Magaw surrenders with over 2,800 men. Fort Lee is abandoned four days later.',
  src: [WS('Battle of Fort Washington'), ABT_FW, ABT_LEE, WS('Margaret Corbin'), WS('Fort Lee Historic Park')],
  fx: [{ arrow: [[40.8780, -73.9150], [40.8690, -73.9290], [40.8600, -73.9330]], c: 'orange', label: 'Knyphausen’s Hessians' }, { arrow: [[40.8530, -73.9120], [40.8530, -73.9280], FT_WASH], c: 'red', label: 'Mathew and Cornwallis over the Harlem' },
       { arrow: [[40.8120, -73.9500], [40.8350, -73.9420], [40.8480, -73.9390]], c: 'red', label: 'Percy from the south' }, { mark: FT_LEE, label: 'Fort Lee: Washington watches' }, { mark: [40.8618, -73.9324], label: 'Margaret Corbin’s gun (Fort Tryon)' }] },

{ date: '1778-10', t: 'The Culper spies', k: 'people', g: OCCUPIED, at: [40.7055, -74.0085], wiki: 'Culper Ring', span: 8,
  d: 'From October 1778 Major Benjamin Tallmadge runs a spy ring in British headquarters city. From 1779 Robert Townsend, “Samuel Culper Jr.”, gathers news in New York; couriers carry it by Long Island to Washington, in number code. His identity comes out only in 1930.',
  src: [WS('Culper Ring'), JAR_CULPER, WS('Robert Townsend (spy)')],
  fx: [{ zone: [40.7065, -74.0095, 0.5], c: 'red', label: 'British headquarters' }, { arrow: [[40.7055, -74.0070], FERRY, [40.7032, -73.8037], [40.7350, -73.7000]], c: 'blue', label: 'Couriers to Setauket, Long Island (approximate)' }] },

{ date: '1779-06-30', t: 'Refuge behind British lines', k: 'people', g: OCCUPIED, at: [40.7105, -74.0100], wiki: 'Philipsburg Proclamation', span: 12,
  d: 'General Clinton’s proclamation of 30 June 1779 promises safety to people enslaved by rebels who reach British lines. Thousands come to New York, among them people George Washington had held in slavery. By 1780 about 10,000 Black people live in the city.',
  src: [WS('Philipsburg Proclamation'), WS('History of slavery in New York (state)'), WS('Boston King')],
  fx: [{ zone: [40.7090, -74.0090, 0.8], c: 'gold', label: 'British New York' }, { arrow: [[40.6700, -74.3500], [40.7000, -74.2000], [40.7153, -74.0374], [40.7100, -74.0170]], c: 'green', label: 'From New Jersey' }, { arrow: NARROWS.concat(TO_FORT), c: 'green', label: 'By sea from Virginia and the Carolinas' },
       { arrow: [[40.9400, -73.8700], KINGSBRIDGE, [40.8100, -73.9450], [40.7250, -73.9920]], c: 'green', label: 'From the north' }] },

{ date: '1779-08-19', t: 'Night raid on Paulus Hook', k: 'battle', war: 1, g: OCCUPIED, at: PAULUS, lm: 'Paulus Hook', wiki: 'Battle of Paulus Hook', nophoto: 1, span: 14,
  d: 'Major Henry “Light Horse Harry” Lee leads more than 400 men through woods and marsh against the British fort opposite Manhattan. They break in before dawn on 19 August 1779, take 158 prisoners and withdraw at daylight. Congress votes Lee a gold medal.',
  src: [WS('Battle of Paulus Hook'), WS('Paulus Hook')],
  fx: [{ arrow: [[40.9200, -74.0300], [40.8300, -74.0150], [40.7700, -74.0400], [40.7350, -74.0550], PAULUS], c: 'blue', label: 'Lee’s march from New Bridge (approximate)' }, { zone: [40.7153, -74.0385, 0.3], c: 'red', label: 'The British fort' }] },

{ date: '1780', t: 'The prison ships', k: 'disaster', g: OCCUPIED, at: WALLABOUT, lm: 'Wallabout Bay', wiki: 'HMS Jersey (1736)', span: 8,
  d: 'American prisoners fill sugar houses, churches and old ships. HMS Jersey, a prison hulk in Wallabout Bay by 1780, is the most feared. Hunger and disease kill about 11,500 on the ships, by the usual estimate: more than died in all the war’s battles.',
  src: [WS('HMS Jersey (1736)'), WS("Prison Ship Martyrs' Monument"), WS('Sugar house prisons in New York City')],
  fx: [{ zone: [40.7025, -73.9735, 0.4], c: 'red', label: 'Prison ships in Wallabout Bay' }, { mark: [40.7088, -74.0090], label: 'Livingston’s sugar house, Crown (Liberty) Street' }, { mark: FT_PUTNAM, label: 'Monument and tomb, Fort Greene, 1908' }] },

{ date: '1783-04-23', t: 'The Book of Negroes', k: 'people', g: OCCUPIED, at: FRAUNCES, lm: 'Fraunces Tavern', wiki: 'Book of Negroes', span: 14,
  d: 'The peace treaty demands the return of escaped slaves. General Guy Carleton refuses to give up those promised freedom. Their cases are heard at Fraunces Tavern and some 3,000 names written down; between April and November 1783 they sail, mostly to Nova Scotia.',
  src: [NSA, FTM, WS('Book of Negroes'), WS('Fraunces Tavern'), WS('Evacuation Day (New York)')],
  fx: [{ mark: FRAUNCES, label: 'Fraunces Tavern: the hearings' }, { arrow: [[40.7000, -74.0200], [40.6550, -74.0480], [40.6060, -74.0450], [40.5100, -73.9900]], c: 'green', label: 'Ships to Nova Scotia' }] },

{ date: '1783-11-25', t: 'Evacuation Day', k: 'crown', major: 1, at: BOWLING, wiki: 'Evacuation Day (New York)', whole: 1,
  d: 'The last British troops leave the city on 25 November 1783, after 29,000 Loyalists. Washington and Governor George Clinton ride down Manhattan to the Battery. A veteran, John Van Arsdale, is said to have climbed a greased pole to replace the British flag.',
  src: [WS('Evacuation Day (New York)'), WS('Van Cortlandt House'), WS('Fraunces Tavern')],
  fx: [{ arrow: [[40.8911, -73.8948], KINGSBRIDGE].concat(FLAG_ROUTE), c: 'blue', label: 'Washington and Clinton enter' }, { arrow: [[40.7000, -74.0200], [40.6550, -74.0480], [40.6060, -74.0450], [40.5000, -73.9900]], c: 'red', label: 'The British fleet leaves by the Narrows' }, { mark: FORT, label: 'Fort George: the flag' }] }
];
})();
