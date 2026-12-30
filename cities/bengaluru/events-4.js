/* Junctions, 2000 – 2026. Coordinates are [lat, lon]. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const METRO = ['Namma Metro — Wikipedia', W('Namma_Metro')];
const BMRCL = ['Bangalore Metro Rail Corporation', 'https://english.bmrc.co.in/'];
const KIA = [13.1989, 77.7068], CHINNA = [12.9788, 77.5996];
window.EVENTS4 = [
{ date: '2000-07-30', t: 'Rajkumar is kidnapped; the city shuts', k: 'people', at: [12.9770, 77.5790], wiki: 'Kidnapping of Rajkumar', whole: 1,
  d: 'The forest brigand Veerappan abducts the Kannada film star Dr Rajkumar from his farmhouse in Tamil Nadu. Bengaluru closes down for days amid riots, and stays tense for the 108 days he is held.',
  src: [], fx: [{ zone: [12.9770, 77.5790, 2.5], c: 'red', label: 'Shutdown and street violence' }] },

{ y: 2001.4, disp: '2001', t: 'Manyata Tech Park breaks ground', k: 'tech', at: [13.0450, 77.6200], lm: 'Manyata Tech Park', wiki: 'Manyata Embassy Business Park', span: 12,
  d: 'A developer begins an office park beside Nagawara lake on the northern ring road. It grows to about 300 acres and around 150,000 workers — and makes Hebbal a commuter bottleneck.',
  src: [], fx: [{ zone: [13.0450, 77.6200, 0.9], c: 'blue', label: 'Manyata' }] },

{ y: 2002.5, disp: '2002', t: 'The ring is closed', k: 'road', major: 1, at: [12.9560, 77.7010], wiki: 'Outer Ring Road, Bengaluru', whole: 1,
  d: 'The last stretches of the Outer Ring Road open. The eastern arc from K.R. Puram to Silk Board, running through villages and lake beds, will hold more office space than the old centre within a decade.',
  src: [['Outer Ring Road — Citizen Matters', 'https://citizenmatters.in/outer-ring-road-construction-work-traffic/']],
  fx: [{ road: 'Outer Ring Road', c: 'orange', label: 'Outer Ring Road complete, about 60 km' }, { zone: [12.9350, 77.6900, 2.2], c: 'blue', label: 'Future tech corridor' }] },

{ y: 2002.8, disp: '2002', t: 'Cauvery Stage IV, phase 1', k: 'water', at: [12.9090, 77.5480], wiki: 'Bangalore Water Supply and Sewerage Board', span: 30,
  d: 'A fourth pipeline is commissioned with Japanese loans; its second phase follows in 2012. New suburbs beyond the old corporation limits still rely on borewells and tankers.',
  src: [['Bengaluru water supply stages — Indian Infrastructure', 'https://indianinfrastructure.com/2016/11/08/supply-deficit-2/']],
  fx: [{ arrow: [[12.76, 77.40], [12.84, 77.48], [12.92, 77.555]], c: 'blue', label: 'Fourth Cauvery pipeline' }] },

{ y: 2003.3, disp: '2003', t: 'Hebbal flyover', k: 'road', at: [13.0358, 77.5970], lm: 'Hebbal flyover', wiki: "Hebbal, Bengaluru", span: 8,
  d: 'A multi-loop interchange opens where Bellary Road meets the ring road, at the edge of Hebbal lake. Sources give 2003 for the opening; it has been widened repeatedly since.',
  src: [], fx: [{ zone: [13.0358, 77.5970, 0.5], c: 'orange', label: 'Hebbal interchange' }] },

{ y: 2003.9, disp: '2003', t: 'K.R. Puram cable-stayed bridge', k: 'road', at: [13.0010, 77.6750], lm: 'K.R. Puram bridge', wiki: 'Krishnarajapuram', span: 8,
  d: 'A cable-stayed bridge carries Old Madras Road over the Chennai railway line beside the tin factory — the gateway to Whitefield, and soon one of the city’s worst jams.',
  src: [], fx: [] },

{ y: 2004.5, disp: '2004', t: 'The first big mall', k: 'civic', at: [12.9345, 77.6113], lm: 'The Forum', wiki: 'The Forum (shopping mall)', span: 7,
  d: 'The Forum opens on Hosur Road in Koramangala with a multiplex and food court. Malls, pubs and call-centre salaries reshape the old pensioners’ city.', src: [], fx: [] },

{ y: 2005.5, disp: 'July 2005', t: 'Work starts on a new airport', k: 'air', at: KIA, wiki: 'Kempegowda International Airport', span: 44,
  d: 'After fifteen years of planning, construction begins on a greenfield airport at Devanahalli, 35 km north of the centre. Land along Bellary Road starts changing hands.',
  src: [], fx: [{ zone: [13.1989, 77.7068, 3.0], c: 'blue', label: 'Airport site, about 4,000 acres' }, { road: 'Ballari Road|Bellary Road', c: 'white', label: 'Bellary Road' }] },

{ y: 2005.8, disp: 'October 2005', t: 'The lakes take their valleys back', k: 'disaster', at: [12.9000, 77.6300], wiki: 'Bellandur', span: 16,
  d: 'Record October rain floods layouts built on tank beds and storm drains along Hosur Road and in the south-east. It is the first of the floods that return in 2017 and 2022.',
  src: [], fx: [{ zone: [12.9000, 77.6300, 2.0], c: 'blue', label: 'Flooded layouts' }, { zone: [12.9350, 77.6680, 1.6], c: 'blue', label: 'Bellandur valley' }] },

{ date: '2005-12-28', t: 'Shooting at the Indian Institute of Science', k: 'disaster', at: [13.0135, 77.5680], wiki: '2005 Indian Institute of Science shooting', span: 6,
  d: 'A gunman fires on delegates leaving a conference at the J.N. Tata Auditorium, killing a visiting professor from Delhi. It is the first terror attack on the city.', src: [], fx: [] },

{ date: '2006-04-12', t: 'Rajkumar dies; riots at the funeral', k: 'people', at: [13.0150, 77.5370], wiki: 'Rajkumar (actor)', span: 14,
  d: 'The city’s most loved public figure dies at his home in Sadashivanagar. The next day grief turns to rioting along the funeral route to Kanteerava Studios; eight people are killed, seven of them in police firing.',
  src: [], fx: [{ arrow: [[13.0070, 77.5800], [12.9700, 77.5930], [12.9900, 77.5550], [13.0150, 77.5370]], c: 'white', label: 'Funeral procession' }] },

{ y: 2006.45, disp: 'June 2006', t: 'NICE Road opens', k: 'road', at: [12.8700, 77.5600], wiki: 'Bengaluru–Mysore Infrastructure Corridor', whole: 1,
  d: 'The first 9 km of a private tolled peripheral road opens near Mysore Road, over the state government’s objections; in the following years it extends to 41 km, from Hosur Road round to Tumkur Road. Agreed in 1995, it has been fought over in court ever since.',
  src: [], fx: [{ road: 'NICE', c: 'orange', label: 'NICE peripheral and link roads' }] },

{ date: '2006-06-24', t: 'Foundation stone for the metro', k: 'metro', at: [12.9756, 77.6070], wiki: 'Namma Metro', span: 14,
  d: 'Prime Minister Manmohan Singh lays the stone for Namma Metro: two lines crossing at Majestic, 33 km in the first phase, later stretched to 42. M.G. Road loses its boulevard to the viaduct.',
  src: [METRO, BMRCL], fx: [{ metro: 'Reach 1$|Reach-1$', label: 'Reach 1: Baiyappanahalli – M.G. Road, first to be built' }] },

{ date: '2007-01-16', t: 'Bruhat Bengaluru', k: 'crown', major: 1, at: [12.9668, 77.5872], wiki: 'Bruhat Bengaluru Mahanagara Palike', whole: 1,
  d: 'The corporation swallows seven city municipalities, one town municipality and 110 villages. The city’s area trebles overnight to more than 700 km²; the pipes, drains and roads take decades to follow. This is the boundary drawn on the map.',
  src: [], fx: [{ zone: [12.9716, 77.5946, 8.5], c: 'gold', label: 'Old corporation, 226 km² (approximate)' }] },

{ date: '2008-05-24', t: 'The airport moves to Devanahalli', k: 'air', major: 1, at: KIA, lm: 'Kempegowda Intl Airport', wiki: 'Kempegowda International Airport', span: 46,
  d: 'Bengaluru International Airport opens and HAL airport closes to airlines the same night. The city’s front door moves 35 km north; Bellary Road becomes its showpiece, and the north its next frontier.',
  src: [['Kempegowda International Airport', 'https://www.bengaluruairport.com/']],
  fx: [{ arrow: [[12.9500, 77.6680], [13.03, 77.63], [13.12, 77.66], [13.1989, 77.7068]], c: 'blue', label: 'Flights move from HAL to Devanahalli' }, { zone: [12.9500, 77.6680, 1.2], c: 'white', label: 'HAL airport, closed to airlines' }] },

{ date: '2008-07-25', t: 'Serial blasts', k: 'disaster', war: 1, at: [12.9220, 77.6180], wiki: '2008 Bangalore serial blasts', span: 18,
  d: 'Nine low-intensity bombs go off within about an hour along Hosur Road, Mysore Road and in the centre. A woman waiting at a bus shelter in Madivala is killed and some twenty people are injured.',
  src: [], fx: [{ mark: [12.9220, 77.6180], c: 'red', label: 'Madivala' }, { mark: [12.9430, 77.6080], c: 'red', label: 'Adugodi' }, { mark: [12.9420, 77.5250], c: 'red', label: 'Nayandahalli' }, { mark: [12.9700, 77.5960], c: 'red', label: 'Mallya Hospital road' }, { mark: [12.9580, 77.6000], c: 'red', label: 'Langford Road' }] },

{ date: '2010-01-22', t: 'An expressway over Hosur Road', k: 'road', at: [12.8800, 77.6450], wiki: 'Electronic City', span: 18,
  d: 'A 9.9 km elevated tollway opens from Silk Board to Electronic City, cutting an hour’s crawl to fifteen minutes — for those who pay.',
  src: [], fx: [{ road: 'Electronic City Flyover', c: 'orange', label: 'Elevated expressway, 9.9 km' }] },

{ date: '2010-02-23', t: 'Carlton Towers fire', k: 'disaster', at: [12.9605, 77.6470], wiki: "Carlton Towers", span: 6,
  d: 'Fire in an office block on Old Airport Road kills nine people, some of whom jump from upper floors. Locked exits and missing fire clearances are found across the city’s new offices.', src: [], fx: [] },

{ date: '2010-04-17', t: 'Bombs outside an IPL match', k: 'disaster', at: CHINNA, wiki: '2010 Bangalore stadium bombing', span: 5,
  d: 'Two bombs explode at the gates of Chinnaswamy Stadium before a Royal Challengers game, injuring fifteen.', src: [], fx: [] },

{ date: '2011-10-20', t: 'Namma Metro opens', k: 'metro', major: 1, at: [12.9756, 77.6070], lm: 'M.G. Road station', wiki: 'Purple Line (Namma Metro)', span: 12,
  d: 'South India’s first metro begins with 6.7 km of viaduct from Baiyappanahalli to M.G. Road. It is short, but it works, and it is full from the first day.',
  src: [METRO, BMRCL], fx: [{ metro: 'Reach 1$|Reach-1$', label: 'Purple Line, Reach 1: 6.7 km' }] },

{ date: '2012-08-15', t: 'The north-east exodus', k: 'people', at: [12.9781, 77.5695], wiki: "2012 Assam violence", span: 9,
  d: 'Text-message rumours of reprisal attacks send some thirty thousand migrants from the north-eastern states to the City station in three days; special trains are run to Guwahati. Most come back within weeks.',
  src: [], fx: [{ zone: [12.9781, 77.5695, 0.4], c: 'orange', label: 'Bangalore City station' }, { arrow: [[12.9781, 77.5695], [13.00, 77.66], [13.03, 77.80]], c: 'white', label: 'Special trains to Guwahati' }] },

{ y: 2012.8, disp: 'October 2012', t: 'The garbage crisis', k: 'disaster', at: [13.0800, 77.7400], wiki: 'Bruhat Bengaluru Mahanagara Palike', whole: 1,
  d: 'Villagers at Mandur and Mavallipura block the trucks that dump the city’s waste on them. Rubbish piles up on every street for weeks, and the “garden city” gets a new nickname.',
  src: [], fx: [{ zone: [13.0800, 77.7400, 1.2], c: 'red', label: 'Mandur landfill' }, { zone: [13.1150, 77.5400, 1.0], c: 'red', label: 'Mavallipura landfill' }] },

{ date: '2013-04-17', t: 'Blast near the BJP office', k: 'disaster', at: [13.0030, 77.5700], wiki: '2013 Bangalore blast', span: 6,
  d: 'A motorcycle bomb explodes in Malleswaram weeks before state elections, injuring sixteen people, half of them policemen.', src: [], fx: [] },

{ date: '2014-03-01', t: 'The Green Line opens', k: 'metro', at: [13.0050, 77.5560], wiki: 'Green Line (Namma Metro)', span: 12,
  d: 'The north–south line starts from Sampige Road in Malleswaram to Peenya Industry, extended to Nagasandra in May 2015. Factory workers and Malleswaram families share it.',
  src: [METRO], fx: [{ metro: 'Reach 3$|Reach 3A|Reach 3B', label: 'Green Line: Sampige Road – Peenya (2014) – Nagasandra (2015)' }] },

{ date: '2014-11-01', t: 'Bangalore is officially Bengaluru', k: 'crown', major: 1, at: [12.9796, 77.5907], wiki: 'Bangalore', whole: 1,
  d: 'On the state’s formation day the anglicised spelling is dropped for the Kannada name — the one cut into the Begur stone eleven centuries ago.', src: [], fx: [] },

{ date: '2014-12-28', t: 'Church Street blast', k: 'disaster', at: [12.9750, 77.6050], wiki: "Church Street, Bengaluru", span: 5,
  d: 'A crude bomb outside a restaurant on Church Street kills a woman and injures others on a Sunday evening.', src: [], fx: [] },

{ y: 2015.4, disp: 'May 2015', t: 'Bellandur lake foams and burns', k: 'disaster', at: [12.9350, 77.6680], wiki: 'Bellandur Lake', span: 12,
  d: 'Toxic froth from the city’s largest lake spills on to the road at Yemalur, and patches of it catch fire. The lake receives a third or more of the city’s sewage, untreated. It burns again in 2017 and 2018.',
  src: [], fx: [{ zone: [12.9350, 77.6680, 1.6], c: 'red', label: 'Bellandur lake' }, { zone: [12.9400, 77.7300, 1.2], c: 'red', label: 'Varthur lake, downstream' }] },

{ date: '2015-11-16', t: 'Purple Line west', k: 'metro', at: [12.9650, 77.5350], wiki: 'Purple Line (Namma Metro)', span: 12,
  d: 'A second isolated stretch opens from Magadi Road to Mysore Road through Vijayanagar, waiting for the tunnel that will join it to the east.',
  src: [METRO], fx: [{ metro: 'Reach 2$', label: 'Purple Line: Magadi Road – Mysore Road' }] },

{ date: '2016-04-29', t: 'The first tunnel joins east and west', k: 'metro', major: 1, at: [12.9757, 77.5728], lm: 'Majestic interchange', wiki: 'Purple Line (Namma Metro)', span: 14,
  d: 'The underground section from Cubbon Park to the City railway station opens, passing beneath the Vidhana Soudha and the old tank bed at Majestic. The Purple Line now runs 18 km end to end.',
  src: [METRO], fx: [{ metro: 'UG1', label: 'Underground section, about 4.8 km' }] },

{ date: '2016-09-12', t: 'Cauvery riots', k: 'disaster', war: 1, at: [12.9420, 77.5250], wiki: "Kaveri River water dispute", whole: 1,
  d: 'A Supreme Court order on river water sets off a day of arson. Dozens of Tamil Nadu-registered buses are burned at a depot off Mysore Road, two people die, and curfew is imposed across sixteen police limits.',
  src: [], fx: [{ zone: [12.9420, 77.5250, 1.4], c: 'red', label: 'Bus depot burned' }, { zone: [12.9900, 77.5400, 2.2], c: 'red', label: 'Curfew areas (approximate)' }] },

{ date: '2016-10-16', t: '“Steel flyover beda”', k: 'people', at: [12.9920, 77.5850], find: 'Bangalore steel flyover protest 2016', span: 9,
  d: 'Thousands form a human chain against a 6.7 km steel flyover from Basaveshwara Circle to Hebbal that would fell 800 trees. The government drops the project in March 2017 — a rare win for the city’s residents.',
  src: [], fx: [{ path: [[12.9850, 77.5870], [13.0000, 77.5850], [13.0200, 77.5900], [13.0358, 77.5970]], c: 'red', dash: 1, label: 'Proposed steel flyover (cancelled)' }] },

{ date: '2017-06-17', t: 'Phase 1 of the metro is complete', k: 'metro', major: 1, at: [12.9500, 77.5740], wiki: 'Green Line (Namma Metro)', span: 22,
  d: 'The north–south tunnel and the southern viaduct to Yelachenahalli open, joining the Green Line through Majestic. Forty-two kilometres, eleven years after the foundation stone.',
  src: [METRO], fx: [{ metro: 'UG2|Reach 4$', label: 'Sampige Road – Majestic – Yelachenahalli' }] },

{ date: '2017-08-15', t: 'A cloudburst on Independence Day', k: 'disaster', at: [12.9300, 77.6200], wiki: 'Koramangala', span: 14,
  d: 'About 130 mm of rain falls overnight at the city observatory — the wettest August day since 1890. Koramangala, HSR Layout and Shanthinagar go under; the storm drains, built over or narrowed, cannot carry it.',
  src: [], fx: [{ zone: [12.9330, 77.6220, 1.6], c: 'blue', label: 'Koramangala valley' }, { zone: [12.9120, 77.6390, 1.3], c: 'blue', label: 'HSR Layout' }] },

{ date: '2019-02-23', t: 'Fire at the air show', k: 'disaster', at: [13.1350, 77.6050], wiki: 'Aero India', span: 14,
  d: 'A grass fire in the car park of Aero India at Yelahanka air base destroys about three hundred cars.', src: [], fx: [] },

{ date: '2019-11-24', t: 'Hulimavu lake breaches', k: 'disaster', at: [12.8770, 77.6040], wiki: 'Hulimavu', span: 8,
  d: 'The bund of Hulimavu lake gives way, and the water runs through hundreds of homes in the layouts below. The breach is blamed on tampering with the bund and encroachment.',
  src: [['Lake bund breached — The News Minute', 'https://www.thenewsminute.com/article/lake-bund-breached-bengaluru-scores-houses-flooded-hulimavu-and-btm-layout-112869']],
  fx: [{ zone: [12.8770, 77.6040, 0.5], c: 'blue', label: 'Hulimavu lake' }, { arrow: [[12.8790, 77.6050], [12.8870, 77.6090], [12.8950, 77.6120]], c: 'blue', label: 'Flood path' }] },

{ date: '2020-03-25', t: 'Lockdown', k: 'people', major: 1, at: [12.9350, 77.6900], wiki: 'COVID-19 pandemic in Karnataka', whole: 1,
  d: 'Two weeks after the state’s first Covid case, a software engineer back from the United States, the country locks down. The tech parks empty overnight and stay half-empty for two years; work-from-home begins here.',
  src: [], fx: [{ zone: [12.9350, 77.6900, 2.4], c: 'white', label: 'Ring-road offices emptied' }, { zone: [12.9857, 77.7370, 1.6], c: 'white', label: 'Whitefield' }, { zone: [12.8452, 77.6602, 1.8], c: 'white', label: 'Electronic City' }] },

{ date: '2020-08-11', t: 'D.J. Halli riots', k: 'disaster', war: 1, at: [13.0170, 77.6200], wiki: '2020 Bangalore riots', span: 8,
  d: 'A social-media post brings a mob to a legislator’s house and two police stations in D.J. Halli and K.G. Halli. Three people are killed in police firing.',
  src: [], fx: [{ zone: [13.0170, 77.6200, 0.9], c: 'red', label: 'D.J. Halli · K.G. Halli' }] },

{ date: '2021-01-14', t: 'Green Line to Silk Institute', k: 'metro', at: [12.8800, 77.5450], wiki: 'Green Line (Namma Metro)', span: 12,
  d: 'The first section of Phase 2 opens: 6.3 km down Kanakapura Road to Anjanapura.',
  src: [METRO], fx: [{ metro: 'Reach 4B', label: 'Yelachenahalli – Silk Institute' }] },

{ date: '2021-08-30', t: 'Purple Line to Kengeri', k: 'metro', at: [12.9300, 77.5050], wiki: 'Purple Line (Namma Metro)', span: 12,
  d: '7.5 km along Mysore Road brings the metro to Kengeri, past the university and R.R. Nagar.',
  src: [METRO], fx: [{ metro: 'Reach 2A', label: 'Mysore Road – Kengeri' }] },

{ date: '2022-06-06', t: 'A third railway terminal', k: 'rail', at: [12.9996, 77.6560], lm: 'SMVT Bengaluru', wiki: 'Sir M. Visvesvaraya Terminal', span: 8,
  d: 'The air-conditioned Sir M. Visvesvaraya Terminal starts work at Baiyappanahalli. Two weeks later the Prime Minister lays the foundation of a 148 km suburban rail network — still unbuilt in 2026.',
  src: [['Bengaluru Suburban Railway — Wikipedia', W('Bengaluru_Suburban_Railway')]], fx: [] },

{ date: '2022-09-05', t: 'The tech corridor under water', k: 'disaster', major: 1, at: [12.9260, 77.6830], wiki: "Bellandur Lake", span: 16,
  d: 'A week of record rain drowns the Outer Ring Road, Bellandur, Yemalur and the villas of Sarjapur Road. Residents leave by tractor and boat. Old maps show why: the offices stand in the Bellandur–Varthur lake valley.',
  src: [], fx: [{ zone: [12.9350, 77.6800, 2.0], c: 'blue', label: 'Outer Ring Road · Bellandur · Yemalur' }, { zone: [12.9070, 77.6860, 1.1], c: 'blue', label: 'Rainbow Drive, Sarjapur Road' }, { zone: [12.9560, 77.7010, 1.0], c: 'blue', label: 'Marathahalli' }] },

{ date: '2022-11-11', t: 'Terminal 2 and the Statue of Prosperity', k: 'air', at: KIA, lm: 'Statue of Prosperity', wiki: 'Statue of Prosperity', span: 40,
  d: 'A “terminal in a garden” and a 108-foot bronze of Kempe Gowda are inaugurated at the airport. The founder now faces the city he marked out with four towers.',
  src: [['Kempegowda International Airport', 'https://www.bengaluruairport.com/']], fx: [] },

{ date: '2023-03-12', t: 'Bengaluru–Mysuru Expressway', k: 'road', at: [12.8900, 77.4650], wiki: 'Bangalore–Mysore Expressway', span: 30,
  d: 'A ten-lane, 118 km access-controlled highway cuts the drive to Mysuru to about ninety minutes — along the route armies took in 1638, 1689 and 1799.',
  src: [], fx: [{ road: 'Mysuru Expressway', c: 'orange', label: 'NH-275 expressway' }] },

{ date: '2023-03-26', t: 'Metro reaches Whitefield', k: 'metro', major: 1, at: [12.9870, 77.7300], wiki: 'Purple Line (Namma Metro)', span: 16,
  d: 'A 13.7 km section opens from K.R. Puram to Whitefield — cut off from the rest of the network for six months by a missing 2 km link, bridged by feeder buses.',
  src: [METRO], fx: [{ metro: 'Reach 1A|Reach 1B', where: c => c[0] > 77.676, label: 'K.R. Puram – Whitefield (Kadugodi)' }] },

{ date: '2023-10-09', t: 'The Purple Line is whole', k: 'metro', at: [12.9980, 77.6680], wiki: 'Purple Line (Namma Metro)', whole: 1,
  d: 'The Baiyappanahalli–K.R. Puram gap and the Kengeri–Challaghatta tail open quietly. One train now runs 43 km from Whitefield to the Mysore road, across the whole city.',
  src: [METRO], fx: [{ metro: 'Reach 1$|Reach-1$|Reach 1A|Reach 1B|Reach 2|UG1', label: 'Purple Line: Whitefield – Challaghatta, 43 km' }] },

{ date: '2024-03-01', t: 'Blast at the Rameshwaram Café', k: 'disaster', at: [12.9698, 77.7170], wiki: '2024 Bengaluru cafe bombing', span: 8,
  d: 'A bomb left in a bag at a busy restaurant in Brookefield injures about ten people at lunchtime.', src: [], fx: [] },

{ y: 2024.22, disp: 'March 2024', t: 'The borewells run dry', k: 'water', major: 1, at: [12.9900, 77.6950], wiki: "Water scarcity in India", whole: 1,
  d: 'After a failed monsoon about half of the city’s 14,000 public borewells are dry. The outer zones — the 110 villages added in 2007, never connected to the Cauvery — queue for tankers. Stage V finally reaches them in October.',
  src: [['Cauvery Stage V launched — The Print', 'https://theprint.in/india/project-to-provide-cauvery-water-to-bengalurus-peripheral-areas-launched/2314754']],
  fx: [{ zone: [12.9800, 77.7200, 3.2], c: 'red', label: 'Mahadevapura · Whitefield' }, { zone: [12.8900, 77.6500, 2.6], c: 'red', label: 'Bommanahalli zone' }, { zone: [13.0700, 77.6000, 2.8], c: 'red', label: 'Northern outskirts' }, { zone: [12.9200, 77.5100, 2.4], c: 'red', label: 'R.R. Nagar zone' }] },

{ date: '2024-03-11', t: 'Satellite Town Ring Road', k: 'road', at: [13.2300, 77.5600], wiki: 'Satellite Town Ring Road', whole: 1,
  d: 'The first 80 km of a second, far wider ring — Dobbaspet to Doddaballapur to Hoskote — are opened, to carry through traffic around the city rather than through it.',
  src: [['STRR stretches opened — The News Minute', 'https://www.thenewsminute.com/karnataka/pm-modi-launches-two-key-satellite-town-ring-road-stretches-in-bengaluru']],
  fx: [{ road: 'Satellite Town|Dabaspete - Hosur Highway|Devanahalli Bypass|Devanahalli Highway', c: 'orange', label: 'STRR (NH-648)' }] },

{ date: '2024-07-17', t: 'A road and a metro on one pier', k: 'road', at: [12.9165, 77.6080], lm: 'Double-decker flyover', wiki: 'Ragigudda - Silk Board Flyover', span: 8,
  d: 'A 3.3 km double-decker opens from Ragigudda to Central Silk Board: cars on the lower deck, the Yellow Line above. Silk Board had been a national byword for traffic jams.',
  src: [], fx: [{ path: [[12.9160, 77.5935], [12.9165, 77.6080], [12.9177, 77.6238]], c: 'orange', label: 'Ragigudda – Silk Board' }] },

{ date: '2024-11-07', t: 'Green Line to Madavara', k: 'metro', at: [13.0560, 77.4760], wiki: 'Green Line (Namma Metro)', span: 12,
  d: '3.1 km along Tumakuru Road to the exhibition centre; the Green Line is now 33 km.',
  src: [METRO], fx: [{ metro: 'Reach 3C', label: 'Nagasandra – Madavara' }] },

{ y: 2024.96, disp: 'December 2024', t: 'An expressway toward Chennai', k: 'road', at: [13.0700, 77.7980], wiki: 'Bengaluru–Chennai Expressway', span: 40,
  d: 'The 71 km Karnataka section of the Bengaluru–Chennai Expressway opens to traffic from Hoskote. By mid-2026 it runs unbroken into Andhra Pradesh; the full route is not yet open.',
  src: [], fx: [{ road: 'Chennai Expressway', c: 'orange', label: 'Expressway from Hoskote' }] },

{ date: '2025-06-04', t: 'Crush at the victory celebration', k: 'disaster', major: 1, at: CHINNA, wiki: '2025 Bengaluru crowd crush', span: 5,
  d: 'Royal Challengers Bengaluru win their first IPL title after eighteen seasons. The next day hundreds of thousands converge on Chinnaswamy Stadium for a hastily announced celebration; eleven people die at the gates.',
  src: [], fx: [{ zone: [12.9788, 77.5996, 0.45], c: 'red', label: 'Stadium gates' }, { arrow: [[12.9796, 77.5907], [12.9792, 77.5950], [12.9789, 77.5985]], c: 'white', label: 'Crowd from the Vidhana Soudha felicitation' }] },

{ date: '2025-08-10', t: 'The Yellow Line to Electronic City', k: 'metro', major: 1, at: [12.8680, 77.6520], wiki: 'Yellow Line (Namma Metro)', span: 22,
  d: 'Forty-seven years after Electronic City was founded, a metro reaches it: 19 km from R.V. Road to Bommasandra, with driverless-capable trains. The network is 96 km. The foundation stone for Phase 3 is laid the same day.',
  src: [['PM inaugurates Yellow Line — Press Information Bureau', 'https://pib.gov.in/PressReleasePage.aspx?PRID=2154848'], METRO],
  fx: [{ metro: 'Yellow', label: 'Yellow Line: R.V. Road – Bommasandra' }] },

{ date: '2025-09-02', t: 'One city becomes five', k: 'crown', major: 1, at: [12.9668, 77.5872], wiki: 'Greater Bengaluru Authority', whole: 1,
  d: 'The BBMP is dissolved. A Greater Bengaluru Authority chaired by the Chief Minister sits over five corporations — Central, North, South, East and West — with 369 wards. No election to any of them has been held by the end of 2026.',
  src: [['GBA is born — Deccan Herald', 'https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fgba-is-born-5-corporations-to-govern-city-heads-named-3709253']],
  fx: [{ key: 'Thin lines: the five corporations', c: 'red' }] },

{ date: '2026-01-01', t: 'A second loop at Hebbal', k: 'road', at: [13.0358, 77.5970], wiki: "Hebbal, Bengaluru", span: 8,
  d: 'The BDA opens a new loop on the Hebbal interchange, the latest widening of the junction that funnels the airport road, the ring road and Manyata into the city.',
  src: [['Second loop of Hebbal flyover opened — Projects Today', 'https://www.projectstoday.com/News/Second-loop-of-Hebbal-flyover-opened-to-ease-Bengaluru-traffic']], fx: [{ zone: [13.0358, 77.5970, 0.5], c: 'orange', label: 'Hebbal interchange' }] },

{ date: '2026-04-30', t: 'A record April storm', k: 'disaster', at: [12.9830, 77.6040], wiki: 'Bowring & Lady Curzon Hospitals', span: 9,
  d: 'Under an hour of rain and hail — up to 77 mm — kills at least ten people. Seven die when a compound wall of the Bowring and Lady Curzon Hospital in Shivajinagar collapses.',
  src: [['Bengaluru rain kills 10 — Business Standard', 'https://www.business-standard.com/amp/india-news/bengaluru-rain-wreaks-havoc-kills-10-wall-collapse-flood-126043000493_1.html']],
  fx: [{ zone: [12.9830, 77.6040, 0.5], c: 'red', label: 'Bowring Hospital wall' }, { zone: [12.9740, 77.6200, 1.8], c: 'blue', label: 'M.G. Road · Indiranagar' }, { zone: [12.9352, 77.6245, 1.3], c: 'blue', label: 'Koramangala' }] },

{ y: 2026.42, disp: 'May–June 2026', t: 'The tunnel road goes to bid', k: 'road', at: [12.9750, 77.6000], wiki: "Hebbal, Bengaluru", whole: 1,
  d: 'Bids are opened for a 16.75 km tolled road tunnel under the city from Hebbal to Silk Board; the lowest is ₹22,267 crore, well above the estimate. The High Court makes any contract subject to pending public-interest cases. No work has begun.',
  src: [['Tunnel project and the Adani bid — The News Minute', 'https://www.thenewsminute.com/karnataka/dk-shivakumars-flagship-tunnel-project-puts-congress-in-a-bind-over-adani-bid']],
  fx: [{ path: [[13.0358, 77.5970], [13.0000, 77.5900], [12.9750, 77.5980], [12.9450, 77.6100], [12.9177, 77.6238]], c: 'red', dash: 1, label: 'Proposed tunnel (not built)' }] },

{ date: '2026-06-03', t: 'The city’s minister becomes Chief Minister', k: 'crown', at: [12.9820, 77.5920], wiki: 'D. K. Shivakumar', span: 6,
  d: 'D.K. Shivakumar, who as deputy chief minister ran Bengaluru’s development and created the GBA, is sworn in as Chief Minister after Siddaramaiah resigns.',
  src: [['DK Shivakumar sworn in — Onmanorama', 'https://www.onmanorama.com/news/india/2026/06/03/dk-shivakumar-sworn-in-as-karnataka-chief-minister.html']], fx: [] },

{ date: '2026-11-13', t: 'The Pink Line opens; the metro passes 100 km', k: 'metro', major: 1, at: [12.9000, 77.6010], wiki: 'Pink Line (Namma Metro)', span: 14,
  d: 'A 7.5 km elevated stretch opens down Bannerghatta Road from Tavarekere to Kalena Agrahara, past IIM Bangalore. The 13.8 km tunnel north to Nagawara and the Blue Line to the airport — both drawn dotted here — are due from 2027.',
  src: [['PM inaugurates Pink Line — Outlook', 'https://www.outlookindia.com/national/pm-modi-inaugurates-metro-s-pink-line-in-bengaluru-travels-along-with-cm-shivakumar'], METRO],
  fx: [{ metro: 'Pink', where: c => c[1] < 12.9335, label: 'Pink Line, elevated section (open)' }, { key: 'Dotted pink and blue: under construction', c: 'blue' }] },

{ date: '2026-12-04', t: 'Bengaluru Jatre', k: 'people', at: [12.9763, 77.5929], wiki: 'Cubbon Park', whole: 1,
  d: 'The Chief Minister opens a ten-day city festival with more than two hundred events. Bengaluru ends 2026 with 14 million people, 104 km of metro, five corporations and no elected council.',
  src: [['Bengaluru Jatre — Wikipedia', W('Bengaluru_Jatre')]], fx: [] }
];
})();
