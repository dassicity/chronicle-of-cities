/* Junctions, 1947 – 1999. Coordinates are [lat, lon]. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const CHRON = ['Bengaluru chronology — bengaluru.com', 'https://bengaluru.com/?p=8356'];
window.EVENTS3 = [
{ date: '1947-08-15', t: 'Independence — and “Mysore Chalo”', k: 'people', major: 1, at: [12.9770, 77.5820], wiki: 'Freedom Park, Bangalore', span: 6,
  d: 'India is free, but the Maharaja has not yet conceded an elected government. Through September and October crowds fill the streets in the “Mysore Chalo” agitation; many are held in the Central Jail. Responsible government follows within weeks.',
  src: [CHRON], fx: [{ zone: [12.9770, 77.5820, 0.5], c: 'orange', label: 'Central Jail (now Freedom Park)' }, { zone: [12.9690, 77.5770, 0.9], c: 'gold', label: 'Processions in the old city' }] },

{ date: '1948-02-26', t: 'South Parade becomes M.G. Road', k: 'road', at: [12.9756, 77.6070], wiki: "M G Road, Bengaluru", span: 5,
  d: 'Four weeks after Gandhi’s assassination the cantonment’s main promenade is renamed for him. Renaming the British station’s streets becomes a long project.',
  src: [], fx: [{ path: [[12.9764, 77.5995], [12.9750, 77.6105], [12.9738, 77.6200]], c: 'gold', label: 'Mahatma Gandhi Road' }] },

{ y: 1948.63, disp: '1948', t: 'Jayanagar is founded', k: 'civic', major: 1, at: [12.9290, 77.5830], lm: 'Jayanagar', wiki: 'Jayanagar, Bengaluru', span: 9,
  d: 'The City Improvement Trust Board lays out a vast grid south of Lalbagh — the first great layout of independent Bengaluru and the model for everything after it: numbered blocks, wide mains and crosses, parks, a central shopping complex.',
  src: [], fx: [{ zone: [12.9300, 77.5830, 1.9], c: 'gold', label: 'Jayanagar layout' }] },

{ y: 1948.9, disp: '1948', t: 'Indian Telephone Industries', k: 'industry', at: [13.0140, 77.6700], lm: 'ITI', wiki: 'Indian Telephone Industries Limited', span: 12,
  d: 'Independent India’s first public-sector undertaking starts making telephones on Old Madras Road. Its township, Dooravani Nagar, pulls the city east along the railway.',
  src: [], fx: [{ zone: [13.0140, 77.6700, 1.2], c: 'purple', label: 'ITI factory and township' }] },

{ date: '1949-07-03', t: 'Rajajinagar is inaugurated', k: 'civic', at: [12.9900, 77.5530], lm: 'Rajajinagar', wiki: 'Rajajinagar', span: 9,
  d: 'The western counterpart to Jayanagar, named for C. Rajagopalachari and planned with an industrial estate so that people could live near their work.',
  src: [], fx: [{ zone: [12.9900, 77.5530, 1.8], c: 'gold', label: 'Rajajinagar layout' }] },

{ date: '1949-12-08', t: 'Two cities become one', k: 'crown', major: 1, at: [12.9668, 77.5872], wiki: 'Bangalore Cantonment', span: 9,
  d: 'The City municipality of the Maharajas and the Civil and Military Station of the British — separate towns with separate laws for 140 years — merge into the Corporation of the City of Bangalore.',
  src: [], fx: [{ zone: [12.9640, 77.5740, 2.0], c: 'gold', label: 'The City' }, { zone: [12.9820, 77.6120, 2.2], c: 'red', label: 'The Cantonment' }] },

{ date: '1951-07-13', t: 'Foundation of the Vidhana Soudha', k: 'civic', at: [12.9796, 77.5907], wiki: 'Vidhana Soudha', span: 5,
  d: 'Nehru lays the stone for a modest new legislature under Chief Minister K.C. Reddy, opposite the British-built High Court. Kengal Hanumanthaiah, who succeeds him in 1952, enlarges the plan into a building in a Dravidian idiom that will out-face the colonial one across the road.',
  src: [], fx: [{ mark: [12.9778, 77.5925], label: 'Attara Kacheri (High Court), 1868' }] },

{ y: 1953.5, disp: '1953', t: 'Hindustan Machine Tools', k: 'industry', at: [13.0420, 77.5420], lm: 'HMT', wiki: 'HMT Limited', span: 12,
  d: 'A state machine-tool company is founded, with its factory at Jalahalli; it later becomes famous for its watches. With BEL next door it turns a wartime hospital camp into the industrial north-west.',
  src: [], fx: [{ zone: [13.0420, 77.5420, 1.2], c: 'purple', label: 'HMT factory and colony' }] },

{ y: 1954.5, disp: '1954', t: 'Bharat Electronics', k: 'industry', at: [13.0480, 77.5580], lm: 'BEL', wiki: 'Bharat Electronics', span: 12,
  d: 'A defence electronics company is founded at Jalahalli to make radios and radar. Its engineers, and those of HAL, ITI and HMT, are the skilled workforce the software industry will later inherit.',
  src: [], fx: [{ zone: [13.0480, 77.5580, 1.2], c: 'purple', label: 'BEL factory and township' }] },

{ y: 1956.75, disp: '1956', t: 'The Vidhana Soudha is completed', k: 'civic', major: 1, at: [12.9796, 77.5907], lm: 'Vidhana Soudha', wiki: 'Vidhana Soudha', span: 5,
  d: 'Granite, four storeys, a 60-foot central dome — much of it built by convict labour. It remains the largest legislature building of any Indian state and the city’s emblem.',
  src: [], fx: [] },

{ date: '1956-11-01', t: 'Capital of a united Kannada state', k: 'crown', major: 1, at: [12.9796, 77.5907], wiki: 'States Reorganisation Act, 1956', whole: 1,
  d: 'The reorganisation of states joins the Kannada-speaking districts of Bombay, Hyderabad, Madras and Coorg to Mysore. Bengaluru, in the far south-east corner of the new state, is its capital.',
  src: [], fx: [{ arrow: [[13.25, 77.42], [13.12, 77.50], [12.99, 77.585]], c: 'gold', label: 'Northern Kannada districts join the state' }] },

{ date: '1962-07-14', t: 'Visvesvaraya Museum opens', k: 'edu', at: [12.9752, 77.5963], lm: 'Visvesvaraya Museum', wiki: 'Visvesvaraya Industrial and Technological Museum', span: 5,
  d: 'Nehru opens a science and industry museum on Kasturba Road in memory of Sir M. Visvesvaraya, the engineer-Dewan who gave Mysore its slogan: “industrialise or perish”.',
  src: [], fx: [] },

{ y: 1963.5, disp: '1963', t: 'Ravindra Kalakshetra', k: 'civic', at: [12.9628, 77.5843], lm: 'Ravindra Kalakshetra', wiki: 'Ravindra Kalakshetra', span: 5,
  d: 'A theatre built for Tagore’s centenary opens beside the Town Hall and becomes the home of Kannada theatre.',
  src: [], fx: [] },

{ y: 1964.52, disp: '1964', t: 'Bangalore University', k: 'edu', at: [12.9755, 77.5870], lm: 'Central College', wiki: 'Bangalore University', span: 16,
  d: 'The city gets its own university, carved out of the University of Mysore and seated at Central College. In 1973 it moves to the 1,100-acre Jnana Bharathi campus on the Mysore road.',
  src: [], fx: [{ arrow: [[12.9755, 77.5870], [12.962, 77.545], [12.946, 77.510]], c: 'blue', label: 'Moves to Jnana Bharathi, 1973' }, { zone: [12.9450, 77.5080, 1.3], c: 'blue', label: 'Jnana Bharathi campus' }] },

{ y: 1969.1, disp: '1969', t: 'Rails to Salem', k: 'rail', at: [12.9000, 77.7100], find: 'Bangalore Salem railway line', span: 30,
  d: 'A metre-gauge line opens south-east through Hosur to Salem, partly on the bed of a narrow-gauge line scrapped in the Second World War.',
  src: [['Salem–Bangalore line history — IRFCA', 'https://irfca.org/members/trips/manning/salem.html']], fx: [{ rail: 1969, c: 'white', label: 'Bangalore–Hosur–Salem line' }] },

{ y: 1969.5, disp: '1969', t: 'A bus station on a lake bed', k: 'road', major: 1, at: [12.9775, 77.5722], lm: 'Kempegowda Bus Station', wiki: 'Kempegowda Bus Station', span: 4,
  d: 'The Dharmambudhi tank, which Kempe Gowda dug to water his town, had long been dry. The city’s central bus station is built on its bed, opposite the railway station — “Majestic”, the busiest place in Bengaluru.',
  src: [], fx: [{ zone: [12.9775, 77.5722, 0.36], c: 'blue', label: 'Bed of the Dharmambudhi tank' }] },

{ y: 1969.8, disp: '1969', t: 'A cricket stadium on Cubbon Road', k: 'sport', at: [12.9788, 77.5996], lm: 'Chinnaswamy Stadium', wiki: 'M. Chinnaswamy Stadium', span: 5,
  d: 'The state cricket association begins a stadium on the edge of Cubbon Park. It hosts its first Test in November 1974, against the West Indies.',
  src: [], fx: [] },

{ y: 1972.4, disp: '1972', t: 'Satellites from industrial sheds', k: 'tech', major: 1, at: [13.0310, 77.5190], lm: 'ISRO sheds, Peenya', wiki: 'U R Rao Satellite Centre', span: 14,
  d: 'ISRO sets up its satellite centre in rented sheds in the new Peenya industrial estate. Aryabhata, India’s first satellite, is built there and launched in April 1975. ISRO’s headquarters settle in the city too.',
  src: [], fx: [{ zone: [13.0300, 77.5200, 1.8], c: 'purple', label: 'Peenya Industrial Area' }] },

{ date: '1973-11-01', t: 'Mysore State becomes Karnataka', k: 'crown', at: [12.9796, 77.5907], wiki: 'Karnataka', whole: 1,
  d: 'Seventeen years after unification, the state takes a name that belongs to all its regions.', src: [], fx: [] },

{ y: 1973.6, disp: '1973', t: 'Indian Institute of Management', k: 'edu', at: [12.8950, 77.6010], lm: 'IIM Bangalore', wiki: 'Indian Institute of Management Bangalore', span: 14,
  d: 'The country’s third IIM is founded in Bengaluru; in 1983 it moves to B.V. Doshi’s stone campus on Bannerghatta Road, then open country.',
  src: [], fx: [{ zone: [12.8950, 77.6010, 0.7], c: 'blue', label: 'Campus, from 1983' }] },

{ y: 1974.3, disp: '1974', t: 'Cauvery water reaches the city', k: 'water', major: 1, at: [12.9090, 77.5480], wiki: 'Bangalore Water Supply and Sewerage Board', span: 30,
  d: 'The tanks and the Arkavathi can no longer supply a city of two million. Stage I of the Cauvery scheme pumps river water 100 km and 500 m uphill from Thorekadanahalli. Four more stages follow in 1982, 1993, 2002–12 and 2024; the lakes lose their purpose.',
  src: [['Bengaluru water supply stages — Indian Infrastructure', 'https://indianinfrastructure.com/2016/11/08/supply-deficit-2/']],
  fx: [{ arrow: [[12.76, 77.40], [12.84, 77.48], [12.92, 77.555]], c: 'blue', label: 'Cauvery pipeline, pumped from 100 km away' }] },

{ date: '1974-11-22', t: 'First Test match', k: 'sport', at: [12.9788, 77.5996], wiki: 'M. Chinnaswamy Stadium', span: 5,
  d: 'India play the West Indies in the half-finished stadium. Two visiting batsmen make their debuts: Vivian Richards and Gordon Greenidge.', src: [], fx: [] },

{ date: '1975-06-26', t: 'Emergency: opposition leaders jailed here', k: 'people', at: [12.9770, 77.5820], wiki: 'The Emergency (India)', span: 5,
  d: 'On the first morning of the Emergency, A.B. Vajpayee, L.K. Advani and other MPs — in the city for a parliamentary committee — are arrested and held in Bangalore Central Jail.',
  src: [], fx: [{ zone: [12.9770, 77.5820, 0.3], c: 'red', label: 'Central Jail' }] },

{ y: 1976.1, disp: '1976', t: 'Bangalore Development Authority', k: 'civic', major: 1, at: [12.9935, 77.5790], wiki: 'Bangalore Development Authority', whole: 1,
  d: 'The Trust Board is replaced by a planning-and-building authority with wider powers. It inherits the Trust Board’s unfinished layouts, Indiranagar among them, and over the next thirty years lays out most of the residential city: Koramangala, J.P. Nagar, BTM, HSR, Banashankari.',
  src: [CHRON], fx: [{ zone: [12.9719, 77.6412, 1.4], c: 'white', label: 'Indiranagar (inherited)' }, { zone: [12.9352, 77.6245, 1.7], c: 'gold', label: 'Koramangala' }, { zone: [12.9060, 77.5850, 2.0], c: 'gold', label: 'J.P. Nagar' }, { zone: [12.9250, 77.5460, 1.9], c: 'gold', label: 'Banashankari' }] },

{ y: 1978.5, disp: '1978', t: 'Electronic City is founded', k: 'tech', major: 1, at: [12.8452, 77.6602], lm: 'Electronic City', wiki: 'Electronic City', span: 22,
  d: 'R.K. Baliga of the state electronics corporation Keonics acquires 332 acres of two villages 18 km down Hosur Road for an “electronic city”. For fifteen years it is mostly empty plots.',
  src: [], fx: [{ zone: [12.8452, 77.6602, 1.1], c: 'blue', label: 'Keonics estate, 332 acres' }, { path: [[12.9177, 77.6238], [12.885, 77.642], [12.8452, 77.6602]], c: 'white', dash: 1, label: 'Hosur Road' }] },

{ date: '1981-02-07', t: 'The Venus Circus fire', k: 'disaster', at: [12.9850, 77.5690], wiki: "Bangalore circus fire", span: 5,
  d: 'A circus tent catches fire during a matinee crowded with schoolchildren. More than ninety people die, most of them children — the worst fire in the city’s history. (Site approximate.)',
  src: [], fx: [{ zone: [12.9850, 77.5690, 0.3], c: 'red', label: 'Circus ground' }] },

{ y: 1982.5, disp: '1982', t: 'Cauvery Stage II', k: 'water', at: [12.9090, 77.5480], wiki: 'Bangalore Water Supply and Sewerage Board', span: 30,
  d: 'A second pipeline doubles the river supply. The city now depends on the Cauvery for most of its water.',
  src: [['Bengaluru water supply stages — Indian Infrastructure', 'https://indianinfrastructure.com/2016/11/08/supply-deficit-2/']],
  fx: [{ arrow: [[12.76, 77.40], [12.84, 77.48], [12.92, 77.555]], c: 'blue', label: 'Second Cauvery pipeline' }] },

{ y: 1983.3, disp: '1983', t: 'Infosys moves to Bengaluru', k: 'tech', at: [12.9300, 77.5830], wiki: 'Infosys', span: 9,
  d: 'A two-year-old software firm founded in Pune by seven engineers shifts its office to a house in Jayanagar. It will become the city’s best-known company.', src: [], fx: [] },

{ date: '1983-09-12', t: 'Gangaram building collapse', k: 'disaster', at: [12.9790, 77.5750], wiki: "Gandhi Nagar, Bengaluru", span: 4,
  d: 'A seven-storey building under construction on Subedar Chatram Road in Gandhinagar collapses, killing more than a hundred workers and passers-by. It leads to the city’s first serious look at building safety.',
  src: [CHRON], fx: [{ zone: [12.9790, 77.5750, 0.2], c: 'red', label: 'Subedar Chatram Road' }] },

{ y: 1985.5, disp: '1985', t: 'Texas Instruments arrives', k: 'tech', major: 1, at: [12.9920, 77.5945], lm: 'Sona Towers', wiki: 'Software industry in Karnataka', span: 6,
  d: 'Texas Instruments opens a design centre on Millers Road with its own satellite dish — the first multinational to do software and chip design in India for use abroad. Others follow the dish.',
  src: [], fx: [] },

{ y: 1985.7, disp: '1985', t: 'HSR Layout', k: 'civic', at: [12.9116, 77.6389], wiki: 'HSR Layout', span: 12,
  d: 'The BDA notifies a layout between the Hosur and Sarjapur roads. Remote when planned, it sits exactly where the Outer Ring Road and the tech corridor will meet.',
  src: [], fx: [{ zone: [12.9116, 77.6389, 1.7], c: 'gold', label: 'HSR Layout, seven sectors' }] },

{ date: '1986-11-16', t: 'SAARC summit', k: 'crown', at: [12.9796, 77.5907], wiki: '2nd SAARC summit', span: 5,
  d: 'The heads of seven South Asian governments meet in Bengaluru for the second SAARC summit, with a retreat at Nandi Hills — the city’s first turn as an international venue.', src: [], fx: [] },

{ date: '1986-12-07', t: 'Riots over a newspaper story', k: 'disaster', war: 1, at: [12.9857, 77.6057], wiki: 'Deccan Herald', span: 8,
  d: 'A short story in the Sunday Deccan Herald is taken as an insult to the Prophet. Rioting and police firing in Shivajinagar and the old cantonment leave at least sixteen dead.',
  src: [], fx: [{ zone: [12.9857, 77.6057, 1.0], c: 'red', label: 'Shivajinagar and around' }] },

{ date: '1988-07-01', t: 'National Law School', k: 'edu', at: [12.9755, 77.5870], wiki: 'National Law School of India University', span: 14,
  d: 'India’s first national law university takes its first students in borrowed rooms at Central College; in 1991 it moves to its own campus at Nagarbhavi.', src: [], fx: [{ arrow: [[12.9755, 77.5870], [12.962, 77.550], [12.9535, 77.5160]], c: 'blue', label: 'Moves to Nagarbhavi, 1991' }] },

{ y: 1989.5, disp: '1989', t: 'Nehru Planetarium', k: 'edu', at: [12.9848, 77.5895], lm: 'Planetarium', wiki: "Nehru Planetarium", span: 5,
  d: 'The city corporation opens a planetarium on the High Grounds for Nehru’s centenary.', src: [], fx: [] },

{ y: 1991.5, disp: '1991', t: 'A satellite link for software exports', k: 'tech', major: 1, at: [12.8480, 77.6630], wiki: 'Software Technology Parks of India', span: 22,
  d: 'As India opens its economy, the Software Technology Parks scheme sets up an earth station at Electronic City. Any small firm can now send code abroad over a leased line. The empty estate begins to fill.',
  src: [], fx: [{ zone: [12.8452, 77.6602, 1.3], c: 'blue', label: 'Electronic City' }] },

{ date: '1991-12-12', t: 'Cauvery riots', k: 'disaster', war: 1, at: [12.9712, 77.5640], wiki: '1991 anti-Tamil violence in Karnataka', whole: 1,
  d: 'A tribunal orders Karnataka to release Cauvery water to Tamil Nadu. Mobs attack Tamil neighbourhoods in the city’s west and south; thousands flee. Officially sixteen people are killed, all in police firing; other estimates are higher.',
  src: [], fx: [{ zone: [12.9650, 77.5550, 2.2], c: 'red', label: 'Worst-hit western localities' }, { arrow: [[12.93, 77.63], [12.86, 77.70], [12.78, 77.78]], c: 'white', label: 'Families flee toward Tamil Nadu' }] },

{ y: 1993.5, disp: '1993', t: 'Cauvery Stage III', k: 'water', at: [12.9090, 77.5480], wiki: 'Bangalore Water Supply and Sewerage Board', span: 30,
  d: 'A third pipeline adds 270 million litres a day as the population passes four million.',
  src: [['Bengaluru water supply stages — Indian Infrastructure', 'https://indianinfrastructure.com/2016/11/08/supply-deficit-2/']],
  fx: [{ arrow: [[12.76, 77.40], [12.84, 77.48], [12.92, 77.555]], c: 'blue', label: 'Third Cauvery pipeline' }] },

{ y: 1994.1, disp: 'January 1994', t: 'A tech park in the fields at Whitefield', k: 'tech', major: 1, at: [12.9857, 77.7370], wiki: 'International Tech Park, Bengaluru', span: 26,
  d: 'Karnataka, the Tatas and a Singapore consortium agree to build the International Tech Park 18 km east of the city. It is operating by about 1998 and makes Whitefield the second pole of the software industry.',
  src: [], fx: [{ zone: [12.9857, 77.7370, 1.2], c: 'blue', label: 'ITPL site' }, { path: [[12.9756, 77.6070], [12.960, 77.650], [12.956, 77.701], [12.9857, 77.7370]], c: 'white', dash: 1, label: '18 km from M.G. Road' }] },

{ y: 1994.6, disp: '1994', t: 'Infosys builds a campus', k: 'tech', at: [12.8500, 77.6660], lm: 'Infosys campus', wiki: 'Infosys', span: 12,
  d: 'Infosys moves to its own campus in Electronic City, the year after it lists on the stock market. Wipro and others follow, and Hosur Road becomes the first tech corridor.', src: [], fx: [] },

{ date: '1994-10-07', t: 'Riots over an Urdu news bulletin', k: 'disaster', war: 1, at: [12.9620, 77.5560], wiki: 'Doordarshan', span: 10,
  d: 'A decision to broadcast a ten-minute Urdu bulletin on state television sets off days of communal violence in the western city; officially twenty-five people are killed.',
  src: [], fx: [{ zone: [12.9620, 77.5560, 1.8], c: 'red', label: 'Curfew areas (approximate)' }] },

{ y: 1996.4, disp: '1996', t: 'The Outer Ring Road begins to open', k: 'road', major: 1, at: [12.9170, 77.6230], wiki: 'Outer Ring Road, Bengaluru', whole: 1,
  d: 'The BDA’s 60 km ring is opened in stretches between 1996 and 2002, meant to keep trucks out of the centre. Instead it becomes the spine of the new city: tech parks line its eastern arc and housing swarms to it.',
  src: [['Outer Ring Road — Citizen Matters', 'https://citizenmatters.in/outer-ring-road-construction-work-traffic/']],
  fx: [{ road: 'Outer Ring Road', c: 'orange', label: 'Outer Ring Road, opened 1996–2002' }] },

{ date: '1996-11-23', t: 'Miss World, and the protests', k: 'people', at: [12.9788, 77.5996], wiki: 'Miss World 1996', span: 5,
  d: 'The pageant is held at Chinnaswamy Stadium behind thousands of police, after weeks of protest from farmers’ groups, feminists and the right. It is the city’s first global television event.',
  src: [], fx: [] },

{ date: '1997-05-31', t: 'National Games', k: 'sport', at: [12.9395, 77.6215], lm: 'National Games Village', wiki: "National Games of India", span: 6,
  d: 'To house athletes for the National Games the state fills in the Koramangala tank and builds a village of flats on it. The storm drain that fed the tank still floods the area in heavy rain.',
  src: [], fx: [{ zone: [12.9395, 77.6215, 0.35], c: 'blue', label: 'Bed of the Koramangala tank' }] },

{ y: 1999.5, disp: 'c. 1999', t: 'The first flyover', k: 'road', at: [12.9620, 77.5680], lm: 'Sirsi Circle flyover', wiki: 'Mysore Road', span: 5,
  d: 'A viaduct of about 2.65 km opens over the K.R. Market area from Sirsi Circle to Town Hall — the first of dozens of flyovers built as vehicle numbers double every few years.',
  src: [], fx: [{ path: [[12.9618, 77.5650], [12.9622, 77.5740], [12.9634, 77.5840]], c: 'orange', label: 'Sirsi Circle – Town Hall flyover' }] }
];
})();
