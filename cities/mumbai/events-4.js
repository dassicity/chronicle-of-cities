/* Mumbai junctions, 2000 – 2026. Coordinates are [lat, lon]. Sites from Wikipedia / OpenStreetMap. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const ATTACKS = ['2008 Mumbai attacks — Wikipedia', W('2008_Mumbai_attacks')];
const FLOOD = ['Maharashtra floods of 2005 — Wikipedia', W('Maharashtra_floods_of_2005')];
const TRAINS06 = ['2006 Mumbai train bombings — Wikipedia', W('2006_Mumbai_train_bombings')];
const CST = [18.9399, 72.8354], TAJ = [18.9220, 72.8333], GATEWAY = [18.9220, 72.8347], WANKHEDE = [18.9389, 72.8258];
const MANTRALAYA = [18.9277, 72.8269], CHURCHGATE = [18.9355, 72.8272], NCPA = [18.9251, 72.8206], ZAVERI = [18.9518, 72.8307];
const T2 = [19.0970, 72.8739], NMIA = [18.9914, 73.0646], DYP = [19.0418, 73.0267], DHARAVI = [19.0378, 72.8536];
const AAREY_DEPOT = [19.1330, 72.8824], PRABHADEVI = [19.0075, 72.8359], SHIVAJI_PARK = [19.0273, 72.8382];
const MITHI = [[19.1376, 72.8971], [19.1293, 72.8844], [19.1126, 72.8837], [19.0936, 72.8796], [19.0895, 72.8788], [19.0691, 72.8602], [19.0493, 72.8408], [19.0483, 72.8385]];   // from OpenStreetMap, simplified
const L1 = 'Mumbai Metro Line 1', L2 = 'Line-2\\)|^Line 2$', L3 = 'Line.3', L7 = '^Line 7$', L9 = '^Line 9$', MONO = 'Monorail', NMM = 'Navi Mumbai Metro';
const SEALINK = 'Rajiv Gandhi Sea Link|Bandra Worli Sea Link', SETU = 'Atal Setu|Trans Harbour Link', COASTAL = 'Coastal Road';

window.EVENTS5 = [
/* ───────────── 2000 – 2009 ───────────── */
{ date: '2002', t: 'JJ flyover', k: 'road', at: [18.9541, 72.8331], wiki: 'JJ flyover', span: 5,
  d: 'The state road corporation opens the JJ flyover, about 2.5 km long, over Mohammed Ali Road from near Crawford Market to the JJ Hospital junction at Byculla. It carries through traffic above the crowded bazaars of the old city.',
  src: [['JJ flyover — Wikipedia', W('JJ_flyover')], ['JJ Hospital Flyover — Structurae', 'https://structurae.net/structures/jj-hospital-flyover']],
  fx: [{ road: 'J\\. ?J\\. Flyover', c: 'orange', label: 'JJ flyover, 2002' }] },

{ date: '2002-04', t: 'Expressway to Pune', k: 'road', at: [19.0201, 73.1034], wiki: 'Mumbai–Pune Expressway', span: 16,
  d: 'The whole of the six-lane, 94.5 km Mumbai–Pune Expressway is open from April 2002; its first sections opened in 2000. The tolled, access-controlled road starts at Kalamboli, beyond Navi Mumbai, and cuts the journey to about two hours.',
  src: [['Mumbai–Pune Expressway — Wikipedia', W('Mumbai–Pune_Expressway')]],
  fx: [{ road: 'Mumbai - Pune Expressway', c: 'orange', label: 'Expressway, from Kalamboli' }, { road: 'Sion.Panvel|Mumbai - Panvel', c: 'white', label: 'Sion–Panvel Highway' }] },

{ date: '2002-12-02', t: 'Bus bomb at Ghatkopar', k: 'disaster', g: 'Bombings of 2002–03', at: [19.0857, 72.9084], wiki: '2002 Mumbai bus bombing', span: 5,
  d: 'A bomb left under a seat of a BEST bus explodes outside Ghatkopar station at about 6.45 pm, killing two people; reports of the injured range from 31 to about 50. Four more bombings follow in the city by August 2003.',
  src: [['2002 Mumbai bus bombing — Wikipedia', W('2002_Mumbai_bus_bombing')], ['Bomb blasts since 2002 — Outlook', 'https://www.outlookindia.com/national/bomb-blasts-since-2002-news-221330']],
  fx: [{ zone: [19.0857, 72.9084, 0.25], c: 'red', label: 'Outside Ghatkopar station' }] },

{ date: '2003-03-13', t: 'Train bomb at Mulund', k: 'disaster', g: 'Bombings of 2002–03', at: [19.1721, 72.9567], wiki: 'March 2003 Mumbai bombing', span: 6,
  d: 'At 7.45 pm a bomb explodes in the first-class ladies’ compartment of a local train at Mulund station. Ten people are killed, among them two women police constables, and 70 are injured.',
  src: [['March 2003 Mumbai bombing — Wikipedia', W('March_2003_Mumbai_bombing')]],
  fx: [{ zone: [19.1721, 72.9567, 0.25], c: 'red', label: 'Mulund station' }, { rail: 1853, c: 'white', label: 'Central line' }] },

{ date: '2003-08-25', t: 'Bombs at the Gateway', k: 'disaster', major: 1, g: 'Bombings of 2002–03', at: GATEWAY, wiki: 'August 2003 Mumbai bombings', span: 6,
  d: 'Bombs in two parked taxis explode at lunchtime at the Gateway of India and in Zaveri Bazaar, near the Mumba Devi temple. 54 people are killed and 244 injured. Three people are sentenced to death in 2009.',
  src: [['August 2003 Mumbai bombings — Wikipedia', W('August_2003_Mumbai_bombings')]],
  fx: [{ zone: [18.9220, 72.8347, 0.2], c: 'red', label: 'Gateway of India' }, { zone: [18.9518, 72.8307, 0.2], c: 'red', label: 'Zaveri Bazaar' }] },

{ date: '2004-11-09', t: 'Trains from Thane to Vashi', k: 'rail', at: [19.0632, 72.9988], wiki: 'Trans-Harbour line (Mumbai Suburban Railway)', span: 18,
  d: 'Railway Minister Lalu Prasad Yadav opens the Thane–Vashi line to passengers; it had carried only goods since 1993. Navi Mumbai gets suburban trains that do not run through Mumbai.',
  src: [['Trans-Harbour line — Wikipedia', W('Trans-Harbour_line_(Mumbai_Suburban_Railway)')]],
  fx: [{ rail: 2004, c: 'gold', label: 'Trans-Harbour line, 2004' }, { mark: [19.1865, 72.9758], label: 'Thane' }, { mark: [19.0632, 72.9988], label: 'Vashi' }] },

{ date: '2005-07-26', t: '944 mm in a day', k: 'disaster', major: 1, g: 'Deluge of 26 July 2005', at: [19.0886, 72.8681], wiki: 'Maharashtra floods of 2005', whole: 1,
  d: 'From about 2 pm a storm drops 944 mm of rain on Santacruz in 24 hours, the wettest day in the city’s records. Local trains stop by 2.30 pm, the airport shuts, and phones fail for millions for more than four hours.',
  src: [FLOOD],
  fx: [{ zone: [19.0886, 72.8681, 7], c: 'blue', label: 'Heaviest rain over the suburbs (approx.)' }, { mark: [19.0886, 72.8681], label: 'Santacruz: 944 mm' }] },

{ date: '2005-07-27', t: 'The Mithi floods the suburbs', k: 'water', g: 'Deluge of 26 July 2005', at: [19.0691, 72.8602], wiki: 'Mithi River', span: 12,
  d: 'The Mithi River, its channel narrowed by building, spreads over Kalina, Kurla, Dharavi and the Bandra Kurla Complex. The airport, which the river skirts, stays shut for more than 30 hours and reopens on the morning of 28 July.',
  src: [FLOOD, ['Mumbai floods: audit of the Mithi works — CAG of India', 'https://cag.gov.in/uploads/old_reports/state/Maharashtra/2006/Civil_Performance/civilper_chap_2.pdf']],
  fx: [{ path: MITHI, c: 'blue', label: 'Mithi River' }, { zone: [19.0785, 72.8615, 0.9], c: 'blue', label: 'Kalina' }, { zone: [19.0726, 72.8845, 0.9], c: 'blue', label: 'Kurla' }, { zone: [19.0636, 72.8675, 0.8], c: 'blue', label: 'Bandra Kurla Complex' }] },

{ date: '2005-08', t: 'Counting the cost', k: 'civic', g: 'Deluge of 26 July 2005', at: [19.0785, 72.8615], wiki: 'Maharashtra floods of 2005', whole: 1,
  d: 'About 1,094 people have died. 52 local trains, 900 BEST buses, 4,000 taxis and 37,000 autorickshaws are damaged. A fact-finding committee under Madhav Chitale is appointed, and a new authority is to widen and desilt the Mithi.',
  src: [FLOOD, ['Fact Finding Committee on Mumbai Floods, final report — Question of Cities', 'https://questionofcities.org/fact-finding-committee-on-mumbai-floods-final-report']],
  fx: [{ path: MITHI, c: 'gold', dash: 1, label: 'Mithi, to be widened and desilted' }, { mark: [19.0483, 72.8385], label: 'Mahim Causeway: river mouth' }] },

{ date: '2006-07-11', t: 'Seven bombs in eleven minutes', k: 'disaster', major: 1, g: '11 July 2006 train bombings', at: [19.0407, 72.8466], wiki: '2006 Mumbai train bombings', nophoto: 1, span: 9,
  d: 'Between 6.24 and 6.35 pm pressure-cooker bombs explode in first-class compartments of seven evening trains running north from Churchgate. Four go off on the stretch through Matunga Road, Mahim, Bandra and Khar Road.',
  src: [TRAINS06],
  fx: [{ rail: 1864, c: 'white', label: 'Western line' }, { mark: [19.0278, 72.8467], label: 'Matunga Road' }, { mark: [19.0407, 72.8466], label: 'Mahim' }, { mark: [19.0550, 72.8402], label: 'Bandra' }, { mark: [19.0682, 72.8400], label: 'Khar Road' }] },

{ date: '2006-07-11', t: 'Blasts further up the line', k: 'disaster', g: '11 July 2006 train bombings', at: [19.2291, 72.8574], wiki: 'Borivali railway station', span: 24,
  d: 'Three more bombs explode at Jogeshwari, at Borivali and near Bhayandar; most accounts place the last between Mira Road and Bhayandar. In all 209 people are killed and more than 700 injured.',
  src: [TRAINS06],
  fx: [{ rail: 1864, c: 'white', label: 'Western line' }, { mark: [19.1361, 72.8489], label: 'Jogeshwari' }, { mark: [19.2291, 72.8574], label: 'Borivali' }, { mark: [19.2817, 72.8561], label: 'Mira Road' }, { mark: [19.3102, 72.8527], label: 'Bhayandar' }] },

{ date: '2006-07-12', t: 'The trains run again', k: 'rail', g: '11 July 2006 train bombings', at: CHURCHGATE, wiki: 'Churchgate railway station', span: 8,
  d: 'Western Railway restores services by 10.45 pm on the night of the bombings and commuters ride as usual next morning. The state pays ₹1 lakh and the railways ₹5 lakh to each bereaved family.',
  src: [TRAINS06],
  fx: [{ rail: 1870, c: 'gold', label: 'Churchgate section' }, { rail: 1864, c: 'gold', label: 'Western line, running again' }, { mark: CHURCHGATE, label: 'Churchgate' }] },

{ date: '2008-11-26', t: 'Gunmen land at Cuffe Parade', k: 'battle', major: 1, war: 1, g: 'Attacks of 26–29 November 2008', at: [18.9176, 72.8246], wiki: 'Badhwar Park', span: 5,
  d: 'Between about 8 and 8.30 pm ten Lashkar-e-Taiba gunmen, who sailed from Karachi and seized the Indian trawler Kuber, come ashore in inflatable boats at the fishermen’s colony beside Badhwar Park. They split into pairs and head for five targets.',
  src: [ATTACKS, ['26/11: complete timeline — Free Press Journal', 'https://www.freepressjournal.in/mumbai/2611-mumbai-terror-attack-complete-timeline-of-mayhem-that-unfolded-over-3-days'], ['Machhimar Nagar, the entry gate — Outlook', 'https://www.outlookindia.com/national/india-news-machchimar-nagar-brought-into-limelight-by-2611-mumbai-terror-attack-news-402675']],
  fx: [{ arrow: [[18.8800, 72.7300], [18.9020, 72.7900], [18.9176, 72.8246]], c: 'red', label: 'By sea from Karachi' }, { mark: [18.9176, 72.8246], label: 'Machhimar Nagar, Badhwar Park' }] },

{ date: '2008-11-26', t: 'Massacre at the terminus', k: 'battle', war: 1, g: 'Attacks of 26–29 November 2008', at: CST, wiki: 'Chhatrapati Shivaji Terminus', span: 4,
  d: 'From about 9.30 pm two gunmen fire into the crowd at CST for over an hour, killing 58 and wounding 104. Near Cama Hospital they kill six policemen, among them the anti-terrorism chief Hemant Karkare. One gunman, Ajmal Kasab, is captured at about 1 am.',
  src: [ATTACKS],
  fx: [{ zone: [18.9399, 72.8354, 0.25], c: 'red', label: 'CST: 58 killed' }, { arrow: [CST, [18.9422, 72.8321]], c: 'red', label: 'To Cama Hospital' }, { mark: [18.9422, 72.8321], label: 'Cama Hospital' }] },

{ date: '2008-11-26', t: 'Leopold Cafe and the Taj', k: 'battle', war: 1, g: 'Attacks of 26–29 November 2008', at: TAJ, wiki: 'Taj Mahal Palace Hotel', lm: 'Taj Mahal Palace', span: 3,
  d: 'Gunmen fire into Leopold Cafe on Colaba Causeway, killing ten, and at 9.44 pm two enter the Taj Mahal Palace hotel beside the Gateway. Others join them; fires and explosions damage the old wing, and 36 people are killed inside.',
  src: [ATTACKS],
  fx: [{ zone: [18.9227, 72.8316, 0.12], c: 'red', label: 'Leopold Cafe' }, { arrow: [[18.9227, 72.8316], TAJ], c: 'red', label: 'To the Taj' }, { zone: [18.9220, 72.8333, 0.15], c: 'red', label: 'Taj Mahal Palace' }] },

{ date: '2008-11-27', t: 'Siege of the Oberoi–Trident', k: 'battle', war: 1, g: 'Attacks of 26–29 November 2008', at: [18.9271, 72.8206], wiki: 'The Oberoi, Mumbai', span: 3,
  d: 'Two gunmen hold the Oberoi and Trident hotels at Nariman Point. National Security Guard commandos reach the hotel at 7 am on 27 November and kill both at about 3 pm on the 28th. 32 hostages die and about 250 people are rescued.',
  src: [ATTACKS],
  fx: [{ zone: [18.9271, 72.8206, 0.2], c: 'red', label: 'Oberoi and Trident hotels' }] },

{ date: '2008-11-28', t: 'Commandos storm Nariman House', k: 'battle', war: 1, g: 'Attacks of 26–29 November 2008', at: [18.9165, 72.8277], wiki: 'Nariman House', span: 3,
  d: 'Two gunmen have held the Jewish centre in Colaba since about 9.20 pm on the 26th. A helicopter brings commandos to the roof at 7.05 am; by evening both gunmen are dead. Six occupants are killed, among them Rabbi Gavriel Holtzberg and his wife Rivka.',
  src: [ATTACKS, ['Nariman House — Wikipedia', W('Nariman_House')]],
  fx: [{ zone: [18.9165, 72.8277, 0.12], c: 'red', label: 'Nariman House' }] },

{ date: '2008-11-29', t: 'The siege ends', k: 'battle', major: 1, war: 1, g: 'Attacks of 26–29 November 2008', at: TAJ, wiki: '2008 Mumbai attacks', nophoto: 1, span: 5,
  d: 'The last gunman in the Taj is killed at about 8 am on 29 November, some sixty hours after the landing. 166 people and nine attackers are dead and more than 300 injured. Kasab is hanged in 2012.',
  src: [ATTACKS],
  fx: [{ mark: [18.9176, 72.8246], label: 'Landing' }, { mark: CST, label: 'CST' }, { mark: [18.9227, 72.8316], label: 'Leopold Cafe' }, { mark: TAJ, label: 'Taj: last to be cleared' }, { mark: [18.9271, 72.8206], label: 'Oberoi–Trident' }, { mark: [18.9165, 72.8277], label: 'Nariman House' }] },

{ date: '2009-06-30', t: 'Bandra–Worli Sea Link', k: 'road', major: 1, at: [19.0364, 72.8172], wiki: 'Bandra–Worli Sea Link', lm: 'Sea Link', span: 9,
  d: 'The first four lanes of the 5.6 km cable-stayed bridge across Mahim Bay open; all eight are in use from 24 March 2010. Built by Hindustan Construction for the state road corporation, it cuts a 20–30 minute drive to about ten.',
  src: [['Bandra–Worli Sea Link — Wikipedia', W('Bandra–Worli_Sea_Link')]],
  fx: [{ road: SEALINK, c: 'orange', label: 'Sea Link, 2009' }, { road: 'Mahim Causeway|Lady Jamshedji', c: 'white', label: 'Old road through Mahim' }] },

/* ───────────── 2010 – 2019 ───────────── */
{ date: '2011-04-02', t: 'World Cup won at Wankhede', k: 'sport', major: 1, at: WANKHEDE, wiki: '2011 Cricket World Cup final', lm: 'Wankhede Stadium', span: 5,
  d: 'India beat Sri Lanka by six wickets in the World Cup final, passing 274 in the 49th over; Gautam Gambhir makes 97 and M.S. Dhoni 91 not out. About 33,000 watch. It is India’s first title since 1983.',
  src: [['2011 Cricket World Cup final — Wikipedia', W('2011_Cricket_World_Cup_final')]],
  fx: [{ zone: [18.9389, 72.8258, 0.25], c: 'green', label: 'Wankhede Stadium' }, { road: '^Marine Drive$', c: 'white', label: 'Marine Drive' }] },

{ date: '2011-06-06', t: 'Lalbaug flyover', k: 'road', at: [18.9883, 72.8359], wiki: 'Lalbaug', span: 5,
  d: 'Chief Minister Prithviraj Chavan opens the Lalbaug flyover, about 2.4 km and among the city’s longest, over Dr Ambedkar Road through the mill district. Reports put its cost between ₹140 and ₹178 crore; potholes appear within days.',
  src: [['2.4 km flyover opens in Lalbaug — DNA', 'https://www.dnaindia.com/mumbai/report-24km-flyover-opens-mumbai-s-lalbaug-area-1551951'], ['Lalbaug flyover — Traffic Infratech', 'https://trafficinfratech.com/lalbaug_flyover/2']],
  fx: [{ road: 'Lalbaug Flyover', c: 'orange', label: 'Lalbaug flyover, 2011' }, { road: 'J\\. ?J\\. Flyover', c: 'gold', label: 'JJ flyover' }] },

{ date: '2011-07-13', t: 'Three evening bombs', k: 'disaster', at: [18.9563, 72.8155], wiki: '2011 Mumbai bombings', span: 11,
  d: 'Between 6.54 and 7.06 pm bombs explode in Zaveri Bazaar, at Opera House and in Dadar West. 26 people are killed and 130 injured. Investigators blame the Indian Mujahideen.',
  src: [['2011 Mumbai bombings — Wikipedia', W('2011_Mumbai_bombings')]],
  fx: [{ zone: [18.9518, 72.8307, 0.2], c: 'red', label: 'Zaveri Bazaar' }, { zone: [18.9563, 72.8155, 0.2], c: 'red', label: 'Opera House' }, { zone: [19.0189, 72.8405, 0.2], c: 'red', label: 'Dadar West (Kabutarkhana, approx.)' }] },

{ date: '2012-06-21', t: 'Fire at Mantralaya', k: 'disaster', at: MANTRALAYA, wiki: 'Mantralaya, Mumbai', lm: 'Mantralaya', span: 4,
  d: 'Fire spreads through the fourth, fifth and sixth floors of the state secretariat, destroying the offices of the Chief Minister and his deputy and hundreds of files. Five people die. A short circuit is blamed.',
  src: [['Mantralaya toll mounts to 5 — Business Standard/PTI', 'https://www.business-standard.com/article/pti-stories/-mantralaya-toll-mounts-to-5-police-launch-probe-112062200541_1.html'], ['CM’s office, three floors gutted — Deccan Herald', 'https://www.deccanherald.com/amp/story/india%2Fmaharashtra-cms-office-3-floors-gutted-250860.html']],
  fx: [{ zone: [18.9277, 72.8269, 0.2], c: 'red', label: 'Mantralaya, state secretariat' }] },

{ date: '2012-11-18', t: 'Bal Thackeray’s funeral', k: 'people', at: SHIVAJI_PARK, wiki: 'Bal Thackeray', span: 7,
  d: 'The founder of the Shiv Sena, who died on 17 November, is carried from his house Matoshree in Bandra East past Sena Bhavan to Shivaji Park, a journey of about seven hours. Police count more than 500,000 at the park; the city shuts.',
  src: [['Bal Thackeray cremated with full state honours — Business Standard', 'https://www.business-standard.com/article/current-affairs/bal-thackeray-cremated-with-full-state-honours-112111900035_1.html'], ['Sea of humanity bids farewell — Gulf News/Reuters', 'https://gulfnews.com/amp/story/world%2Fasia%2Findia%2Fsea-of-humanity-bids-fond-farewell-to-thackeray-1.1106800']],
  fx: [{ path: [[19.0547, 72.8485], [19.0481, 72.8383], [19.0407, 72.8420], [19.0247, 72.8405], SHIVAJI_PARK], c: 'gold', label: 'Procession from Kalanagar (approx.)' }, { zone: [19.0273, 72.8382, 0.3], c: 'gold', label: 'Shivaji Park: cremation' }] },

{ date: '2013-06-14', t: 'Eastern Freeway', k: 'road', at: [19.0253, 72.8807], wiki: 'Eastern Freeway (Mumbai)', span: 16,
  d: 'A 13.59 km elevated road opens from P D’Mello Road at Orange Gate along the edge of the port lands towards Chembur. A second tunnel and the last segment follow by June 2014, making 16.8 km at about ₹1,436 crore.',
  src: [['Eastern Freeway — Wikipedia', W('Eastern_Freeway_(Mumbai)')]],
  fx: [{ road: 'Eastern Freeway', c: 'orange', label: 'Eastern Freeway, 2013' }, { road: 'Eastern Express', c: 'white', label: 'Eastern Express Highway' }] },

{ date: '2014-02-02', t: 'Monorail to Chembur', k: 'metro', at: [19.0388, 72.8740], wiki: 'Mumbai Monorail', span: 9,
  d: 'A day after Chief Minister Prithviraj Chavan inaugurates it, India’s first monorail since the 1920s opens to passengers: seven stations from Wadala Depot to Chembur. It carries about a tenth of the riders forecast.',
  src: [['Mumbai Monorail — Wikipedia', W('Mumbai_Monorail')]],
  fx: [{ metro: MONO, where: ([lon]) => lon >= 72.8735, label: 'Wadala Depot to Chembur, 2014' }] },

{ date: '2014-02-12', t: 'Terminal 2 opens', k: 'air', at: T2, wiki: 'Chhatrapati Shivaji Maharaj International Airport', lm: 'Airport T2', span: 8,
  d: 'Terminal 2 at Sahar, built by GVK for 40 million passengers a year and inaugurated by Prime Minister Manmohan Singh on 10 January, takes its first international flights. The 2.2 km Sahar Elevated Road from the Western Express Highway opens the same day.',
  src: [['Mumbai airport’s two showpiece projects operational — Business Standard/IANS', 'https://www.business-standard.com/article/news-ians/mumbai-airport-s-two-showpiece-projects-operational-114021201415_1.html'], ['Terminal 2 — Airport Technology', 'https://www.airport-technology.com/projects/terminal-2-chhatrapati-shivaji-international-airport-mumbai/'], ['Sahar Elevated Access Road — Wikipedia', W('Sahar_Elevated_Access_Road')]],
  fx: [{ zone: [19.0970, 72.8739, 0.6], c: 'blue', label: 'Terminal 2' }, { road: 'Sahar Elevated Road', c: 'orange', label: 'Sahar Elevated Road' }, { road: 'Western Express Highway', c: 'white', label: 'Western Express Highway' }] },

{ date: '2014-04-18', t: 'Santacruz–Chembur Link Road', k: 'road', at: [19.0760, 72.8774], wiki: 'Santacruz–Chembur Link Road', span: 10,
  d: 'After a dozen missed deadlines the 6.45 km road between the Western and Eastern Express Highways opens, at ₹454 crore. It includes the city’s first double-decker flyover.',
  src: [['Santacruz–Chembur Link Road — Wikipedia', W('Santacruz–Chembur_Link_Road')]],
  fx: [{ road: 'Santa Cruz . Chembur|SCLR', c: 'orange', label: 'Santacruz–Chembur Link Road, 2014' }, { road: 'Western Express Highway', c: 'white', label: 'Western Express Highway' }, { road: 'Eastern Express', c: 'white', label: 'Eastern Express Highway' }] },

{ date: '2014-06-08', t: 'The first metro line', k: 'metro', major: 1, at: [19.1205, 72.8488], wiki: 'Blue Line (Mumbai Metro)', span: 12,
  d: 'Line 1 opens after six years of building: 11.4 km of viaduct and 12 stations from Versova through Andheri to Ghatkopar, run by a Reliance Infrastructure company. It crosses both the Western and the Central railway.',
  src: [['Blue Line (Line 1) — Wikipedia', W('Blue_Line_(Mumbai_Metro)')]],
  fx: [{ metro: L1, label: 'Line 1: Versova to Ghatkopar' }, { mark: [19.1303, 72.8214], label: 'Versova' }, { mark: [19.1197, 72.8464], label: 'Andheri' }, { mark: [19.0867, 72.9080], label: 'Ghatkopar' }] },

{ date: '2017-09-29', t: 'Stampede at Elphinstone Road', k: 'disaster', at: PRABHADEVI, wiki: '2017 Mumbai stampede', span: 4,
  d: 'A crush on the footbridge that links Elphinstone Road station on the Western line with Parel on the Central kills at least 23 people and injures 39. The station has since been renamed Prabhadevi.',
  src: [['2017 Mumbai stampede — Wikipedia', W('2017_Mumbai_stampede')]],
  fx: [{ zone: [19.0075, 72.8359, 0.2], c: 'red', label: 'Footbridge, Elphinstone Road station' }, { mark: [19.0095, 72.8377], label: 'Parel' }] },

{ date: '2017-12-29', t: 'Kamala Mills fire', k: 'disaster', at: [19.0037, 72.8275], wiki: 'Kamala Mills fire', span: 4,
  d: 'Fire breaks out at about 12.22 am among the rooftop restaurants of the Kamala Mills compound at Lower Parel. The fire brigade finds it began at Mojo’s Bistro and spread to 1 Above next door. 14 people die and 55 are injured.',
  src: [['Kamala Mills fire — Wikipedia', W('Kamala_Mills_fire')]],
  fx: [{ zone: [19.0037, 72.8275, 0.2], c: 'red', label: 'Kamala Mills compound' }] },

{ date: '2018-03-29', t: 'Harbour line reaches Goregaon', k: 'rail', at: [19.1649, 72.8495], wiki: 'Goregaon railway station', span: 10,
  d: 'Railway Minister Piyush Goyal flags off the extension of the Harbour line from Andheri to Goregaon, about 5 km, at ₹214 crore. Regular services, 49 a day, start on 1 April; work began in 2009.',
  src: [['Andheri–Goregaon Harbour line inaugurated — Business Standard/PTI', 'https://www.business-standard.com/article/pti-stories/andheri-goregaon-harbour-line-in-mumbai-inaugurated-118032901161_1.html']],
  fx: [{ rail: 2018, c: 'gold', label: 'Opened in 2018' }, { mark: [19.1197, 72.8464], label: 'Andheri' }, { mark: [19.1649, 72.8495], label: 'Goregaon' }] },

{ date: '2018-11-11', t: 'A railway towards Uran', k: 'rail', at: [18.9599, 73.0141], wiki: 'Port line (Mumbai Suburban Railway)', span: 14,
  d: 'The first part of the suburban line to Uran is inaugurated, from Nerul and Belapur to Kharkopar through the new town of Ulwe. Daily services begin on 12 November.',
  src: [['Port line — Wikipedia', W('Port_line_(Mumbai_Suburban_Railway)')]],
  fx: [{ rail: 2018, c: 'gold', label: 'Opened in 2018' }, { mark: [19.0336, 73.0181], label: 'Nerul' }, { mark: [18.9599, 73.0141], label: 'Kharkopar' }] },

{ date: '2019-03-03', t: 'Monorail completed', k: 'metro', at: [18.9831, 72.8286], wiki: 'Mumbai Monorail', span: 11,
  d: 'Chief Minister Devendra Fadnavis inaugurates the second phase, eleven stations from Wadala Depot through Dadar and Lower Parel to Sant Gadge Maharaj Chowk at Jacob Circle. The whole corridor from Chembur is about 19.5 km.',
  src: [['Mumbai Monorail — Wikipedia', W('Mumbai_Monorail')]],
  fx: [{ metro: MONO, where: ([lon]) => lon < 72.8735, label: 'Wadala to Jacob Circle, 2019' }, { metro: MONO, where: ([lon]) => lon >= 72.8735, c: 'white', label: 'Opened 2014' }] },

{ date: '2019-10-04', t: 'Trees felled at Aarey', k: 'people', at: AAREY_DEPOT, wiki: 'Aarey Forest', span: 9,
  d: 'After the High Court rejects petitions against a metro car shed in Aarey Colony, the metro corporation cuts trees by night: 2,141 by its own count. Protesters are arrested. On 7 October the Supreme Court stops further felling and orders them released.',
  src: [['Aarey forest fires up Mumbai’s poll scene — Mongabay India', 'https://india.mongabay.com/2019/10/aarey-forest-has-fired-up-mumbais-poll-scene/'], ['Supreme Court stops cutting of Aarey trees — ThePrint', 'https://theprint.in/judiciary/supreme-court-stops-cutting-aarey-trees-for-now-orders-release-arrested-activists/302139'], ['Aarey Forest — Wikipedia', W('Aarey_Forest')]],
  fx: [{ zone: [19.1330, 72.8824, 0.5], c: 'red', label: 'Car shed site' }, { zone: [19.1575, 72.8744, 1.8], c: 'green', label: 'Aarey Colony (approx.)' }] },

/* ───────────── 2020 – 2026 ───────────── */
{ date: '2020-03-23', t: 'The local trains stop', k: 'disaster', major: 1, g: 'Covid-19 in Mumbai', at: CST, wiki: 'COVID-19 pandemic in Maharashtra', whole: 1,
  d: 'Suburban trains stop running at midnight on 22 March as the city locks down against Covid-19; the state’s first case was found on 9 March. It becomes the longest shutdown in the network’s history. Essential workers are allowed back on 15 June.',
  src: [['Local trains open for all after 10 months — Business Standard', 'https://www.business-standard.com/article/current-affairs/mumbai-local-train-services-open-for-all-commuters-after-10-months-121020100253_1.html'], ['COVID-19 pandemic in Maharashtra — Wikipedia', W('COVID-19_pandemic_in_Maharashtra')]],
  fx: [{ rail: 1864, c: 'white', label: 'Western line: no trains' }, { rail: 1853, c: 'white', label: 'Central line: no trains' }, { mark: CST, label: 'CST' }, { mark: CHURCHGATE, label: 'Churchgate' }] },

{ date: '2020-04-01', t: 'Covid-19 reaches Dharavi', k: 'disaster', g: 'Covid-19 in Mumbai', at: DHARAVI, wiki: 'Dharavi', span: 6,
  d: 'The first case in Dharavi, where about a million people live on 2.4 sq km, is found on 1 April. Door-to-door screening and fever clinics follow; new cases peak in May and fall sharply by July, when the head of the WHO praises the effort.',
  src: [['At the heart of the Dharavi model — Down To Earth', 'https://www.downtoearth.org.in/news/health/at-the-heart-of-dharavi-model-basic-public-health-resolve-in-community-to-beat-covid-19-72771'], ['WHO chief praises efforts in Dharavi — Free Press Journal', 'https://www.freepressjournal.in/mumbai/mumbai-who-gives-thumbs-up-to-dharavis-covid-fight'], ['Dharavi — Wikipedia', W('Dharavi')]],
  fx: [{ zone: [19.0378, 72.8536, 0.9], c: 'red', label: 'Dharavi' }] },

{ date: '2020-06-03', t: 'Cyclone Nisarga', k: 'disaster', at: [18.9500, 72.9500], wiki: 'Cyclone Nisarga', whole: 1,
  d: 'A severe cyclone with winds of 110 km/h comes ashore about 95 km south of the city on 3 June, the first to threaten Mumbai since 2009. About 100,000 people are moved from the coast. The city escapes serious damage.',
  src: [['Cyclone Nisarga — Wikipedia', W('Cyclone_Nisarga')], ['Rare cyclone landfall near Mumbai — Weather Underground', 'https://www.wunderground.com/cat6/rare-cyclone-landfall-near-mumbai-covid-a-concern-in-wake-of-nisarga-and-amphan']],
  fx: [{ arrow: [[18.7200, 72.9200], [18.8800, 73.0200], [19.0500, 73.1100]], c: 'blue', label: 'Storm passes to the south-east (approx.)' }] },

{ date: '2021-02-01', t: 'Trains reopen to all', k: 'rail', g: 'Covid-19 in Mumbai', at: CHURCHGATE, wiki: 'Mumbai Suburban Railway', whole: 1,
  d: 'After more than ten months the general public may ride the local trains again, at first only before 7 am, from noon to 4 pm and after 9 pm. About 34 lakh people travel on the first day.',
  src: [['Local trains open for all after 10 months — Business Standard', 'https://www.business-standard.com/article/current-affairs/mumbai-local-train-services-open-for-all-commuters-after-10-months-121020100253_1.html'], ['34 lakh passengers on the first day — Free Press Journal', 'https://www.freepressjournal.in/mumbai/mumbai-42-local-train-commuters-back-in-action-34-lakh-passengers-travel-on-first-day-of-resumption-2']],
  fx: [{ rail: 1864, c: 'gold', label: 'Western line' }, { rail: 1853, c: 'gold', label: 'Central line' }, { mark: CST, label: 'CST' }, { mark: CHURCHGATE, label: 'Churchgate' }] },

{ date: '2021-05-17', t: 'Cyclone Tauktae', k: 'disaster', at: [18.9500, 72.7900], wiki: 'Cyclone Tauktae', whole: 1,
  d: 'An extremely severe cyclone passes up the coast offshore on its way to Gujarat. A gust of 114 km/h is the strongest recorded in Mumbai; the airport closes and flights are cancelled. It coincides with the second Covid wave.',
  src: [['Cyclone Tauktae — Wikipedia', W('Cyclone_Tauktae')], ['Mumbai bears the brunt: airport closed — Hindustan Times', 'https://www.pressreader.com/india/hindustan-times-st-noida/20210518/281509344078734']],
  fx: [{ arrow: [[18.7200, 72.7000], [18.9500, 72.7450], [19.3000, 72.7500]], c: 'blue', label: 'Storm passes offshore, northwards (approx.)' }, { zone: [19.0970, 72.8739, 0.8], c: 'blue', label: 'Airport closed' }] },

{ date: '2021-07-18', t: 'Landslides at Chembur and Vikhroli', k: 'disaster', at: [19.0284, 72.9049], wiki: '2021 Mumbai landslide', span: 14,
  d: 'After a night of very heavy rain, slopes and walls give way on hillside hutments in Chembur and Vikhroli. At least 32 people are killed, and about 120 are moved from the Mahul area to municipal schools.',
  src: [['2021 Mumbai landslide — Wikipedia', W('2021_Mumbai_landslide')]],
  fx: [{ zone: [19.0284, 72.9049, 0.4], c: 'red', label: 'Chembur (Bharat Nagar, locality approx.)' }, { zone: [19.1190, 72.9235, 0.4], c: 'red', label: 'Vikhroli (Surya Nagar, locality approx.)' }] },

{ date: '2022-04-02', t: 'Metro lines 2A and 7', k: 'metro', at: [19.2507, 72.8667], wiki: 'Yellow Line (Mumbai Metro)', span: 14,
  d: 'Eight years after Line 1, the first parts of two more elevated lines open in the western suburbs: Line 2A from Dahisar East to Dahanukarwadi and Line 7, along the Western Express Highway, from Dahisar East to Aarey.',
  src: [['Yellow Line (Lines 2A, 2B) — Wikipedia', W('Yellow_Line_(Mumbai_Metro)')], ['Mumbai metro opening — Railway Gazette', 'https://www.railwaygazette.com/urban/2022/04/05/mumbai-metro-opening/']],
  fx: [{ metro: L2, where: ([lon, lat]) => lat > 19.201, label: 'Line 2A: Dahisar East to Dahanukarwadi' }, { metro: L7, where: ([lon, lat]) => lat > 19.161, label: 'Line 7: Dahisar East to Aarey' }] },

{ date: '2022-06-30', t: 'A new government; Aarey again', k: 'crown', at: MANTRALAYA, wiki: 'Eknath Shinde', whole: 1,
  d: 'Uddhav Thackeray resigns as Chief Minister on 29 June and Eknath Shinde is sworn in next day with the BJP’s Devendra Fadnavis as deputy. Their first cabinet meeting moves the Line 3 car shed, halted by Thackeray in 2019, back to Aarey.',
  src: [['Shinde’s first moves as CM — ThePrint', 'https://theprint.in/politics/among-shindes-1st-moves-as-cm-scrapping-aarey-metro-shed-relocation-he-backed-as-uddhav-mantri/1020194'], ['Aarey back to square one — Down To Earth', 'https://www.downtoearth.org.in/news/forests/aarey-back-to-square-one-green-lobby-readies-to-take-on-shinde-government-83524']],
  fx: [{ mark: MANTRALAYA, label: 'Mantralaya' }, { zone: [19.1330, 72.8824, 0.5], c: 'gold', label: 'Aarey car shed, work resumes' }] },

{ date: '2022-11-29', t: 'Adani wins the Dharavi bid', k: 'civic', at: DHARAVI, wiki: 'Dharavi', span: 6,
  d: 'The Adani group’s offer of ₹5,069 crore, against ₹2,025 crore from DLF, is the highest for the redevelopment of Dharavi’s 259 hectares. The project is put at ₹20,000 crore over seven years, rehousing more than 6.5 lakh people.',
  src: [['Adani Properties bags Dharavi redevelopment project — Business Standard', 'https://business-standard.com/article/companies/adani-properties-bags-rs-5-069-crore-dharavi-redevelopment-project-122112900969_1.html'], ['Adani Group wins Dharavi bid — Outlook', 'https://www.outlookindia.com/national/adani-group-bags-dharavi-redevelop-project-with-a-rs-5-069-cr-bid-news-241051']],
  fx: [{ zone: [19.0378, 72.8536, 0.9], c: 'gold', label: 'Dharavi' }] },

{ date: '2023-01-19', t: 'Lines 2A and 7 completed', k: 'metro', at: [19.1145, 72.8552], wiki: 'Red Line (Mumbai Metro)', span: 12,
  d: 'The Prime Minister opens the rest of both lines: 2A on from Dahanukarwadi to Andheri West, making 18.6 km and 17 stations, and 7 on from Aarey to Gundavali, beside Line 1 at the Western Express Highway.',
  src: [['Yellow Line — Wikipedia', W('Yellow_Line_(Mumbai_Metro)')], ['Red Line (Lines 7, 7A, 9) — Wikipedia', W('Red_Line_(Mumbai_Metro)')]],
  fx: [{ metro: L2, where: ([lon, lat]) => lat <= 19.201 && lat > 19.08, label: 'Line 2A: on to Andheri West' }, { metro: L7, where: ([lon, lat]) => lat <= 19.161, label: 'Line 7: on to Gundavali' }, { metro: L1, c: 'white', label: 'Line 1' }] },

{ date: '2023-11-15', t: 'Kohli’s fiftieth at Wankhede', k: 'sport', at: WANKHEDE, wiki: '2023 Cricket World Cup', span: 5,
  d: 'India make 397 for 4 in the World Cup semi-final and beat New Zealand by 70 runs. Virat Kohli’s 117 is his 50th one-day century, passing Sachin Tendulkar’s record, and Mohammed Shami takes 7 for 57.',
  src: [['India reach the World Cup final — ICC', 'https://www.icc-cricket.com/news/india-reach-cricket-world-cup-final-as-kohli-shami-and-iyer-star'], ['India beat New Zealand by 70 runs — Al Jazeera', 'https://www.aljazeera.com/amp/sports/2023/11/15/india-new-zealand-to-reach-icc-cricket-world-cup-final']],
  fx: [{ zone: [18.9389, 72.8258, 0.25], c: 'green', label: 'Wankhede Stadium' }] },

{ date: '2023-11-17', t: 'Navi Mumbai Metro opens', k: 'metro', at: [19.0437, 73.0744], wiki: 'Navi Mumbai Metro', span: 12,
  d: 'Twelve years after the foundation stone, CIDCO’s Line 1 starts running at 3 pm without a ceremony: 11.1 km and 11 elevated stations from Belapur, on the Harbour line, to Pendhar.',
  src: [['First metro line in Navi Mumbai opens — Railway Gazette', 'https://www.railwaygazette.com/metros/first-metro-line-in-navi-mumbai-opens/65379.article'], ['Navi Mumbai Metro — Wikipedia', W('Navi_Mumbai_Metro')]],
  fx: [{ metro: NMM, label: 'Belapur to Pendhar, 2023' }, { mark: [19.0206, 73.0403], label: 'Belapur' }, { mark: [19.0722, 73.0978], label: 'Pendhar' }] },

{ date: '2024-01-12', t: 'Atal Setu opens', k: 'road', major: 1, at: [18.9811, 72.9169], wiki: 'Mumbai Trans Harbour Link', lm: 'Atal Setu', span: 24,
  d: 'The Prime Minister opens the Mumbai Trans Harbour Link, a six-lane bridge of about 21.8 km, 16.5 km of it over the sea, from Sewri to Chirle near Nhava Sheva. India’s longest sea bridge, it cost ₹17,843 crore.',
  src: [['PM inaugurates Atal Setu — Press Information Bureau', 'https://pib.gov.in/PressReleasePage.aspx?PRID=1995650'], ['Mumbai Trans Harbour Link — Wikipedia', W('Mumbai_Trans_Harbour_Link')]],
  fx: [{ road: SETU, c: 'orange', label: 'Atal Setu, 2024' }, { mark: [18.9987, 72.8600], label: 'Sewri' }, { mark: [18.9384, 73.0316], label: 'Chirle' }] },

{ date: '2024-01-12', t: 'Trains reach Uran', k: 'rail', at: [18.8784, 72.9525], wiki: 'Uran railway station', span: 18,
  d: 'On the same day the Prime Minister flags off the first train on the 14.6 km section from Kharkopar to Uran. It completes the 27 km suburban line from Belapur and Nerul, approved almost thirty years earlier.',
  src: [['Belapur–Seawoods–Uran line commissioned — ThePrint/PTI', 'https://theprint.in/india/approved-almost-30-years-ago-belapur-seawood-uran-line-commissioned-by-pm/1922003'], ['PM inaugurates projects in Navi Mumbai — pmindia.gov.in', 'https://www.pmindia.gov.in/en/news_updates/pm-inaugurates-dedicates-to-nation-and-lays-the-foundation-stone-of-multiple-development-projects-worth-more-than-rs-12700-crore-in-navi-mumbai-maharashtra/']],
  fx: [{ rail: 2024, c: 'gold', label: 'Kharkopar to Uran, 2024' }, { rail: 2018, c: 'white', label: 'Opened 2018' }, { mark: [18.8784, 72.9525], label: 'Uran' }] },

{ date: '2024-03-11', t: 'The Coastal Road', k: 'road', at: [18.9805, 72.8119], wiki: 'Coastal Road (Mumbai)', lm: 'Coastal Road', span: 10,
  d: 'The south-bound side of the Coastal Road opens between Worli and Marine Drive: 10.58 km on 111 hectares of reclaimed shore, with twin 2 km tunnels under Malabar Hill. The north-bound side opens as far as Haji Ali on 10 June.',
  src: [['Coastal Road — Wikipedia', W('Coastal_Road_(Mumbai)')], ['North-bound arm opens — Deccan Herald', 'https://www.deccanherald.com/india/maharashtra/35-km-north-bound-arm-of-mumbai-coastal-road-opens-for-vehicles-3101157']],
  fx: [{ road: COASTAL, c: 'orange', label: 'Coastal Road, 2024' }, { road: SEALINK, c: 'white', label: 'Sea Link' }, { road: '^Marine Drive$', c: 'white', label: 'Marine Drive' }] },

{ date: '2024-05-13', t: 'Hoarding falls at Ghatkopar', k: 'disaster', at: [19.0669, 72.9067], wiki: 'Ghatkopar', span: 5,
  d: 'In a dust storm at about 4.30 pm an advertising hoarding of 120 by 120 feet falls on a petrol pump at Chheda Nagar. 17 people die and about 75 are injured. The Corporation’s limit for hoardings is 40 by 40 feet.',
  src: [['Toll in hoarding collapse rises to 17 — Outlook', 'https://outlookindia.com/national/death-toll-in-ghatkopar-hoarding-collapse-incident-rises-to-17'], ['Toll rises to 16; BMC asks railways to remove oversized hoardings — Scroll', 'https://scroll.in/latest/1067946/mumbai-toll-in-billboard-collapse-rises-to-16-bmc-asks-railways-to-remove-oversized-hoardings']],
  fx: [{ zone: [19.0669, 72.9067, 0.3], c: 'red', label: 'Petrol pump, Chheda Nagar (approx.)' }, { road: 'Eastern Express', c: 'white', label: 'Eastern Express Highway' }] },

{ date: '2024-07-04', t: 'Victory parade on Marine Drive', k: 'sport', at: [18.9335, 72.8237], wiki: "2024 Men's T20 World Cup", span: 4,
  d: 'India’s T20 World Cup winners ride an open-top bus along Marine Drive from Nariman Point to Wankhede Stadium, where the cricket board gives them ₹125 crore. Estimates of the crowd reach 300,000; eleven people are taken to hospital.',
  src: [['11 taken to hospitals as sea of fans joins parade — The Tribune/PTI', 'https://www.tribuneindia.com/news/india/mumbai-11-taken-to-hospitals-as-sea-of-fans-joins-team-indias-victory-parade-636958'], ['Fans injured during victory parade — Gulf News', 'https://gulfnews.com/world/asia/india/video-several-fans-injured-during-indias-t20-world-cup-victory-parade-in-mumbai-1.1720147233490']],
  fx: [{ path: [NCPA, [18.9295, 72.8219], [18.9335, 72.8237], [18.9380, 72.8243], WANKHEDE], c: 'gold', label: 'Parade route (approx.)' }, { zone: [18.9389, 72.8258, 0.25], c: 'green', label: 'Wankhede Stadium' }] },

{ date: '2024-10-05', t: 'An underground metro', k: 'metro', major: 1, at: [19.0607, 72.8547], wiki: 'Aqua Line (Mumbai Metro)', span: 14,
  d: 'The Prime Minister opens the first section of Line 3, the city’s first underground metro: ten stations from Aarey JVLR past the airport to Bandra Kurla Complex. Passengers ride from 7 October.',
  src: [['Modi opens Mumbai metro Aqua Line — Railway Gazette', 'https://www.railwaygazette.com/urban/2024/10/10/modi-opens-mumbai-metro-aqua-line/'], ['Aqua Line (Line 3) — Wikipedia', W('Aqua_Line_(Mumbai_Metro)')]],
  fx: [{ metro: L3, where: ([lon, lat]) => lat > 19.059, label: 'Line 3: Aarey JVLR to BKC, 2024' }, { mark: [19.0607, 72.8547], label: 'Bandra Kurla Complex' }] },

{ date: '2024-10-10', t: 'Farewell to Ratan Tata', k: 'people', at: NCPA, wiki: 'Ratan Tata', span: 9,
  d: 'Ratan Tata, chairman of the Tata group from 1991 to 2012, dies on 9 October aged 86. He lies in state at the NCPA at Nariman Point, where thousands file past, and is cremated at Worli that evening with state honours.',
  src: [['Last rites held with state honours — Outlook', 'https://www.outlookindia.com/national/india-bids-farewell-to-ratan-tata-last-rites-held-in-mumbai-with-state-honours'], ['Ratan Tata — Wikipedia', W('Ratan_Tata')]],
  fx: [{ zone: [18.9251, 72.8206, 0.2], c: 'white', label: 'NCPA: lying in state' }, { arrow: [NCPA, [18.9550, 72.8120], [18.9828, 72.8089], [18.9938, 72.8187]], c: 'white', label: 'To Worli crematorium (route approx.)' }] },

{ date: '2024-12-05', t: 'Mahayuti sweeps Maharashtra', k: 'crown', at: [18.9403, 72.8317], wiki: '2024 Maharashtra Legislative Assembly election', whole: 1,
  d: 'In the state election of 20 November the BJP wins 132 of 288 seats, the Shiv Sena 57 and the NCP 41. Devendra Fadnavis is sworn in as Chief Minister for the third time at Azad Maidan, with Eknath Shinde and Ajit Pawar as deputies.',
  src: [['Fadnavis takes oath as Maharashtra CM — The Week', 'https://www.theweek.in/news/india/2024/12/05/fadnavis-takes-oath-as-maharashtra-cm-shinde-ajit-pawar-as-his-deputies.html'], ['2024 Maharashtra Legislative Assembly election — Wikipedia', W('2024_Maharashtra_Legislative_Assembly_election')]],
  fx: [{ zone: [18.9403, 72.8317, 0.3], c: 'orange', label: 'Azad Maidan: swearing-in' }, { mark: MANTRALAYA, label: 'Mantralaya' }] },

{ date: '2024-12-09', t: 'Bus crash at Kurla', k: 'disaster', at: [19.0702, 72.8795], wiki: 'Kurla', span: 5,
  d: 'About 9.30 pm a BEST electric bus on route 332 runs out of control on S.G. Barve Marg in Kurla West, hitting pedestrians and vehicles. Seven deaths and over 40 injuries are reported next day. The driver first drove an electric bus on 1 December.',
  src: [['Six killed, 49 injured in BEST bus crash — Business Standard', 'https://www.business-standard.com/india-news/mumbai-best-bus-crash-kurla-west-andheri-dead-injured-124121000189_1.html'], ['Death toll climbs to 7 — ThePrint/PTI', 'https://theprint.in/india/mumbai-best-bus-crash-death-toll-climbs-to-7-experts-examine-vehicle/2395945']],
  fx: [{ zone: [19.0702, 72.8795, 0.3], c: 'red', label: 'S.G. Barve Marg, Kurla West (approx.)' }] },

{ date: '2024-12-18', t: 'Ferry sunk off the Gateway', k: 'disaster', at: [18.9258, 72.8647], wiki: '2024 Mumbai boat accident', span: 14,
  d: 'A navy speedboat on engine trials rams the ferry Neelkamal, on its way from the Gateway of India to Elephanta, at about 4 pm. The ferry capsizes and 15 people die.',
  src: [['2024 Mumbai boat accident — Wikipedia', W('2024_Mumbai_boat_accident')], ['Navy speedboat crashes into ferry — Al Jazeera', 'https://www.aljazeera.com/news/2024/12/18/at-least-13-dead-after-naval-vessel-hits-passenger-boat-off-indias-mumbai']],
  fx: [{ path: [GATEWAY, [18.9258, 72.8647], [18.9600, 72.9350]], c: 'white', dash: 1, label: 'Ferry route to Elephanta (approx.)' }, { zone: [18.9258, 72.8647, 0.5], c: 'red', label: 'Collision' }] },

{ date: '2025-01-26', t: 'Coastal Road joins the Sea Link', k: 'road', at: [19.0171, 72.8123], wiki: 'Coastal Road (Mumbai)', span: 12,
  d: 'On Republic Day the Chief Minister opens the north-bound bridge from the Coastal Road onto the Bandra–Worli Sea Link, putting Bandra about 12 minutes from Marine Drive. From 15 August the road is open all night and 5.5 km of seafront promenade opens.',
  src: [['North-bound carriageway opens — Free Press Journal', 'https://www.freepressjournal.in/mumbai/mumbai-coastal-road-project-northbound-carriage-opens-reducing-bandra-marine-drive-travel-to-12-minutes'], ['Coastal Road to operate 24×7 from 15 August — Free Press Journal', 'https://www.freepressjournal.in/mumbai/mumbai-coastal-road-to-operate-247-from-august-15-worli-promenade-opens']],
  fx: [{ road: COASTAL, c: 'orange', label: 'Coastal Road' }, { road: SEALINK, c: 'gold', label: 'Sea Link' }, { mark: [19.0171, 72.8123], label: 'Worli connector' }] },

{ date: '2025-05-09', t: 'Line 3 reaches Worli', k: 'metro', at: [18.9978, 72.8177], wiki: 'Aqua Line (Mumbai Metro)', span: 12,
  d: 'Chief Minister Devendra Fadnavis opens the second section of the underground line, from Bandra Kurla Complex under the Mithi River and Dharavi to Acharya Atre Chowk at Worli. Passengers ride from 10 May.',
  src: [['Metro 3 services from BKC to Worli begin — Deccan Herald', 'https://www.deccanherald.com/amp/story/india%2Fmaharashtra%2Fmumbai-metro-3-services-from-bkc-to-worli-begin-3534311'], ['Aqua Line — Wikipedia', W('Aqua_Line_(Mumbai_Metro)')]],
  fx: [{ metro: L3, where: ([lon, lat]) => lat <= 19.059 && lat > 18.9975, label: 'BKC to Acharya Atre Chowk, May 2025' }, { metro: L3, where: ([lon, lat]) => lat > 19.059, c: 'white', label: 'Opened 2024' }] },

{ date: '2025-05-26', t: 'The earliest monsoon', k: 'disaster', at: [18.9070, 72.8090], wiki: 'Climate of Mumbai', whole: 1,
  d: 'The monsoon reaches Mumbai on 26 May, sixteen days early and the earliest onset in 75 years of records; the old mark was 29 May. Colaba’s 295 mm is its wettest May, passing 1918, and low-lying streets flood.',
  src: [['Monsoon enters Mumbai 16 days ahead of schedule — Business Today', 'https://www.businesstoday.in/india/story/75-year-old-record-shattered-monsoon-makes-lightning-entry-into-mumbai-16-days-ahead-of-schedule-477778-2025-05-26'], ['Earliest monsoon in 75 years — Free Press Journal', 'https://www.freepressjournal.in/mumbai/mumbai-rains-imd-issues-red-alert-until-may-27-as-city-records-earliest-monsoon-in-75-years-breaks-107-year-rainfall-record']],
  fx: [{ arrow: [[18.7400, 72.7400], [18.8800, 72.7900], [18.9600, 72.8200]], c: 'blue', label: 'Monsoon advances from the south-west' }, { zone: [18.9500, 72.8250, 4], c: 'blue', label: 'Island city: record May rain' }] },

{ date: '2025-06-09', t: 'Commuters fall at Mumbra', k: 'disaster', at: [19.1899, 73.0231], wiki: 'Mumbra railway station', span: 8,
  d: 'On the curve between Diva and Mumbra, passengers on the footboards of two crowded locals passing in opposite directions are knocked off. Four die that morning and a fifth on 19 June. The railways promise automatic doors on local trains.',
  src: [['Toll in local train tragedy rises to 5 — Deccan Herald', 'https://www.deccanherald.com/india/maharashtra/injured-commuter-dies-toll-in-local-train-tragedy-in-thane-rises-to-5-3593604'], ['Local trains to get automatic doors — Business Standard', 'https://www.business-standard.com/india-news/mumbai-local-trains-to-get-automatic-doors-after-deadly-collision-125060901128_1.html']],
  fx: [{ zone: [19.1899, 73.0231, 0.4], c: 'red', label: 'Near Mumbra station' }, { mark: [19.1888, 73.0414], label: 'Diva' }, { rail: 1854, c: 'white', label: 'Central line beyond Thane' }] },

{ date: '2025-07-21', t: 'Acquittals in the train bombings', k: 'civic', g: '11 July 2006 train bombings', at: [18.9312, 72.8305], wiki: 'Bombay High Court', span: 5,
  d: 'The Bombay High Court acquits all twelve men convicted in 2015 of the 2006 train bombings, five of them sentenced to death, saying the prosecution “utterly failed”. On 24 July the Supreme Court stays the judgment but does not send them back to jail.',
  src: [TRAINS06],
  fx: [{ mark: [18.9312, 72.8305], label: 'Bombay High Court' }, { rail: 1864, c: 'white', label: 'Western line' }] },

{ date: '2025-08-19', t: 'The monorail fails', k: 'metro', at: [19.0277, 72.8914], wiki: 'Mumbai Monorail', span: 11,
  d: 'In heavy rain an overloaded monorail train stalls near Mysore Colony; firemen bring down 582 passengers by ladder. After another breakdown on 15 September the line is shut from 20 September for new trains and signalling. In December 2026 it has not reopened.',
  src: [['582 passengers rescued — Khaleej Times', 'https://www.khaleejtimes.com/world/asia/mumbai-582-passengers-monorail-rescued'], ['Monorail suspended from 20 September — Business Standard', 'https://www.business-standard.com/india-news/mumbai-monorail-services-suspended-sept-20-technical-issues-125091601451_1.html'], ['Reopening status, December 2026 — HomeBazaar', 'https://www.homebazaar.com/knowledge/mumbai-monorail-reopening-date-2026-update/']],
  fx: [{ metro: MONO, c: 'red', label: 'Monorail: closed since 20 September 2025' }, { mark: [19.0277, 72.8914], label: 'Mysore Colony: train stalled' }] },

{ date: '2025-09-12', t: 'Elphinstone bridge comes down', k: 'road', at: PRABHADEVI, wiki: 'Prabhadevi railway station', span: 8,
  d: 'The road bridge over the railway at Prabhadevi, more than a century old, closes and demolition begins. A double-decker bridge will carry the 4.5 km Sewri–Worli connector from the Atal Setu; in December 2026 the target is May 2027.',
  src: [['Elphinstone bridge becomes history — ThePrint/PTI', 'https://theprint.in/india/mumbais-elphinstone-bridge-becomes-history-new-east-west-connector-to-rise/2897251'], ['Sewri–Worli connector targets May 2027 — Swarajya', 'https://swarajyamag.com/news-brief/mumbais-425-km-sewri-worli-connector-targets-may-2027-opening-elphinstone-bridge-work-nears-key-stage']],
  fx: [{ path: [[18.9988, 72.8544], PRABHADEVI, [19.0086, 72.8328], [19.0090, 72.8190]], c: 'gold', dash: 1, label: 'Sewri–Worli connector, under construction (approx.)' }, { road: SETU, c: 'white', label: 'Atal Setu' }, { mark: PRABHADEVI, label: 'Elphinstone bridge' }] },

{ date: '2025-10-08', t: 'A second airport', k: 'air', major: 1, at: NMIA, wiki: 'Navi Mumbai International Airport', lm: 'Navi Mumbai airport', span: 30,
  d: 'The Prime Minister inaugurates Navi Mumbai International Airport at Ulwe: a 3,700 m runway and a terminal for 20 million passengers a year. The same day he opens the last 11 km of Line 3 to Cuffe Parade, completing the 33.5 km underground line.',
  src: [['Navi Mumbai International Airport — Wikipedia', W('Navi_Mumbai_International_Airport')], ['PM inaugurates Metro Line 3 — Business Standard', 'https://www.business-standard.com/india-news/pm-modi-mumbai-metro-line-3-aqua-phase-route-stations-fare-details-125100800963_1.html']],
  fx: [{ zone: [18.9914, 73.0646, 1.6], c: 'blue', label: 'Navi Mumbai International Airport' }, { road: 'Navi Mumbai International Airport Road|Ulwe Flyover', c: 'orange', label: 'Airport road' }, { metro: L3, where: ([lon, lat]) => lat <= 18.9975, label: 'Line 3: on to Cuffe Parade' }, { road: SETU, c: 'white', label: 'Atal Setu' }] },

{ date: '2025-11-02', t: 'Women’s World Cup won', k: 'sport', at: DYP, wiki: "2025 Women's Cricket World Cup final", lm: 'DY Patil Stadium', span: 8,
  d: 'India beat South Africa by 52 runs at DY Patil Stadium in Nerul, before 39,555 people, to win the Women’s World Cup for the first time. Shafali Verma makes 87 and takes two wickets; Deepti Sharma takes 5 for 39.',
  src: [["2025 Women's Cricket World Cup final — Wikipedia", W("2025_Women's_Cricket_World_Cup_final")], ['Scorecard — ESPNcricinfo', 'https://www.espncricinfo.com/ci/engine/match/1490443.html']],
  fx: [{ zone: [19.0418, 73.0267, 0.35], c: 'green', label: 'DY Patil Stadium' }] },

{ date: '2025-12-25', t: 'First flights at Navi Mumbai', k: 'air', at: NMIA, wiki: 'Navi Mumbai International Airport', span: 30,
  d: 'IndiGo flight 6E460 from Bengaluru lands at 8 am, the new airport’s first commercial arrival. International flights begin on 15 July 2026 with a service to Abu Dhabi, and by the first anniversary it has handled about 4.7 million passengers.',
  src: [['Navi Mumbai airport kicks off commercial operations — Business Standard', 'https://www.business-standard.com/industry/aviation/navi-mumbai-airport-adani-flight-operations-indigo-aviation-125122500119_1.html'], ['4.7 million passengers ahead of first anniversary — The Hans India', 'https://www.thehansindia.com/business/navi-mumbai-airport-handles-47-mn-passengers-44947-mt-of-cargo-ahead-of-first-anniversary-1155367'], ['International flights from 15 July — Outlook Traveller', 'https://www.outlooktraveller.com/News/navi-mumbai-international-airport-to-take-off-internationally-from-july-15']],
  fx: [{ zone: [18.9914, 73.0646, 1.6], c: 'blue', label: 'Navi Mumbai International Airport' }, { zone: [19.0970, 72.8739, 1.2], c: 'white', label: 'Mumbai airport' }] },

{ date: '2026-01-16', t: 'The BJP takes the Corporation', k: 'crown', major: 1, at: [18.9407, 72.8342], wiki: '2026 Brihanmumbai Municipal Corporation election', whole: 1,
  d: 'In the first civic election since 2017, on 15 January, the BJP wins 89 of 227 wards and its ally the Shiv Sena 29; the Shiv Sena (UBT), in power for 25 years, wins 65. On 11 February Ritu Tawde of the BJP becomes mayor.',
  src: [['BJP largest party with 89; final numbers — Free Press Journal', 'https://www.freepressjournal.in/mumbai/mumbai-bmc-elections-2026-results-bjp-emerges-largest-party-with-89-wins-sena-ubt-follows-with-65-final-numbers-of-party-wise-victories-declared'], ['Ritu Tawde elected unopposed — ThePrint/PTI', 'https://theprint.in/india/mumbai-gets-bjp-mayor-after-44-years-as-ritu-tawde-gets-elected-unopposed/2851933/'], ['2026 BMC election — Wikipedia', W('2026_Brihanmumbai_Municipal_Corporation_election')]],
  fx: [{ zone: [18.9407, 72.8342, 0.25], c: 'orange', label: 'Corporation headquarters' }] },

{ date: '2026-03-05', t: 'A World Cup semi-final', k: 'sport', at: WANKHEDE, wiki: "2026 Men's T20 World Cup", span: 5,
  d: 'India beat England by seven runs at Wankhede in a T20 World Cup semi-final, 253 for 7 against 246 for 7; Sanju Samson makes 89 and Jacob Bethell 105. India go on to win the cup at Ahmedabad on 8 March.',
  src: [['India beat England to reach the final — Al Jazeera', 'https://www.aljazeera.com/sports/2026/3/5/india-beat-england-to-reach-t20-world-cup-final-as-sanju-stars-again'], ['India defeat New Zealand by 96 runs in the final — Al Jazeera', 'https://www.aljazeera.com/sports/2026/3/8/t20-world-cup-final-india-defeat-new-zealand-by-96-runs-for-third-title'], ["2026 Men's T20 World Cup — Wikipedia", W("2026_Men's_T20_World_Cup")]],
  fx: [{ zone: [18.9389, 72.8258, 0.25], c: 'green', label: 'Wankhede Stadium' }] },

{ date: '2026-04-07', t: 'Metro to Kashigaon and Mandale', k: 'metro', at: [19.2777, 72.8802], wiki: 'Kashigaon metro station', whole: 1,
  d: 'The Chief Minister opens two stretches: Line 9 from Dahisar East to Kashigaon, the first metro in Thane district, and Line 2B from Diamond Garden in Chembur to Mandale. Passengers ride from 8 April. Chembur station on 2B opens on 13 August.',
  src: [['Metro Lines 9 and 2B open for commuters — ThePrint/PTI', 'https://theprint.in/india/mumbai-metro-lines-9-and-2b-open-for-commuters/2899298'], ['Partial stretches of Lines 2B and 9 inaugurated — Indian Infrastructure', 'https://indianinfrastructure.com/2026/04/08/partial-stretches-of-mumbai-metro-lines-2b-and-line-9-inaugurated/'], ['Chembur station opens — Business Today', 'https://www.businesstoday.in/india/story/mumbai-metro-2b-chembur-station-opens-how-it-connects-metro-rail-monorail-549058-2026-08-13']],
  fx: [{ metro: L9, label: 'Line 9: Dahisar East to Kashigaon' }, { metro: L2, where: ([lon, lat]) => lat < 19.06 && lon > 72.889, label: 'Line 2B: Chembur to Mandale' }, { metro: L7, c: 'white', label: 'Line 7' }] },

{ date: '2026-07-05', t: 'Rain and a collapse at Mankhurd', k: 'disaster', at: [19.0482, 72.9317], wiki: 'Mankhurd', whole: 1,
  d: 'The monsoon arrives late, on 23 June, and in early July brings 200 to 300 mm a day; one gauge at Vikhroli records 310.6 mm. On 5 July an illegal four-storey building falls at Janata Nagar, Mankhurd, killing six people, five of them children.',
  src: [['Six killed as building collapses amid heavy rain — Scroll', 'https://scroll.in/latest/1094067/mumbai-six-killed-as-building-collapses-amid-heavy-rainfall-red-alert-in-place'], ['Red alert as 300 mm rain batters city — Business Today', 'https://www.businesstoday.in/amp/india/story/mumbai-rains-red-alert-remains-as-300-mm-rain-batters-city-bmc-urges-residents-to-stay-safe-541039-2026-07-05'], ['Monsoon onset drenches Mumbai — The Tribune', 'https://www.tribuneindia.com/news/india/monsoon-onset-drenches-mumbai-200-mm-rain-in-24-hrs-inundates-low-lying-areas-trains-hit/']],
  fx: [{ zone: [19.0482, 72.9317, 0.5], c: 'red', label: 'Mankhurd (Janata Nagar, locality approx.)' }, { zone: [19.1115, 72.9280, 1.2], c: 'blue', label: 'Vikhroli: 310.6 mm' }] },

{ date: '2026-09-08', t: 'Freight corridor reaches the port', k: 'rail', at: [18.9250, 72.9600], wiki: 'Western Dedicated Freight Corridor', whole: 1,
  d: 'The Prime Minister opens the last sections of the 1,506 km Western Dedicated Freight Corridor from Dadri, near Delhi, and by video flags off the first double-stack container train from Jawaharlal Nehru Port. Trials on the final 102 km finished on 31 March.',
  src: [['Western Dedicated Freight Corridor fully operational — Free Press Journal', 'https://www.freepressjournal.in/mumbai/western-dedicated-freight-corridor-fully-operational-boosting-indias-logistics-network'], ['PM flags off freight trains; corridor fully operational — India Shipping News', 'https://indiashippingnews.com/dfc/pm-modi-flags-off-freight-trains-from-four-wdfc-stations-as-indias-2800-km-dfc-network-becomes-fully-operational/'], ['Final trial run on JNPT–Saphale section — DeshGujarat', 'https://deshgujarat.com/2026/03/31/western-freight-corridor-fully-ready-dfccil-completes-final-trial-run-on-jnpt-saphale-section/']],
  fx: [{ path: [[19.3180, 72.9420], [19.2910, 72.9960], [19.2850, 73.0280], [19.2450, 73.0700], [19.2000, 73.0830], [19.1460, 73.0830], [19.0680, 73.0930], [19.0320, 73.1150], [18.9950, 73.1170], [18.9720, 73.1180], [18.9700, 73.1140], [18.9830, 73.0870], [18.9710, 73.0630], [18.9630, 73.0420], [18.9470, 73.0310], [18.9200, 73.0220], [18.9040, 72.9940], [18.9250, 72.9600]], c: 'gold', label: 'Freight corridor to the port (from OpenStreetMap, simplified)' }, { zone: [18.9448, 72.9471, 1.2], c: 'blue', label: 'Jawaharlal Nehru Port' }] },

{ date: '2026-10-12', t: 'Building begins for Dharavi', k: 'civic', at: DHARAVI, wiki: 'Dharavi', span: 6,
  d: 'A ground-breaking ceremony on 22 acres of railway land at Matunga starts ten towers with 10,432 flats, the first rehabilitation homes of the Adani-led redevelopment. Residents who arrived before 2000 are promised 350 sq ft flats; the first towers are due in 2029.',
  src: [['Adani begins construction of 10,432 Dharavi homes — Business Today', 'https://www.businesstoday.in/india/story/adani-begins-construction-of-10432-dharavi-homes-in-mumbai-when-will-residents-get-their-keys-561142-2026-10-12'], ['Puja performed for Dharavi rehabilitation homes — The Pioneer', 'https://dailypioneer.com/news/puja-performed-for-dharavi-rehabilitation-homes']],
  fx: [{ zone: [19.0378, 72.8536, 0.9], c: 'gold', label: 'Dharavi (the Matunga railway land adjoins it; not marked)' }] },

{ date: '2026-12-04', t: 'Tunnels under the national park', k: 'road', at: [19.2280, 72.9200], wiki: 'Thane–Borivali Twin Tunnel', span: 18,
  d: 'Boring machines are cutting two road tunnels beneath Sanjay Gandhi National Park. The 11.84 km Thane–Borivali link reports one kilometre tunnelled on 4 December; the Goregaon–Mulund Link Road began boring in August. Neither is expected to open before 2028.',
  src: [['Thane–Borivali tunnel crosses 1 km — Swarajya', 'https://swarajyamag.com/infrastructure/indias-longest-and-deepest-urban-road-tunnel-project-in-mumbai-crosses-1-km-tunneling-milestone-targets-20-minute-commute'], ['Goregaon–Mulund tunnel: TBM under the national park — Swarajya', 'https://swarajyamag.com/news-brief/mumbais-rs-14000-crore-tunnel-project-crosses-major-milestone-as-tbm-tulsi-digs-under-sanjay-gandhi-national-park'], ['Thane–Borivali Twin Tunnel — Wikipedia', W('Thane–Borivali_Twin_Tunnel')]],
  fx: [{ path: [[19.2384, 72.9756], [19.2170, 72.8668]], c: 'gold', dash: 1, label: 'Thane–Borivali tunnel, being bored (line approx.)' }, { path: [[19.1651, 72.8830], [19.1638, 72.9376]], c: 'orange', dash: 1, label: 'Goregaon–Mulund tunnel, being bored (line approx.)' }] },

{ date: '2026-12-22', t: 'Thane’s metro under inspection', k: 'metro', at: [19.2064, 72.9704], wiki: 'Green Line (Mumbai Metro)', span: 14,
  d: 'The metro safety commissioner begins inspecting the first part of Lines 4 and 4A: 10.5 km and ten stations along Ghodbunder Road from Cadbury Junction to Gaimukh. Targets of December 2025 and Diwali 2026 have passed; passengers are expected in early 2027.',
  src: [['CMRS trials begin on Lines 4 and 4A — Free Press Journal', 'https://freepressjournal.in/mumbai/thane-metro-connectivity-gets-closer-as-cmrs-trials-begin-on-lines-4-and-4a-joint-launch-with-lines-5-and-9-possible'], ['Thane–Mumbai metro: safety inspections begin — HomeBazaar', 'https://www.homebazaar.com/knowledge/thane-mumbai-metro/']],
  fx: [{ path: [[19.2064, 72.9704], [19.2116, 72.9758], [19.2241, 72.9774], [19.2308, 72.9767], [19.2384, 72.9756], [19.2506, 72.9733], [19.2587, 72.9701], [19.2674, 72.9667], [19.2768, 72.9582], [19.2844, 72.9468]], c: 'green', dash: 1, label: 'Line 4: Cadbury Junction to Gaimukh, on trial, not open' }, { mark: [19.2064, 72.9704], label: 'Cadbury Junction' }, { mark: [19.2844, 72.9468], label: 'Gaimukh' }] }
];
})();
