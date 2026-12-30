/* Kolkata junctions, 2000 – 2026. Coordinates are [lat, lon]. Sites from Wikipedia / OpenStreetMap. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const METRO = ['Kolkata Metro — Wikipedia', W('Kolkata_Metro')];
const WRITERS = [22.5737, 88.3496], NABANNA = [22.5676, 88.3135], EDEN = [22.5646, 88.3433];
const ESPLANADE = [22.5645, 88.3499], STADIUM = [22.5690, 88.4091], AIRPORT = [22.6547, 88.4467];
const HOWRAH = [22.5829, 88.3428], SEALDAH = [22.5680, 88.3711], RGKAR = [22.6044, 88.3784];
const SINGUR = [22.81, 88.23];                 // off the map to the north-west: used only as an arrow tail
const BLUE = 'North-South|Blue Line', GREEN = 'East-West', PURPLE = 'Joka-Esplanade', ORANGE = 'New Garia - Airport', YELLOW = 'Noapara-Barasat';

window.EVENTS5 = [
/* ───────────── 2000 – 2009 ───────────── */
{ date: '2001-01-01', t: 'Calcutta becomes Kolkata', k: 'civic', major: 1, at: WRITERS, wiki: 'Kolkata', whole: 1,
  d: 'The state government’s change of the city’s English name takes effect: Calcutta is officially Kolkata, matching the Bengali pronunciation. The corporation and the police follow; the High Court and the university keep “Calcutta”.',
  src: [['Kolkata, etymology — Wikipedia', W('Kolkata#Etymology')]],
  fx: [{ mark: WRITERS, label: 'Writers’ Buildings, state secretariat' }] },

{ date: '2001-03-15', t: 'The Eden Gardens Test', k: 'sport', at: EDEN, wiki: 'Eden Gardens', span: 6,
  d: 'Made to follow on, India beat Australia by 171 runs on the fifth day. V.V.S. Laxman scores 281 and Harbhajan Singh takes a hat-trick, ending Australia’s run of 16 straight Test wins.',
  src: [['Australia in India 2000–01 — Wikipedia', W('Australian_cricket_team_in_India_in_2000–01')]],
  fx: [{ zone: [22.5646, 88.3433, 0.3], c: 'green', label: 'Eden Gardens' }] },

{ date: '2002-01-22', t: 'Attack on the American Center', k: 'disaster', at: [22.5513, 88.3493], wiki: '2002 attack on American cultural centre in Kolkata', span: 5,
  d: 'Gunmen on motorcycles fire on the police guard outside the American Center on Chowringhee early in the morning. Four constables and a private security guard are killed and about 20 people are wounded.',
  src: [['2002 attack on American cultural centre — Wikipedia', W('2002_attack_on_American_cultural_centre_in_Kolkata')]],
  fx: [{ zone: [22.5513, 88.3493, 0.25], c: 'red', label: 'American Center' }] },

{ date: '2003-08-19', t: 'Flyovers over the south', k: 'road', at: [22.5433, 88.3661], wiki: 'AJC Bose Road & APC Road', span: 8,
  d: 'Chief Minister Buddhadeb Bhattacharjee opens the AJC Bose Road flyover, about 2.5 km from Park Circus to the Victoria Memorial’s south gate, built with Japanese loans. With the Gariahat flyover it begins two decades of flyover building.',
  src: [['AJCB flyover to be inaugurated today, 19 Aug 2003 — Projects Today', 'https://www.projectstoday.ai/News/ACJB-Flyover-to-be-inaugurated-today']],
  fx: [{ road: 'Acharya Jagadish Chandra Bose Flyover', c: 'orange', label: 'AJC Bose Road flyover, 2003' }, { road: 'Gariahat Flyover', c: 'gold', label: 'Gariahat flyover' }] },

{ date: '2006-01', t: 'Kolkata station opens at Chitpur', k: 'rail', at: [22.6013, 88.3841], wiki: 'Kolkata railway station', lm: 'Kolkata station', span: 8,
  d: 'A new long-distance rail terminal is inaugurated on the old Chitpur yard to relieve Howrah and Sealdah. Its foundation stone was laid in May 2003.',
  src: [['Kolkata railway station — Wikipedia', W('Kolkata_railway_station')]],
  fx: [{ zone: [22.6013, 88.3841, 0.4], c: 'gold', label: 'Kolkata (Chitpur) terminal' }, { mark: HOWRAH, label: 'Howrah' }, { mark: SEALDAH, label: 'Sealdah' }] },

{ date: '2006-01-31', t: 'Sector V gets a township', k: 'tech', at: [22.5769, 88.4339], wiki: 'Salt Lake Sector-V', lm: 'Sector V', span: 9,
  d: 'The state announces the Nabadiganta Industrial Township Authority to run Salt Lake’s Sector V, about 430 acres of software parks at the edge of the wetlands. TCS, Wipro and others make it eastern India’s main IT district.',
  src: [['Salt Lake Sector-V — Wikipedia', W('Salt_Lake_Sector-V')]],
  fx: [{ zone: [22.5769, 88.4339, 1.0], c: 'blue', label: 'Sector V (Nabadiganta)' }, { mark: [22.5785, 88.4284], label: 'Wipro' }, { mark: [22.5713, 88.4369], label: 'TCS' }] },

{ date: '2006-12-04', t: 'A fast at Esplanade for Singur', k: 'people', major: 1, g: 'Singur and Nandigram', at: ESPLANADE, wiki: 'Tata Nano Singur controversy', span: 8,
  d: 'Mamata Banerjee begins a 26-day hunger strike at Esplanade against the acquisition of 997 acres of farmland at Singur, about 40 km north-west and off this map, for Tata’s small-car plant. Land now drives the city’s politics.',
  src: [['Tata Nano Singur controversy — Wikipedia', W('Tata_Nano_Singur_controversy')]],
  fx: [{ arrow: [SINGUR, [22.70, 88.285], [22.62, 88.325], ESPLANADE], c: 'red', label: 'From Singur, off the map to the north-west' }, { zone: [22.5645, 88.3499, 0.3], c: 'gold', label: 'Fast at Esplanade, 4–29 December' }] },

{ date: '2007-07', t: 'Nivedita Setu opens', k: 'road', at: [22.6523, 88.3533], wiki: 'Nivedita Setu', lm: 'Nivedita Setu', span: 14,
  d: 'A second road bridge, 880 m long, opens at Dakshineswar beside the old Bally bridge. It carries the Belghoria Expressway across the Hooghly, joining the airport side to the national highways without passing through the city.',
  src: [['Nivedita Setu — Wikipedia', W('Nivedita_Setu')], ['Belghoria Expressway — Wikipedia', W('Belghoria_Expressway')]],
  fx: [{ road: 'Belghoria Expressway', c: 'orange', label: 'Belghoria Expressway' }, { mark: [22.6523, 88.3533], label: 'Nivedita Setu' }] },

{ date: '2007-11-14', t: 'Writers and artists march', k: 'people', g: 'Singur and Nandigram', at: [22.5745, 88.3645], wiki: 'Nandigram violence', span: 6,
  d: 'After police firing kills 14 villagers at Nandigram in March and renewed violence in November, tens of thousands walk in silence from College Square to Esplanade. Many of the city’s writers, artists and film-makers break with the Left Front.',
  src: [['Intellectuals lead silent procession — Oneindia/UNI', 'https://www.oneindia.com/2007/11/14/intellectuals-lead-silent-procession-protesting-nandigram-violence-1195065406.html'], ['Nandigram violence — Wikipedia', W('Nandigram_violence')]],
  fx: [{ path: [[22.5745, 88.3645], [22.5725, 88.3587], [22.5670, 88.3542], ESPLANADE], c: 'white', label: 'Silent march, College Square to Esplanade (approx.)' }] },

{ date: '2008-10-03', t: 'Tata takes the Nano away', k: 'industry', g: 'Singur and Nandigram', at: WRITERS, wiki: 'Tata Nano', whole: 1,
  d: 'After two years of protest, Ratan Tata announces at a press conference in Kolkata that the nearly finished Nano factory will leave Singur; it moves to Gujarat. The Left Front’s plan to bring industry back to the region collapses.',
  src: [['Tata Nano Singur controversy — Wikipedia', W('Tata_Nano_Singur_controversy')]],
  fx: [{ arrow: [SINGUR, [22.78, 88.19]], c: 'red', label: 'Singur plant, off the map: abandoned' }] },

{ date: '2009-05-25', t: 'Cyclone Aila', k: 'disaster', at: [22.5675, 88.3700], wiki: 'Cyclone Aila', whole: 1,
  d: 'Aila comes ashore south of the city with winds of about 110 km/h and passes over it. At least 18 people die in Kolkata, thousands of trees fall and all transport stops.',
  src: [['Cyclone Aila — Wikipedia', W('Cyclone_Aila')]],
  fx: [{ arrow: [[22.38, 88.30], [22.48, 88.33], [22.58, 88.36], [22.70, 88.40]], c: 'blue', label: 'Path of the storm (approx.)' }] },

{ date: '2009-08-22', t: 'Metro reaches Garia', k: 'metro', at: [22.4642, 88.3806], wiki: 'Kavi Nazrul metro station', span: 10,
  d: 'The first extension since 1995 opens: an elevated line south from Tollygunge to Garia Bazar. The old terminus is renamed Mahanayak Uttam Kumar and the new one Kavi Nazrul.',
  src: [['Blue Line — Wikipedia', W('Blue_Line_(Kolkata_Metro)')], METRO],
  fx: [{ metro: BLUE, where: ([lon, lat]) => lat < 22.4955 && lon < 88.3815, label: 'Tollygunge to Garia Bazar, 2009' }] },

/* ───────────── 2010 – 2019 ───────────── */
{ date: '2010-03-23', t: 'Stephen Court fire', k: 'disaster', at: [22.5524, 88.3522], wiki: 'Stephen Court fire', span: 5,
  d: 'Fire takes hold in the upper floors of Stephen Court, an old block of offices and flats at 18A Park Street. 43 people die, some jumping from windows, and about 20 are injured.',
  src: [['Stephen Court fire — Wikipedia', W('Stephen_Court_fire')]],
  fx: [{ zone: [22.5524, 88.3522, 0.2], c: 'red', label: 'Stephen Court, Park Street' }] },

{ date: '2010-10-07', t: 'Metro to New Garia', k: 'metro', at: [22.4723, 88.3983], wiki: 'Kavi Subhash metro station', span: 10,
  d: 'The line reaches Kavi Subhash at New Garia, beside the Sealdah South railway, making 23 stations. The first two air-conditioned trains enter service the same day.',
  src: [['Blue Line — Wikipedia', W('Blue_Line_(Kolkata_Metro)')], METRO],
  fx: [{ metro: BLUE, where: ([lon, lat]) => lat < 22.48 && lon > 88.380, label: 'Garia Bazar to New Garia, 2010' }] },

{ date: '2011-05-20', t: '34 years of Left rule end', k: 'crown', major: 1, at: WRITERS, wiki: 'Mamata Banerjee', span: 6,
  d: 'Mamata Banerjee is sworn in as Chief Minister at Raj Bhavan and walks to Writers’ Buildings. Her Trinamool Congress, which took the Corporation in June 2010, has defeated the Left Front that governed West Bengal since 1977.',
  src: [['Mamata Banerjee — Wikipedia', W('Mamata_Banerjee')], ['Trinamool sweeps Kolkata civic polls, June 2010 — Business Standard', 'https://www.business-standard.com/article/economy-policy/west-bengal-civic-polls-trinamool-sweeps-kolkata-110060200159_1.html']],
  fx: [{ path: [[22.5673, 88.3474], [22.5700, 88.3486], WRITERS], c: 'gold', label: 'Raj Bhavan to Writers’ Buildings' }] },

{ date: '2011-12-09', t: 'AMRI hospital fire', k: 'disaster', at: [22.5126, 88.3654], wiki: '2011 AMRI Hospital fire', span: 6,
  d: 'Smoke from a basement where inflammable material was stored spreads through a private hospital at Dhakuria at about 3.30 am. 89 people die, most of them patients; the licence is cancelled and directors are taken into custody.',
  src: [['2011 AMRI Hospital fire — Wikipedia', W('2011_AMRI_Hospital_fire')]],
  fx: [{ zone: [22.5126, 88.3654, 0.25], c: 'red', label: 'AMRI Hospital, Dhakuria' }] },

{ date: '2012-05-27', t: 'Knight Riders win the IPL', k: 'sport', at: EDEN, wiki: 'Eden Gardens', span: 6,
  d: 'Kolkata Knight Riders, whose home ground is Eden Gardens, beat Chennai Super Kings in the final at Chennai for their first title. They win again in 2014 and 2024.',
  src: [['2012 Indian Premier League — Wikipedia', W('2012_Indian_Premier_League')], ['Kolkata Knight Riders — Wikipedia', W('Kolkata_Knight_Riders')]],
  fx: [{ zone: [22.5646, 88.3433, 0.3], c: 'purple', label: 'Eden Gardens, home ground' }] },

{ date: '2012-12-29', t: 'Eco Park opens', k: 'park', at: [22.5989, 88.4669], wiki: 'Eco Park, New Town', lm: 'Eco Park', span: 12,
  d: 'A 480-acre park around a 104-acre lake opens in New Town, the planned city laid out on farmland and fisheries north-east of Salt Lake since the late 1990s.',
  src: [['Eco Park — Wikipedia', W('Eco_Park,_New_Town')], ['New Town, Kolkata — Wikipedia', W('New_Town,_Kolkata')]],
  fx: [{ zone: [22.5989, 88.4669, 0.9], c: 'green', label: 'Eco Park' }, { road: 'Biswa Bangla Sarani', c: 'white', label: 'New Town main road' }] },

{ date: '2013-01-20', t: 'A new airport terminal', k: 'air', at: AIRPORT, wiki: 'Netaji Subhas Chandra Bose International Airport', lm: 'Airport terminal', span: 12,
  d: 'An integrated terminal of 233,000 sq m for domestic and international flights is inaugurated at Dum Dum, at a cost of ₹2,325 crore. Airlines complete the move from the old terminals on 16 March.',
  src: [['Netaji Subhas Chandra Bose International Airport — Wikipedia', W('Netaji_Subhas_Chandra_Bose_International_Airport')]],
  fx: [{ zone: [22.6547, 88.4467, 1.1], c: 'blue', label: 'New integrated terminal' }, { road: 'Kazi Nazrul Islam Avenue', c: 'white', label: 'VIP Road' }] },

{ date: '2013-07-10', t: 'Metro extends to Noapara', k: 'metro', at: [22.6397, 88.3940], wiki: 'Noapara metro station and depot', span: 9,
  d: 'An elevated extension of about 2 km opens north from Dum Dum to Noapara, beside the depot. It becomes the junction for the later lines to Dakshineswar and the airport.',
  src: [['Blue Line — Wikipedia', W('Blue_Line_(Kolkata_Metro)')], METRO],
  fx: [{ metro: BLUE, where: ([lon, lat]) => lat > 22.6215 && lat < 22.6405, label: 'Dum Dum to Noapara, 2013' }] },

{ date: '2013-10-05', t: 'The secretariat crosses the river', k: 'crown', at: NABANNA, wiki: 'Nabanna (building)', lm: 'Nabanna', span: 9,
  d: 'The Chief Minister inaugurates Nabanna, a 14-storey block in Howrah built for a garment park, as the secretariat while Writers’ Buildings is restored. The government is still there thirteen years later.',
  src: [['Nabanna — Wikipedia', W('Nabanna_(building)')]],
  fx: [{ arrow: [WRITERS, [22.5720, 88.3300], NABANNA], c: 'gold', label: 'Secretariat moves to Howrah' }] },

{ date: '2014-10-12', t: 'Indian Super League kicks off', k: 'sport', at: STADIUM, wiki: 'Salt Lake Stadium', span: 8,
  d: 'The new football league’s first match is played at Salt Lake Stadium, where Atlético de Kolkata beat Mumbai City 3–0. Kolkata win the first title in December.',
  src: [['2014 Indian Super League — Wikipedia', W('2014_Indian_Super_League')]],
  fx: [{ zone: [22.5690, 88.4091, 0.4], c: 'green', label: 'Salt Lake Stadium' }] },

{ date: '2015-10-09', t: 'Maa flyover', k: 'road', at: [22.5433, 88.3661], wiki: 'Maa Flyover', lm: 'Maa flyover', span: 10,
  d: 'The Parama Island flyover, named Maa, opens from the EM Bypass to Park Circus after five years of work, at ₹460 crore. Arms added in 2016 and 2019 join it to the AJC Bose Road flyover.',
  src: [['Maa Flyover — Wikipedia', W('Maa_Flyover')]],
  fx: [{ road: 'Maa Flyover', c: 'orange', label: 'Maa flyover, 2015' }, { road: 'Eastern Metropolitan Bypass|EM Bypass', c: 'white', label: 'EM Bypass' }, { road: 'Acharya Jagadish Chandra Bose Flyover', c: 'gold', label: 'AJC Bose Road flyover' }] },

{ date: '2016-03-31', t: 'Vivekananda Road flyover collapses', k: 'disaster', major: 1, at: [22.5864, 88.3583], wiki: '2016 Kolkata flyover collapse', span: 5,
  d: 'A 150 m steel span of a flyover under construction since 2009 falls on the crowded Rabindra Sarani crossing near Girish Park at 12.40 pm. 27 people die and at least 80 are injured.',
  src: [['2016 Kolkata flyover collapse — Wikipedia', W('2016_Kolkata_flyover_collapse')]],
  fx: [{ zone: [22.5864, 88.3583, 0.25], c: 'red', label: 'Collapsed span' }] },

{ date: '2017-10-28', t: 'A World Cup final', k: 'sport', at: STADIUM, wiki: 'Salt Lake Stadium', lm: 'Salt Lake Stadium', span: 8,
  d: 'England beat Spain 5–2 in the final of the FIFA U-17 World Cup at the rebuilt Salt Lake Stadium, before a crowd of more than 66,000. It is the first FIFA tournament held in India.',
  src: [['2017 FIFA U-17 World Cup — Wikipedia', W('2017_FIFA_U-17_World_Cup')]],
  fx: [{ zone: [22.5690, 88.4091, 0.4], c: 'green', label: 'Salt Lake Stadium' }] },

{ date: '2018-09-04', t: 'Majerhat bridge collapses', k: 'disaster', at: [22.5180, 88.3230], wiki: '2018 Kolkata bridge collapse', span: 7,
  d: 'A section of the road bridge over the railway at Majerhat falls at about 4.45 pm, killing three people and injuring at least 25. Behala and the south-west lose their main road to the centre for two years.',
  src: [['2018 Kolkata bridge collapse — Wikipedia', W('2018_Kolkata_bridge_collapse')]],
  fx: [{ zone: [22.5180, 88.3230, 0.25], c: 'red', label: 'Majerhat bridge' }, { road: 'Diamond Harbour Road', c: 'white', label: 'Diamond Harbour Road' }] },

{ date: '2019-02-02', t: 'A gate for New Town', k: 'civic', at: [22.5786, 88.4717], wiki: 'New Town Gate', lm: 'Biswa Bangla Gate', span: 10,
  d: 'The Chief Minister opens Biswa Bangla Gate, a 55 m arch with a gallery, over a rotary on New Town’s main road. Beside it stands the convention centre opened in 2017.',
  src: [['Biswa Bangla Gate — Wikipedia', W('New_Town_Gate')], ['Convention centre — Wikipedia', W('New_Town_Convention_Centre')]],
  fx: [{ road: 'Biswa Bangla Sarani', c: 'gold', label: 'Biswa Bangla Sarani' }, { mark: [22.5786, 88.4717], label: 'Biswa Bangla Gate' }, { mark: [22.5828, 88.4741], label: 'Convention centre' }] },

{ date: '2019-08-31', t: 'Bowbazar sinks', k: 'disaster', at: [22.5687, 88.3632], wiki: 'Bowbazar', span: 5,
  d: 'A machine boring the East-West Metro tunnel hits an aquifer under Bowbazar on the night of 31 August (some sources say 1 September). Houses crack and fall and hundreds of residents are moved out; more subsidence follows in 2022.',
  src: [['Green Line — Wikipedia', W('Green_Line_(Kolkata_Metro)')]],
  fx: [{ zone: [22.5687, 88.3632, 0.3], c: 'red', label: 'Subsidence over the tunnel' }, { metro: GREEN, where: ([lon]) => lon > 88.350 && lon < 88.370, label: 'Tunnel delayed until 2025' }] },

{ date: '2019-11-22', t: 'India’s first pink-ball Test', k: 'sport', at: EDEN, wiki: 'Day/night cricket', span: 6,
  d: 'Eden Gardens stages India’s first day-night Test, against Bangladesh, played with a pink ball. India win inside three days.',
  src: [['Bangladesh in India 2019–20 — Wikipedia', W('Bangladeshi_cricket_team_in_India_in_2019–20')]],
  fx: [{ zone: [22.5646, 88.3433, 0.3], c: 'pink', label: 'Eden Gardens' }] },

/* ───────────── 2020 – 2026 ───────────── */
{ date: '2020-01-12', t: 'The port is renamed', k: 'water', at: [22.5369, 88.3157], wiki: 'Port of Kolkata', span: 9,
  d: 'At the port’s 150th anniversary the Prime Minister announces that Kolkata Port Trust will be named after Syama Prasad Mookerjee. The river port at Kidderpore and Garden Reach has been run by a port trust since 1870.',
  src: [['Port of Kolkata — Wikipedia', W('Port_of_Kolkata')]],
  fx: [{ mark: [22.5369, 88.3157], label: 'Kidderpore Dock' }, { mark: [22.5418, 88.3003], label: 'Netaji Subhas Dock' }] },

{ date: '2020-02-13', t: 'East-West Metro opens', k: 'metro', major: 1, at: [22.5809, 88.4291], wiki: 'Green Line (Kolkata Metro)', span: 9,
  d: 'The city’s second metro line opens after eleven years of work: an elevated section from Salt Lake Sector V to Salt Lake Stadium. On 4 October it is extended to Phoolbagan, its first underground station.',
  src: [['Green Line — Wikipedia', W('Green_Line_(Kolkata_Metro)')], METRO],
  fx: [{ metro: GREEN, where: ([lon]) => lon > 88.403, label: 'Sector V to Salt Lake Stadium, February 2020' }, { metro: GREEN, where: ([lon]) => lon > 88.390 && lon <= 88.403, c: 'gold', label: 'To Phoolbagan, October 2020' }] },

{ date: '2020-03-25', t: 'Lockdown', k: 'disaster', at: HOWRAH, wiki: 'COVID-19 pandemic in West Bengal', whole: 1,
  d: 'The national Covid-19 lockdown stops suburban trains, the metro, buses and flights. From May special trains bring migrant workers home through Howrah and other stations; the metro restarts in September and suburban trains in November.',
  src: [['COVID-19 pandemic in West Bengal — Wikipedia', W('COVID-19_pandemic_in_West_Bengal')]],
  fx: [{ zone: [22.5829, 88.3428, 0.5], c: 'white', label: 'Howrah station' }, { zone: [22.5680, 88.3711, 0.5], c: 'white', label: 'Sealdah station' }] },

{ date: '2020-05-20', t: 'Cyclone Amphan', k: 'disaster', major: 1, at: [22.5675, 88.3700], wiki: 'Cyclone Amphan', whole: 1,
  d: 'Amphan makes landfall near Bakkhali and passes close to the city; the airport records winds of 133 km/h and is flooded. At least 19 people die in Kolkata, thousands of trees fall and power is out for days in places.',
  src: [['Cyclone Amphan — Wikipedia', W('Cyclone_Amphan')]],
  fx: [{ arrow: [[22.38, 88.40], [22.50, 88.44], [22.62, 88.48], [22.76, 88.52]], c: 'blue', label: 'Path of the storm (approx.)' }, { zone: [22.6547, 88.4467, 1.1], c: 'blue', label: 'Airport flooded' }] },

{ date: '2020-12-03', t: 'Jai Hind bridge at Majerhat', k: 'road', at: [22.5180, 88.3230], wiki: '2018 Kolkata bridge collapse', lm: 'Jai Hind bridge', span: 7,
  d: 'The Chief Minister opens a new four-lane bridge, 650 m long and costing about ₹312 crore, where the old one fell in 2018. Reports of the day give 3 December; Wikipedia gives 4 December.',
  src: [['Mamata inaugurates Jai Hind bridge — The Tribune', 'https://www.tribuneindia.com/news/nation/mamata-banerjee-inaugurates-jai-hind-bridge-blasts-railways-179471']],
  fx: [{ road: 'Majherhat Flyover', c: 'orange', label: 'Jai Hind (Majerhat) bridge' }, { road: 'Diamond Harbour Road', c: 'white', label: 'Diamond Harbour Road' }] },

{ date: '2021-02-22', t: 'Metro reaches Dakshineswar', k: 'metro', at: [22.6540, 88.3637], wiki: 'Dakshineswar metro station', span: 9,
  d: 'The Prime Minister inaugurates the 4.1 km extension from Noapara through Baranagar to Dakshineswar; passengers ride from the next day. The north–south line is complete at about 32 km.',
  src: [['Blue Line — Wikipedia', W('Blue_Line_(Kolkata_Metro)')], METRO],
  fx: [{ metro: BLUE, where: ([lon, lat]) => lat > 22.6395 && lon < 88.3945, label: 'Noapara to Dakshineswar, 2021' }] },

{ date: '2021-05-02', t: 'Trinamool wins a third term', k: 'crown', at: NABANNA, wiki: '2021 West Bengal Legislative Assembly election', whole: 1,
  d: 'Counted during the second Covid wave, the election gives the Trinamool Congress 213 of the 292 seats decided, against a strong BJP challenge. Mamata Banerjee is sworn in for a third term on 5 May.',
  src: [['2021 West Bengal Legislative Assembly election — Wikipedia', W('2021_West_Bengal_Legislative_Assembly_election')]],
  fx: [{ mark: NABANNA, label: 'Nabanna, secretariat' }] },

{ date: '2021-12-15', t: 'Durga Puja on UNESCO’s list', k: 'temple', major: 1, at: [22.5959, 88.3652], wiki: 'Durga Puja in Kolkata', whole: 1,
  d: 'UNESCO’s committee, meeting in Paris, inscribes “Durga Puja in Kolkata” on its list of intangible cultural heritage. The autumn festival fills the city with about 3,000 community pandals.',
  src: [['Durga Puja in Kolkata — Wikipedia', W('Durga_Puja_in_Kolkata')]],
  fx: [{ zone: [22.5959, 88.3652, 0.6], c: 'gold', label: 'Kumartuli and Sovabazar, idol-makers’ quarter (approx.)' }] },

{ date: '2021-12-19', t: 'Trinamool sweeps the Corporation', k: 'crown', at: [22.5675, 88.3700], wiki: '2021 Kolkata Municipal Corporation election', whole: 1,
  d: 'The Trinamool Congress wins 134 of the 144 wards; the BJP takes three. Firhad Hakim, mayor since 2018, continues. The wards include Joka, added in 2012 as numbers 142 to 144.',
  src: [['2021 Kolkata Municipal Corporation election — Wikipedia', W('2021_Kolkata_Municipal_Corporation_election')], ['Ward No. 144 — Wikipedia', W('Ward_No._144,_Kolkata_Municipal_Corporation')]],
  fx: [{ zone: [22.4523, 88.3018, 1.6], c: 'gold', label: 'Joka wards, added 2012' }] },

{ date: '2022-07-11', t: 'East-West Metro reaches Sealdah', k: 'metro', at: [22.5664, 88.3700], wiki: 'Sealdah metro station', span: 8,
  d: 'The underground section from Phoolbagan to Sealdah is inaugurated on 11 July and opens to passengers on 14 July, linking Salt Lake’s offices to the busiest suburban rail terminus.',
  src: [['Green Line — Wikipedia', W('Green_Line_(Kolkata_Metro)')], METRO],
  fx: [{ metro: GREEN, where: ([lon]) => lon >= 88.370 && lon <= 88.390, label: 'Phoolbagan to Sealdah, 2022' }, { mark: SEALDAH, label: 'Sealdah station' }] },

{ date: '2022-12-30', t: 'Purple Line opens at Joka', k: 'metro', at: [22.4522, 88.3018], wiki: 'Purple Line (Kolkata Metro)', span: 12,
  d: 'The Prime Minister inaugurates, by video, the first section of the Joka–Esplanade line: six elevated stations along Diamond Harbour Road from Joka through Behala to Taratala.',
  src: [['Purple Line — Wikipedia', W('Purple_Line_(Kolkata_Metro)')], METRO],
  fx: [{ metro: PURPLE, where: ([lon, lat]) => lat < 22.5085, label: 'Joka to Taratala, 2022' }] },

{ date: '2023-04-12', t: 'A train under the Hooghly', k: 'metro', at: [22.5834, 88.3403], wiki: 'Howrah metro station', span: 6,
  d: 'A metro rake crosses beneath the Hooghly for the first time, on a trial run from Mahakaran to Howrah Maidan. The 520 m river section is India’s first under-river metro tunnel; Howrah station, about 33 m down, is the country’s deepest.',
  src: [['Kolkata Metro’s maiden run under the Hooghly — Gulf News/PTI', 'https://gulfnews.com/world/asia/india/kolkata-metro-creates-history-with-maiden-run-through-tunnel-under-river-hooghly-1.1681441508534']],
  fx: [{ metro: GREEN, where: ([lon]) => lon < 88.351, c: 'gold', label: 'Trial run under the river' }] },

{ date: '2023-04-13', t: 'Dhana Dhanya auditorium', k: 'civic', at: [22.5302, 88.3394], wiki: 'Dhanadhanya Auditorium', lm: 'Dhana Dhanya', span: 7,
  d: 'The Chief Minister opens a conch-shaped auditorium at Alipore with a main hall of about 2,000 seats, built for about ₹440 crore. Most reports give 13 April; Wikipedia gives 23 April.',
  src: [['Mamata Banerjee inaugurates new auditorium — The Hans India', 'https://www.thehansindia.com/news/national/mamata-banerjee-inaugurates-new-auditorium-in-kolkata-792821']],
  fx: [{ zone: [22.5302, 88.3394, 0.3], c: 'gold', label: 'Dhana Dhanya, Alipore' }] },

{ date: '2024-03-06', t: 'Metro under the river', k: 'metro', major: 1, at: [22.5839, 88.3340], wiki: 'Howrah Maidan metro station', span: 14,
  d: 'The Prime Minister inaugurates three sections: Howrah Maidan–Esplanade under the Hooghly, Kavi Subhash–Hemanta Mukhopadhyay on the new Orange Line, and Taratala–Majerhat on the Purple Line. The river section carries passengers from 15 March.',
  src: [['PM inaugurates connectivity projects in Kolkata — narendramodi.in', 'https://www.narendramodi.in/prime-minister-narendra-modi-inaugurates-and-lays-foundation-stone-for-multiple-connectivity-projects-worth-rs-15400-crores-in-kolkata-west-bengal'], ['Modi inaugurates three sections — Railway Gazette', 'https://www.railwaygazette.com/metro/modi-inaugurates-three-sections-of-metro-in-kolkata/66179.article'], METRO],
  fx: [{ metro: GREEN, where: ([lon]) => lon < 88.351, label: 'Under the Hooghly: Howrah Maidan to Esplanade' }, { metro: ORANGE, where: ([lon, lat]) => lat < 22.5155, label: 'Orange Line: Kavi Subhash to Hemanta Mukhopadhyay' }, { metro: PURPLE, where: ([lon, lat]) => lat >= 22.5075 && lat < 22.5200, label: 'Purple Line: Taratala to Majerhat' }] },

{ date: '2024-05-26', t: 'A title and a cyclone', k: 'sport', at: EDEN, wiki: 'Cyclone Remal', whole: 1,
  d: 'Kolkata Knight Riders win their third IPL title, in Chennai, on the night Cyclone Remal comes ashore to the south-east. Kolkata records 146 mm of rain; the airport is shut for 21 hours and metro services are disrupted.',
  src: [['2024 Indian Premier League final — Wikipedia', W('2024_Indian_Premier_League_final')], ['Cyclone Remal ravages parts of Bengal — The Tribune', 'https://www.tribuneindia.com/news/india/cyclone-remal-ravages-parts-of-bengal-heavy-rains-continue-to-batter-region-625239']],
  fx: [{ arrow: [[22.38, 88.58], [22.44, 88.54]], c: 'blue', label: 'Cyclone Remal, landfall to the south-east' }, { zone: [22.6547, 88.4467, 1.1], c: 'blue', label: 'Airport closed 21 hours' }] },

{ date: '2024-08-14', t: 'Reclaim the Night', k: 'people', major: 1, g: 'R.G. Kar protests', at: RGKAR, wiki: '2024 Kolkata rape and murder', whole: 1,
  d: 'After the rape and murder of a trainee doctor on duty at R.G. Kar Medical College on 9 August, women lead midnight marches across the city. The High Court has sent the case to the CBI; the Supreme Court takes it up on 18 August.',
  src: [['2024 Kolkata rape and murder — Wikipedia', W('2024_Kolkata_rape_and_murder')]],
  fx: [{ zone: [22.6044, 88.3784, 0.4], c: 'red', label: 'R.G. Kar Medical College' }, { mark: [22.5745, 88.3645], label: 'College Square' }, { mark: ESPLANADE, label: 'Esplanade' }] },

{ date: '2024-09-17', t: 'Doctors’ sit-in forces changes', k: 'people', g: 'R.G. Kar protests', at: [22.5706, 88.4264], wiki: '2024 Kolkata rape and murder', span: 12,
  d: 'Junior doctors, on strike since August, march on the police headquarters at Lalbazar and then camp outside the health department at Swasthya Bhawan in Salt Lake. After talks with the Chief Minister the police commissioner is removed on 17 September.',
  src: [['2024 Kolkata rape and murder — Wikipedia', W('2024_Kolkata_rape_and_murder')], ['Doctors to continue cease-work despite SC order — Business Today', 'https://www.businesstoday.in/amp/india/story/rg-kar-case-junior-medics-to-continue-cease-work-despite-sc-order-to-resume-services-by-5-pm-445178-2024-09-10']],
  fx: [{ zone: [22.5706, 88.4264, 0.3], c: 'white', label: 'Sit-in at Swasthya Bhawan' }, { mark: [22.5725, 88.3524], label: 'Lalbazar police headquarters' }] },

{ date: '2024-09-23', t: 'The trams are to go', k: 'rail', at: [22.5636, 88.3512], wiki: 'Trams in Kolkata', span: 12,
  d: 'The transport minister says the tramway, begun with horse cars in 1873, will be withdrawn except for a heritage loop between Esplanade and the Maidan, because trams slow traffic. No date is fixed and the matter is before the High Court.',
  src: [['Bengal to discontinue trams barring one stretch — Deccan Herald', 'https://www.deccanherald.com/india/west-bengal/bengal-govt-to-discontinue-tram-service-in-kolkata-barring-one-short-stretch-3204290']],
  fx: [{ path: [[22.5636, 88.3512], [22.5745, 88.3645], [22.6001, 88.3729]], c: 'white', dash: 1, label: 'Esplanade–Shyambazar tram route (approx.)' }, { path: [[22.5636, 88.3512], [22.5434, 88.3660], [22.5194, 88.3651]], c: 'white', dash: 1, label: 'Esplanade–Gariahat tram route (approx.)' }] },

{ date: '2025-01-20', t: 'Life sentence at Sealdah court', k: 'civic', g: 'R.G. Kar protests', at: [22.5655, 88.3697], wiki: '2024 Kolkata rape and murder', span: 6,
  d: 'The sessions court at Sealdah, which on 18 January convicted a police civic volunteer of the R.G. Kar rape and murder, sentences him to imprisonment for life and does not award the death penalty.',
  src: [['2024 Kolkata rape and murder — Wikipedia', W('2024_Kolkata_rape_and_murder')]],
  fx: [{ mark: [22.5655, 88.3697], label: 'Sealdah court' }, { mark: RGKAR, label: 'R.G. Kar Medical College' }] },

{ date: '2025-04-29', t: 'Burrabazar hotel fire', k: 'disaster', at: [22.5794, 88.3630], wiki: 'Burrabazar', span: 5,
  d: 'Fire and smoke fill the six-storey Rituraj Hotel at Mechuapatti in the evening. 14 people die, most by suffocation; investigators find no working alarms or sprinklers, and the fire clearance had lapsed.',
  src: [['Hotel blaze in Kolkata kills 14 — NBC News', 'https://www.nbcnews.com/world/asia/hotel-blaze-india-kolkata-kills-14-rcna203650'], ['Rituraj Hotel and norms violations — The Wire', 'https://m.thewire.in/article/government/kolkata-rituraj-hotel-reports-norms-violations-urban-safety-gap']],
  fx: [{ zone: [22.5794, 88.3630, 0.25], c: 'red', label: 'Rituraj Hotel, Mechuapatti (street located)' }] },

{ date: '2025-08-22', t: 'Three metro lines extended', k: 'metro', major: 1, at: [22.6462, 88.4359], wiki: 'Yellow Line (Kolkata Metro)', whole: 1,
  d: 'The Prime Minister opens the Yellow Line from Noapara to Jai Hind station at the airport, the Sealdah–Esplanade tunnel that completes the Green Line from Howrah Maidan to Sector V, and the Orange Line on to Beleghata.',
  src: [['PM flags off three metro routes in Kolkata — The Tribune', 'https://www.tribuneindia.com/news/india/pm-flags-off-3-new-metro-routes-in-kolkata-expected-to-ease-congestion-on-choked-roads'], ['Three stretches inaugurated — Indian Infrastructure', 'https://indianinfrastructure.com/2025/08/25/union-government-inaugurates-three-stretches-under-kolkata-metro-project/']],
  fx: [{ metro: YELLOW, where: ([lon]) => lon < 88.440, label: 'Yellow Line: Noapara to the airport' }, { metro: GREEN, where: ([lon]) => lon > 88.3495 && lon < 88.3705, label: 'Green Line: Sealdah to Esplanade' }, { metro: ORANGE, where: ([lon, lat]) => lat >= 22.5145 && lat < 22.5515, label: 'Orange Line: to Beleghata' }] },

{ date: '2025-09-23', t: 'Record rain before the Pujas', k: 'disaster', at: [22.5675, 88.3700], wiki: 'September 2025 Kolkata cloudburst', whole: 1,
  d: 'The weather office records 251.4 mm of rain in 24 hours, the most in a day since 1986, days before Durga Puja. Streets, rail yards and metro stations flood; ten to twelve people die, most of them electrocuted in standing water.',
  src: [['IMD press release, 23 September 2025', 'https://internal.imd.gov.in/press_release/20250923_pr_4321.pdf'], ['At least 12 dead as record rain floods Kolkata — Dawn/Reuters', 'https://www.dawn.com/news/1944310']],
  fx: [{ zone: [22.5450, 88.3700, 6.5], c: 'blue', label: 'City-wide flooding' }] },

{ date: '2025-12-13', t: 'Chaos at the Messi event', k: 'sport', at: STADIUM, wiki: 'Salt Lake Stadium', span: 8,
  d: 'Lionel Messi leaves Salt Lake Stadium after about twenty minutes, hidden from most ticket-holders by a crowd on the pitch. Spectators tear up seats and climb the fences; the Chief Minister apologises.',
  src: [['Angry fans vandalise stadium after Messi’s early departure — Al Jazeera', 'https://www.aljazeera.com/gallery/2025/12/14/angry-fans-vandalise-india-stadium-after-messis-early-departure']],
  fx: [{ zone: [22.5690, 88.4091, 0.4], c: 'red', label: 'Salt Lake Stadium' }] },

{ date: '2026-01-26', t: 'Anandapur warehouse fire', k: 'disaster', at: [22.5106, 88.4194], wiki: 'Anandapur, Kolkata', span: 8,
  d: 'Fire destroys warehouses at Nazirabad, east of the EM Bypass, with workers inside. The toll rises to 21 and then 27 as remains are recovered over the following days, and more people stay missing; an owner is arrested over safety lapses.',
  src: [['Toll rises to 21 — Deccan Herald', 'https://www.deccanherald.com/amp/story/india%2Fwest-bengal%2Ftoll-rises-to-21-in-bengal-fire-28-still-missing-prohibitory-orders-imposed-3878545'], ['Toll rises to 27 — Free Press Journal', 'https://www.freepressjournal.in/india/kolkata-anandapur-warehouse-fire-toll-rises-to-27-sit-formed-to-probe-factory-irregularities-and-negligence'], ['Families await DNA mapping — The Quint', 'https://www.thequint.com/amp/story/news/india/wow-momo-fire-migrant-worker-deaths-safety-lapses-families-left-waiting']],
  fx: [{ zone: [22.5106, 88.4194, 0.4], c: 'red', label: 'Nazirabad warehouses (road located)' }, { road: 'Eastern Metropolitan Bypass|EM Bypass', c: 'white', label: 'EM Bypass' }] },

{ date: '2026-03-02', t: 'Kalyani Expressway opens', k: 'road', at: [22.6532, 88.4061], wiki: 'Kalyani Expressway', span: 26,
  d: 'The Chief Minister opens the rebuilt Kalyani Expressway, 44 km of signal-free road with 21 flyovers from the Belghoria Expressway at Nimta north towards Kalyani. Reports put the cost between ₹2,500 and ₹3,500 crore.',
  src: [['Mamata to inaugurate 44.2-km Kalyani Expressway — Millennium Post', 'https://www.millenniumpost.in/bengal/mamata-to-inaugurate-442-km-kalyani-expressway-on-march-2-649970'], ['Kalyani Expressway inaugurated — Hindusthan Samachar', 'https://english.hindusthansamachar.in//Encyc/2026/3/2/West-Bengal-Chief-Minister-Mam.php']],
  fx: [{ road: 'Kalyani Expressway', c: 'orange', label: 'Kalyani Expressway, rebuilt 2026' }, { road: 'Belghoria Expressway', c: 'white', label: 'Belghoria Expressway' }] },

{ date: '2026-03-04', t: 'World Cup semi-final at Eden', k: 'sport', at: EDEN, wiki: 'Eden Gardens', span: 6,
  d: 'New Zealand beat South Africa by nine wickets in a T20 World Cup semi-final at Eden Gardens; Finn Allen’s 33-ball hundred is the fastest in the tournament’s history. India, who beat West Indies here on 1 March, win the cup.',
  src: [["2026 Men's T20 World Cup — Wikipedia", W("2026_Men's_T20_World_Cup")], ['New Zealand reach T20 World Cup final — Al Jazeera', 'https://www.aljazeera.com/sports/2026/3/4/south-africa-annihilate-new-zealand-to-reach-t20-world-cup-final']],
  fx: [{ zone: [22.5646, 88.3433, 0.3], c: 'green', label: 'Eden Gardens' }] },

{ date: '2026-05-09', t: 'The BJP takes Bengal', k: 'crown', major: 1, at: [22.5535, 88.3440], wiki: '2026 West Bengal Legislative Assembly election', whole: 1,
  d: 'After polling on 23 and 29 April, the BJP wins 207 of the 293 seats counted on 4 May, ending fifteen years of Trinamool rule. Suvendu Adhikari, who defeated Mamata Banerjee in Bhabanipur, is sworn in at the Brigade Parade Ground.',
  src: [['Suvendu Adhikari sworn in — Outlook', 'https://www.outlookindia.com/national/suvendu-adhikari-sworn-in-as-west-bengals-first-bjp-chief-minister'], ['2026 West Bengal Legislative Assembly election — Wikipedia', W('2026_West_Bengal_Legislative_Assembly_election')]],
  fx: [{ zone: [22.5535, 88.3440, 0.6], c: 'orange', label: 'Brigade Parade Ground (approx.)' }, { mark: NABANNA, label: 'Nabanna, secretariat' }] },

{ date: '2026-06-08', t: 'The Corporation is dissolved', k: 'civic', at: [22.5675, 88.3700], wiki: 'Kolkata Municipal Corporation', whole: 1,
  d: 'Mayor Firhad Hakim resigns and no successor is elected; the state dissolves the board and puts the municipal commissioner in charge. A law in August raises the wards from 144 to 209, and on 30 November the Supreme Court stays the election notice.',
  src: [['KMC board dissolved — GKToday', 'https://www.gktoday.in/kolkata-municipal-corporation-board-dissolved/'], ['Supreme Court stays KMC election notice — Bar and Bench', 'https://www.barandbench.com/news/supreme-court-stays-kolkata-municipal-corporation-elections-until-calcutta-hc-decides-validity-of-delimitation'], ['2026 Kolkata Municipal Corporation election — Wikipedia', W('2026_Kolkata_Municipal_Corporation_election')]],
  fx: [{ zone: [22.5450, 88.3700, 6.5], c: 'white', label: 'Corporation area, under an administrator' }] },

{ date: '2026-07-01', t: 'A plan to bring trams back', k: 'rail', at: [22.5636, 88.3512], wiki: 'Trams in Kolkata', whole: 1,
  d: 'The new transport minister reverses the 2024 decision: battery-run, air-conditioned trams are to return on up to 70 old routes after a survey by RITES, with a line proposed from Dakshineswar to Kalighat. Two routes are running; no dates are set.',
  src: [['Trams to make a comeback — The Week', 'https://www.theweek.in/news/india/2026/07/01/kolkata-heritage-trams-revival-college-street.amp.html']],
  fx: [{ path: [[22.6540, 88.3637], [22.6001, 88.3729], [22.5636, 88.3512], [22.5169, 88.3458]], c: 'green', dash: 1, label: 'Proposed Dakshineswar–Kalighat tram (not built; route approx.)' }] },

{ date: '2026-08-11', t: 'Purple Line tunnels reach Victoria', k: 'metro', at: [22.5451, 88.3426], wiki: 'Purple Line (Kolkata Metro)', span: 9,
  d: 'The second boring machine breaks through at Victoria station, finishing the twin tunnels from Kidderpore begun in 2025. The 5 km underground section from Mominpur to Esplanade is still being built; one report expects trains in 2028.',
  src: [['TBM Divya breaks through at Victoria — Swarajya', 'https://swarajyamag.com/infrastructure/kolkata-metros-purple-line-hits-key-milestone-as-tbm-divya-breaks-through-at-victoria-station-after-10-months-of-tunnelling']],
  fx: [{ metro: PURPLE, where: ([lon, lat]) => lat > 22.5200, c: 'purple', label: 'Majerhat to Esplanade, under construction' }, { mark: [22.5451, 88.3426], label: 'Victoria station site, at the Memorial' }] },

{ date: '2026-10-10', t: 'Trial trains reach Sector V', k: 'metro', at: [22.5811, 88.4300], wiki: 'Orange Line (Kolkata Metro)', span: 10,
  d: 'Trial runs begin on the 4.5 km Orange Line section from Beleghata to IT Centre at Sector V, past Chingrighata, where a gap in the viaduct held up the line for years. In late December it still awaits safety clearance.',
  src: [['Beleghata–Sector V stretch likely by year-end — ThePrint/PTI', 'https://theprint.in/india/kolkata-metros-beleghata-sector-v-stretch-likely-to-be-inaugurated-by-year-end/3104284/'], ['Orange Line — Wikipedia', W('Orange_Line_(Kolkata_Metro)')]],
  fx: [{ metro: ORANGE, where: ([lon, lat]) => lat >= 22.5505 && lat < 22.5850, c: 'gold', label: 'Beleghata to IT Centre: on trial, not open' }, { mark: [22.5568, 88.4123], label: 'Chingrighata' }] },

{ date: '2026-12-04', t: 'Nabanna becomes Seva Bhawan', k: 'crown', at: NABANNA, wiki: "Writers' Building", span: 9,
  d: 'The cabinet renames the Howrah secretariat Seva Bhawan; the promised return to Writers’ Buildings waits on repairs. On 9 December a state committee recommends new names for 22 city roads, among them Lenin Sarani. None is yet approved.',
  src: [['Bengal renames Nabanna as Seva Bhawan — The Week/PTI', 'https://www.theweek.in/wire-updates/national/2026/12/04/bengal-govt-renames-state-secretariat-nabanna-as-seva-bhawan0.html'], ['22 Kolkata roads to be renamed — The Federal', 'https://thefederal.com/category/states/east/west-bengal/bengal-bjp-govt-to-rename-22-kolkata-roads-lenin-marx-to-go-265619'], ['Road renaming recommendations — Organiser', 'https://organiser.org/2026/12/10/431817/bharat/west-bengal/goodbye-lenin-marx-kolkata-to-honour-ayodhya-ram-mandir-movement-kothari-brothers-in-major-street-renaming-push/']],
  fx: [{ path: [NABANNA, [22.5720, 88.3300], WRITERS], c: 'gold', dash: 1, label: 'Planned return to Writers’ Buildings (not yet made)' }, { mark: NABANNA, label: 'Seva Bhawan (Nabanna)' }] }
];
})();
