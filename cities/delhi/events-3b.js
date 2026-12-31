/* Delhi junctions, 1947 – 1999. Coordinates are [lat, lon]. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_'));
const WS = t => [t + ' — Wikipedia', W(t)];
const PART = WS('Partition of India');
const CAMB = ['Masjids, monuments and refugees in the Partition city of Delhi, 1947–1959 — Urban History (Cambridge)', 'https://www.cambridge.org/core/journals/urban-history/article/masjids-monuments-and-refugees-in-the-partition-city-of-delhi-19471959/72CF91AB4678C508FE897F92284442B2'];
const RIOTS84 = WS('1984 anti-Sikh riots');
const EMERG = WS('The Emergency (India)');
const FLOOD = ['Flood problem due to the river Yamuna — Irrigation and Flood Control Department, Delhi', 'https://ifc.delhi.gov.in/ifc/flood-problem-due-river-yamuna'];
const PARTITION = 'Partition, 1947';
const EMERGENCY = 'The Emergency';
const ASIAD = 'Asian Games, 1982';
const NOV84 = 'November 1984';
// Sites, from Wikipedia or OpenStreetMap (Nominatim): Parliament House 28.6172, 77.2081; Red Fort 28.6558, 77.2408;
// India Gate 28.6129, 77.2293; Purana Qila 28.6094, 77.2442; Raj Ghat 28.6405, 77.2493; Feroz Shah Kotla 28.6378, 77.2431;
// Old Secretariat (Assembly) 28.6863, 77.2237; AIIMS 28.565, 77.210; New Delhi station 28.6428, 77.2191;
// Trilokpuri 28.6056, 77.3066; Sultanpuri 28.6997, 77.0663; Mangolpuri 28.6873, 77.0960.
// Old Yamuna (railway) Bridge 28.6636, 77.2487; Wazirabad barrage bridge 28.7124, 77.2332; IGI Terminal 2 28.5587, 77.0872;
// Asian Games Village 28.5478, 77.2186; ISKCON temple 28.5564, 77.2536 (OpenStreetMap; Wikipedia's point is 1 km west).

window.EVENTS5 = [
/* ───────────── 1947 – 1949 ───────────── */
{ date: '1947-03-23', t: 'Asia meets at Purana Qila', k: 'people', at: [28.6094, 77.2442], wiki: 'Asian Relations Conference', span: 5,
  d: 'The Asian Relations Conference, hosted by Nehru and presided over by Sarojini Naidu, runs from 23 March to 2 April. Delegates of 28 countries attend; the opening and closing sessions are held under a great pandal inside Purana Qila.',
  src: [WS('Asian Relations Conference')],
  fx: [{ zone: [28.6094, 77.2442, 0.5], c: 'gold', label: 'Purana Qila: the conference pandal' }] },

{ date: '1947-08-15', t: 'Midnight in Parliament House', k: 'crown', major: 1, at: [28.6172, 77.2081], wiki: 'Tryst with Destiny', span: 6,
  d: 'Towards midnight on 14 August Nehru tells the Constituent Assembly that India has a “tryst with destiny”. At the stroke of twelve British rule ends, and Delhi, capital of the Raj since 1911, is the capital of independent India.',
  src: [WS('Tryst with Destiny'), WS('Independence Day (India)'), WS('Old Parliament House, New Delhi')],
  fx: [{ mark: [28.6172, 77.2081], label: 'Parliament House: the Constituent Assembly' }, { mark: [28.6144, 77.1996], label: 'Government House (Rashtrapati Bhavan)' }, { mark: [28.6129, 77.2293], label: 'India Gate' }] },

{ date: '1947-08-16', t: 'The flag on the Red Fort', k: 'crown', at: [28.6558, 77.2408], wiki: 'Red Fort', span: 6,
  d: 'Nehru raises the tricolour above the Lahori Gate of the Red Fort and speaks from its ramparts, as every prime minister has since. Nehru Memorial Museum records date this to 16 August, after a flag-raising at Princess Park on the 15th; Wikipedia gives the 15th.',
  src: [['August 1947: photographs of the Nehru Memorial Museum and Library — Google Arts & Culture', 'https://artsandculture.google.com/story/cQWhw_R_TBEA8A'], ['Nehru didn’t hoist the flag on the Red Fort on 15 August 1947 — India TV', 'https://www.indiatvnews.com/news/india/independence-day-2022-pt-nehru-didn-t-hoist-flag-on-red-fort-on-aug-15-1947-but-it-was-princess-park-where-tricolour-was-unfurled-2022-08-13-799674'],
        ['Nehru didn’t hoist India’s first tricolour at the Red Fort — ThePrint', 'https://theprint.in/opinion/no-nehru-didnt-hoist-indias-first-tricolour-at-red-fort-and-british-flag-wasnt-lowered/276641'], WS('Red Fort'), WS('Independence Day (India)')],
  fx: [{ mark: [28.6558, 77.2408], label: 'Red Fort: flag above the Lahori Gate' }, { mark: [28.6129, 77.2293], label: 'India Gate: flag-raising at Princess Park, 15 August' }] },

{ y: 1947.69, disp: 'September 1947', t: 'Partition violence in Delhi', k: 'disaster', war: 1, major: 1, g: PARTITION, at: [28.6507, 77.2330], wiki: 'Partition of India', nophoto: 1, span: 14,
  d: 'As Hindu and Sikh refugees from West Punjab pour in, the city’s Muslims are attacked. Nehru estimates 1,000 casualties; the historian Gyanendra Pandey puts Muslim deaths at 20,000 to 25,000. Tens of thousands are driven from their homes into camps.',
  src: [PART, CAMB],
  fx: [{ zone: [28.6520, 77.2300, 1.6], c: 'red', label: 'The old city' }, { arrow: [[28.95, 76.75], [28.78, 77.02], [28.6609, 77.2276]], c: 'orange', label: 'Refugees from West Punjab' },
       { mark: [28.6609, 77.2276], label: 'Delhi Junction' }] },

{ y: 1947.72, disp: 'September 1947', t: 'Camps in fort and tomb', k: 'people', g: PARTITION, at: [28.6094, 77.2442], wiki: 'Purana Qila', span: 7,
  d: 'Purana Qila and Humayun’s Tomb become camps for Muslims waiting to leave for Pakistan: by one count 150,000 to 200,000 people crowd the fort by September, when the government takes over both camps. Purana Qila is not emptied until early 1948.',
  src: [WS('Purana Qila'), WS('Humayun\'s tomb'), PART, CAMB],
  fx: [{ zone: [28.6094, 77.2442, 0.5], c: 'orange', label: 'Purana Qila camp' }, { zone: [28.5933, 77.2507, 0.4], c: 'orange', label: 'Humayun’s Tomb camp' },
       { path: [[28.6094, 77.2442], [28.6000, 77.2500], [28.5890, 77.2535]], c: 'orange', dash: 1, label: 'To the trains (schematic)' }, { mark: [28.5890, 77.2535], label: 'Nizamuddin station' }] },

{ y: 1947.8, disp: 'Autumn 1947', t: 'Kingsway Camp', k: 'people', g: PARTITION, at: [28.6981, 77.2064], wiki: 'Guru Tegh Bahadur Nagar, Delhi', span: 12,
  d: 'Refugees from Pakistan fill barracks and tents at Kingsway Camp, beside the university: the largest camp in Delhi. Accounts of its size run from 35,000 at a time to 300,000 in all. About 500,000 Hindus and Sikhs settle in Delhi; some 330,000 Muslims leave.',
  src: [WS('Guru Tegh Bahadur Nagar, Delhi'), PART, CAMB],
  fx: [{ zone: [28.6981, 77.2064, 1.0], c: 'orange', label: 'Kingsway Camp' }, { mark: [28.6911, 77.2141], label: 'Delhi University' }, { mark: [28.6558, 77.2408], label: 'Red Fort: refugees housed' }] },

{ date: '1948-01-30', t: 'Gandhi is shot', k: 'people', major: 1, at: [28.6019, 77.2144], lm: 'Gandhi Smriti', wiki: 'Assassination of Mahatma Gandhi', span: 5,
  d: 'Shortly after 5 pm Nathuram Godse fires three shots into Gandhi as he walks to his prayer meeting on the lawn of Birla House. He spent his last 144 days there, fasting from 13 January; a bomb went off at the meeting on the 20th.',
  src: [WS('Assassination of Mahatma Gandhi'), WS('Gandhi Smriti')],
  fx: [{ zone: [28.6019, 77.2144, 0.3], c: 'red', label: 'Birla House (Gandhi Smriti)' }] },

{ date: '1948-01-31', t: 'The pyre at Raj Ghat', k: 'people', at: [28.6405, 77.2493], lm: 'Raj Ghat', wiki: 'Raj Ghat and associated memorials', span: 7,
  d: 'Gandhi is cremated on the bank of the Yamuna, just outside the old city. A black marble platform with an eternal flame marks the spot, and the riverbank north of it becomes the cremation ground of the republic’s leaders.',
  src: [WS('Raj Ghat and associated memorials')],
  fx: [{ path: [[28.6019, 77.2144], [28.6129, 77.2293], [28.6282, 77.2410], [28.6405, 77.2493]], c: 'white', dash: 1, label: 'From Birla House (route schematic)' }, { zone: [28.6405, 77.2493, 0.35], c: 'gold', label: 'Raj Ghat' }] },

{ date: '1948-05', t: 'The state takes the buses', k: 'road', at: [28.6282, 77.2410], wiki: 'Delhi Transport Corporation', span: 9,
  d: 'The Government of India takes over the city’s buses from the Gwalior and Northern India Transport Company, whose service had fallen behind demand. The undertaking passes to the Municipal Corporation in 1958 and becomes the Delhi Transport Corporation in November 1971.',
  src: [WS('Delhi Transport Corporation')],
  fx: [{ mark: [28.6282, 77.2410], label: 'Indraprastha Estate: DTC headquarters today' }, { road: '^Mathura Road$', c: 'white', label: 'Mathura Road' }] },

{ date: '1948-11-10', t: 'First Test at the Kotla', k: 'sport', at: [28.6378, 77.2431], lm: 'Feroz Shah Kotla ground', wiki: 'Arun Jaitley Cricket Stadium', span: 4,
  d: 'India meet the West Indies in the first Test match played at the Feroz Shah Kotla, a ground laid out in 1883 beside the ruins of Firoz Shah’s fourteenth-century citadel. It is 10–14 November.',
  src: [WS('Arun Jaitley Cricket Stadium')],
  fx: [{ mark: [28.6378, 77.2431], label: 'Feroz Shah Kotla ground' }] },

{ y: 1949.5, disp: '1948 – 1950s', t: 'The refugee colonies', k: 'civic', g: PARTITION, at: [28.5706, 77.2364], wiki: 'Lajpat Nagar', whole: 1,
  d: 'From 1948 the government turns camps into permanent housing. Lajpat Nagar, Rajendra Nagar, Patel Nagar, Jangpura, Nizamuddin East and Punjabi Bagh rise on the city’s edges. Delhi’s population grows from 917,939 in 1941 to 1,744,072 in 1951.',
  src: [PART, WS('Lajpat Nagar'), WS('Rajendra Nagar, Delhi')],
  fx: [{ zone: [28.5706, 77.2364, 0.9], c: 'orange', label: 'Lajpat Nagar' }, { zone: [28.6425, 77.1783, 0.8], c: 'orange', label: 'Rajendra Nagar' }, { zone: [28.6450, 77.1693, 0.7], c: 'orange', label: 'Patel Nagar' },
       { zone: [28.5830, 77.2393, 0.6], c: 'orange', label: 'Jangpura' }, { zone: [28.5897, 77.2504, 0.5], c: 'orange', label: 'Nizamuddin East' }, { zone: [28.6675, 77.1213, 0.9], c: 'orange', label: 'Punjabi Bagh' },
       { zone: [28.6981, 77.2064, 0.8], c: 'orange', label: 'Kingsway Camp' }] },

/* ───────────── 1950s ───────────── */
{ date: '1950-01-26', t: 'The Republic', k: 'crown', major: 1, at: [28.6125, 77.2372], wiki: 'Republic Day (India)', span: 6,
  d: 'The Constitution, adopted on 26 November 1949, comes into force and Rajendra Prasad becomes the first President. The first Republic Day parade is held in the Irwin Amphitheatre, now the National Stadium, with President Sukarno of Indonesia as chief guest.',
  src: [WS('Republic Day (India)'), WS('Delhi Republic Day parade')],
  fx: [{ mark: [28.6125, 77.2372], label: 'Irwin Amphitheatre: the first parade' }, { mark: [28.6172, 77.2081], label: 'Parliament House' }, { mark: [28.6144, 77.1996], label: 'Rashtrapati Bhavan' }] },

{ date: '1951-03-04', t: 'The first Asian Games', k: 'sport', at: [28.6125, 77.2372], lm: 'National Stadium', wiki: '1951 Asian Games', span: 5,
  d: 'President Rajendra Prasad opens the First Asian Games in the National Stadium, built in 1933 as the Irwin Amphitheatre and the venue for every event. In eight days 489 athletes of 11 nations compete; Japan wins 24 golds, India 15.',
  src: [WS('1951 Asian Games'), WS('Major Dhyan Chand National Stadium')],
  fx: [{ zone: [28.6125, 77.2372, 0.3], c: 'gold', label: 'National Stadium' }, { mark: [28.6129, 77.2293], label: 'India Gate' }] },

{ date: '1952-03-17', t: 'Delhi’s first ministry', k: 'crown', at: [28.6863, 77.2237], wiki: 'Brahm Prakash (politician)', span: 9,
  d: 'Delhi becomes a Part C state with an assembly of 48 members. Congress wins 39 seats in the first election, and Chaudhary Brahm Prakash, in his early thirties, takes office as chief minister on 17 March 1952. His ministry’s powers are advisory.',
  src: [WS('Delhi Legislative Assembly'), WS('Brahm Prakash (politician)'), WS('1952 Delhi Legislative Assembly election')],
  fx: [{ mark: [28.6863, 77.2237], label: 'Old Secretariat, the Assembly’s seat' }] },

{ date: '1956-04-16', t: 'A station for New Delhi', k: 'rail', at: [28.6428, 77.2191], lm: 'New Delhi station', wiki: 'New Delhi railway station', span: 6,
  d: 'New Delhi’s station building, with a single platform, is inaugurated between Paharganj and Ajmeri Gate. Until now Old Delhi’s Delhi Junction has been the city’s main station; New Delhi grows to 16 platforms.',
  src: [WS('New Delhi railway station')],
  fx: [{ rail: 1924, c: 'gold', label: 'Line past New Delhi, 1924' }, { mark: [28.6428, 77.2191], label: 'New Delhi station' }, { mark: [28.6609, 77.2276], label: 'Delhi Junction' }] },

{ y: 1956.4, disp: '1956', t: 'AIIMS', k: 'edu', at: [28.5650, 77.2100], lm: 'AIIMS', wiki: 'All India Institute of Medical Sciences, Delhi', span: 6,
  d: 'Parliament passes the All India Institute of Medical Sciences Act in May 1956, on a bill moved by the health minister, Rajkumari Amrit Kaur. First meant for Calcutta, the teaching hospital rises at Ansari Nagar, where its foundation stone was laid in 1952.',
  src: [WS('All India Institute of Medical Sciences, Delhi')],
  fx: [{ zone: [28.5650, 77.2100, 0.5], c: 'blue', label: 'AIIMS' }, { road: 'Aurobindo Marg', c: 'white', label: 'Aurobindo Marg' }] },

{ y: 1956.8, disp: '1956', t: 'A hall and a hotel', k: 'civic', at: [28.6108, 77.2207], lm: 'Vigyan Bhavan', wiki: 'Vigyan Bhawan', span: 6,
  d: 'Two state buildings are finished in 1956: Vigyan Bhavan, the government’s conference hall, designed by R. P. Gehlote of the Central Public Works Department, and the Ashok Hotel in the new diplomatic enclave, built to house delegates to UNESCO’s ninth conference.',
  src: [WS('Vigyan Bhawan'), WS('Ashok Hotel'), WS('Chanakyapuri')],
  fx: [{ mark: [28.6108, 77.2207], label: 'Vigyan Bhavan' }, { mark: [28.5970, 77.1957], label: 'Ashok Hotel' }, { zone: [28.5915, 77.1719, 1.2], c: 'gold', label: 'Chanakyapuri, the diplomatic enclave' }] },

{ date: '1956-11-01', t: 'A Union Territory', k: 'crown', major: 1, at: [28.6863, 77.2237], wiki: 'States Reorganisation Act, 1956', whole: 1,
  d: 'Under the States Reorganisation Act Delhi ceases to be a Part C state and becomes a Union Territory, administered directly for the President. Its assembly and council of ministers are abolished; the city will not elect another for 37 years.',
  src: [WS('Delhi Legislative Assembly'), WS('States Reorganisation Act, 1956')],
  fx: [{ mark: [28.6863, 77.2237], label: 'Old Secretariat: the Assembly dissolved' }, { mark: [28.6172, 77.2081], label: 'Parliament House' }, { zone: [28.6400, 77.2200, 9.0], c: 'gold', label: 'Delhi, now under the Union government' }] },

{ date: '1957-12-30', t: 'The Delhi Development Authority', k: 'civic', at: [28.6277, 77.2461], wiki: 'Delhi Development Authority', whole: 1,
  d: 'A provisional authority set up by ordinance in 1955 to control building is replaced under the Delhi Development Act, 1957, and the Delhi Development Authority takes its name and role. It will plan the city and acquire, develop and sell much of its land.',
  src: [WS('Delhi Development Authority')],
  fx: [{ mark: [28.6277, 77.2461], label: 'Vikas Minar, the DDA’s later headquarters' }, { zone: [28.6315, 77.2167, 8.0], c: 'white', label: 'Built-up Delhi, late 1950s (schematic)' }] },

{ date: '1958-04-07', t: 'One municipal corporation', k: 'civic', at: [28.6572, 77.2275], wiki: 'Municipal Corporation of Delhi', whole: 1,
  d: 'The Municipal Corporation of Delhi comes into being under an Act of Parliament of 1957, replacing the Delhi Municipal Committee as the city’s main civic body. It also takes over the bus undertaking. In 2012 it is split in three.',
  src: [WS('Municipal Corporation of Delhi'), WS('Delhi Town Hall'), WS('Delhi Transport Corporation')],
  fx: [{ mark: [28.6572, 77.2275], label: 'Town Hall, Chandni Chowk: the corporation’s seat until 2009' }, { zone: [28.6520, 77.2300, 1.6], c: 'gold', label: 'The old city' }] },

{ y: 1958.6, disp: '1958', t: 'The Supreme Court’s own building', k: 'civic', at: [28.6223, 77.2394], lm: 'Supreme Court', wiki: 'Supreme Court of India', span: 5,
  d: 'The Supreme Court, which first sat on 28 January 1950 in the Chamber of Princes in Parliament House, moves to its own building on Tilak Marg. Rajendra Prasad had laid the foundation stone on 29 October 1954; Ganesh Bhikaji Deolalikar was the architect.',
  src: [WS('Supreme Court of India')],
  fx: [{ mark: [28.6223, 77.2394], label: 'Supreme Court' }, { path: [[28.6172, 77.2081], [28.6129, 77.2293], [28.6223, 77.2394]], c: 'gold', dash: 1, label: 'From Parliament House' }] },

{ date: '1959-09-15', t: 'Television begins', k: 'tech', at: [28.6222, 77.2119], wiki: 'Doordarshan', span: 9,
  d: 'An experimental television service goes on the air in Delhi from a small transmitter and a makeshift studio, as part of All India Radio. Daily transmissions begin in 1965. It grows into Doordarshan, separated from radio in 1976.',
  src: [WS('Doordarshan')],
  fx: [{ zone: [28.6222, 77.2119, 0.3], c: 'purple', label: 'All India Radio (Akashvani Bhavan), Parliament Street' }] },

{ date: '1959-11-01', t: 'The Delhi Zoo', k: 'park', at: [28.6044, 77.2462], lm: 'Delhi Zoo', wiki: 'National Zoological Park Delhi', span: 5,
  d: 'A zoo of 176 acres, first proposed in 1951, opens below the walls of Purana Qila. On the same day the Delhi Milk Scheme is commissioned to supply the city with milk. The zoo is renamed the National Zoological Park in 1982.',
  src: [WS('National Zoological Park Delhi'), WS('Delhi Milk Scheme')],
  fx: [{ zone: [28.6044, 77.2462, 0.5], c: 'green', label: 'Delhi Zoo' }, { mark: [28.6094, 77.2442], label: 'Purana Qila' }] },

/* ───────────── 1960s ───────────── */
{ date: '1960-12-18', t: 'The National Museum', k: 'edu', at: [28.6119, 77.2196], lm: 'National Museum', wiki: 'National Museum of India', span: 5,
  d: 'Vice-President Radhakrishnan opens the National Museum on Janpath. Its collection had been shown in the state rooms of Rashtrapati Bhavan since 15 August 1949; Nehru laid the foundation stone of the new building on 12 May 1955.',
  src: [WS('National Museum of India')],
  fx: [{ mark: [28.6119, 77.2196], label: 'National Museum' }, { mark: [28.6144, 77.1996], label: 'Rashtrapati Bhavan: the first display, 1949' }] },

{ y: 1961.62, disp: 'August 1961', t: 'IIT Delhi', k: 'edu', at: [28.5450, 77.1922], lm: 'IIT Delhi', wiki: 'IIT Delhi', span: 7,
  d: 'A College of Engineering and Technology, set up with British help, opens on 17 August with its first students; the Duke of Edinburgh laid its foundation stone at Hauz Khas on 28 January 1959. An Act of 1963 makes it an Indian Institute of Technology.',
  src: [WS('IIT Delhi')],
  fx: [{ zone: [28.5450, 77.1922, 0.7], c: 'blue', label: 'IIT campus, 320 acres' }, { road: 'Aurobindo Marg', c: 'white', label: 'Aurobindo Marg' }] },

{ y: 1962.5, disp: '1962', t: 'Airliners move to Palam', k: 'air', at: [28.5648, 77.1227], lm: 'Palam Airport', wiki: 'Indira Gandhi International Airport', span: 14,
  d: 'Passenger flights are shifted from Safdarjung, the city’s airport since 1929, to Palam, a wartime Royal Air Force station on the western outskirts with room for jets. Safdarjung keeps its flying club; it is closed to flying in 2002.',
  src: [WS('Safdarjung Airport'), WS('Indira Gandhi International Airport')],
  fx: [{ zone: [28.5648, 77.1227, 1.2], c: 'blue', label: 'Palam Airport' }, { mark: [28.5844, 77.2058], label: 'Safdarjung Airport' },
       { arrow: [[28.5844, 77.2058], [28.5800, 77.1650], [28.5665, 77.1300]], c: 'blue', label: 'Flights move west' }] },

{ date: '1962-09-01', t: 'The Master Plan', k: 'civic', major: 1, at: [28.6277, 77.2461], wiki: 'Delhi Development Authority', whole: 1,
  d: 'The first Master Plan for Delhi is published, drawn up by the Town Planning Organisation with a Ford Foundation team under Albert Mayer. It looks ahead to 1981, zones the city by use and rests on large-scale public acquisition of land.',
  src: [['Master Plan for Delhi 1962 — Delhi Development Authority', 'https://dda.gov.in/master-plan-1962'], WS('Delhi Development Authority'), WS('Albert Mayer (planner)')],
  fx: [{ road: '^Ring Road$|^Mahatma Gandhi (Marg|Road)$', c: 'gold', label: 'Ring Road' }, { zone: [28.6315, 77.2167, 13.0], c: 'white', label: 'Area to be urbanised by 1981 (schematic)' }] },

{ date: '1964-05-27', t: 'Nehru dies', k: 'people', at: [28.6497, 77.2459], lm: 'Shanti Van', wiki: 'Jawaharlal Nehru', span: 8,
  d: 'Jawaharlal Nehru, prime minister since 1947, dies at Teen Murti Bhavan, his home for sixteen years. He is cremated the next day on the Yamuna bank north of Raj Ghat, at the place named Shanti Van, the forest of peace.',
  src: [WS('Jawaharlal Nehru'), WS('Teen Murti Bhavan'), WS('Raj Ghat and associated memorials')],
  fx: [{ mark: [28.6028, 77.1988], label: 'Teen Murti Bhavan' }, { arrow: [[28.6028, 77.1988], [28.6129, 77.2293], [28.6405, 77.2480], [28.6497, 77.2459]], c: 'white', label: 'Funeral procession (route schematic)' },
       { zone: [28.6497, 77.2459, 0.3], c: 'gold', label: 'Shanti Van' }] },

{ y: 1966.75, disp: 'September 1966', t: 'A Metropolitan Council', k: 'crown', at: [28.6863, 77.2237], wiki: 'Delhi Metropolitan Council', whole: 1,
  d: 'The Delhi Administration Act gives the Union Territory a Metropolitan Council of 56 elected and five nominated members, under a Chief Executive Councillor. It meets in the Old Secretariat and can only advise. It lasts until 1990.',
  src: [WS('Delhi Metropolitan Council')],
  fx: [{ mark: [28.6863, 77.2237], label: 'Old Secretariat' }] },

{ date: '1966-10-31', t: 'Delhi’s own High Court', k: 'civic', at: [28.6090, 77.2361], lm: 'Delhi High Court', wiki: 'Delhi High Court', span: 5,
  d: 'The Delhi High Court is established under an Act of 1966. Until now the city’s appeals have gone to the High Court of Punjab, successor to the court at Lahore that had held jurisdiction over Delhi since 1919.',
  src: [WS('Delhi High Court')],
  fx: [{ mark: [28.6090, 77.2361], label: 'Delhi High Court (present building)' }, { mark: [28.6223, 77.2394], label: 'Supreme Court' }] },

{ date: '1966-11-07', t: 'Riot at Parliament', k: 'disaster', war: 1, at: [28.6172, 77.2081], wiki: '1966 anti-cow slaughter riot', span: 5,
  d: 'A march led by Hindu ascetics demanding a national ban on cow slaughter reaches Parliament and turns to rioting. Vehicles and buildings are burnt and the house of K. Kamaraj is broken into. Seven or eight people die; about 1,500 are arrested.',
  src: [WS('1966 anti-cow slaughter riot')],
  fx: [{ zone: [28.6172, 77.2081, 0.6], c: 'red', label: 'Parliament House and Parliament Street' }] },

{ date: '1969-03-01', t: 'The first Rajdhani', k: 'rail', at: [28.6428, 77.2191], wiki: 'Rajdhani Express', span: 20,
  d: 'At 5.30 pm the first Rajdhani Express leaves New Delhi for Howrah, 1,450 km away, and arrives at 10.50 the next morning: 17 hours 20 minutes behind a diesel locomotive. Fast air-conditioned trains to the state capitals follow.',
  src: [WS('Howrah–New Delhi Rajdhani Express (via Gaya)'), WS('Rajdhani Express')],
  fx: [{ rail: 1924, c: 'gold', label: 'The line through New Delhi station' }, { rail: 1864, c: 'gold', label: 'Main line east to Howrah' }, { mark: [28.6428, 77.2191], label: 'New Delhi station' }, { mark: [28.6529, 77.4282], label: 'Ghaziabad' }] },

{ date: '1969-04-22', t: 'Jawaharlal Nehru University', k: 'edu', at: [28.5402, 77.1646], lm: 'JNU', wiki: 'Jawaharlal Nehru University', span: 9,
  d: 'The Jawaharlal Nehru University Act, passed by the Lok Sabha on 16 November 1966, comes into force. The research university is given about 1,000 acres of rocky ridge land in the south of the city, near the new IIT.',
  src: [WS('Jawaharlal Nehru University')],
  fx: [{ zone: [28.5402, 77.1646, 1.1], c: 'blue', label: 'JNU campus' }, { mark: [28.5450, 77.1922], label: 'IIT Delhi' }] },

/* ───────────── 1970s ───────────── */
{ date: '1972-01-26', t: 'A flame under India Gate', k: 'people', at: [28.6129, 77.2293], wiki: 'Amar Jawan Jyoti', span: 5,
  d: 'After the war of 3–16 December 1971, which ended with the fall of Dhaka, the Amar Jawan Jyoti is inaugurated beneath the arch of India Gate. It is the nation’s war memorial until 2019; in 2022 its flame is merged with the National War Memorial’s.',
  src: [WS('Amar Jawan Jyoti')],
  fx: [{ mark: [28.6129, 77.2293], label: 'India Gate: Amar Jawan Jyoti' }] },

{ date: '1972-06-14', t: 'Flight 471 falls short', k: 'disaster', at: [28.5060, 77.3283], wiki: 'Japan Air Lines Flight 471', span: 26,
  d: 'A Japan Air Lines DC-8 from Bangkok, cleared for a straight-in approach to Palam, comes down on the bank of the Yamuna. Of 89 aboard 86 die, and four on the ground. On 31 May 1973 an Indian Airlines 737 crashes on approach: 48 dead.',
  src: [WS('Japan Air Lines Flight 471'), WS('Indian Airlines Flight 440')],
  fx: [{ arrow: [[28.50, 77.60], [28.5040, 77.4500], [28.5060, 77.3283]], c: 'red', label: 'Approach from the east (schematic)' }, { zone: [28.5060, 77.3283, 1.0], c: 'red', label: 'Crash site on the Yamuna bank (approximate)' },
       { path: [[28.5060, 77.3283], [28.5400, 77.2100], [28.5648, 77.1227]], c: 'white', dash: 1, label: 'Intended path to Palam' }, { mark: [28.5648, 77.1227], label: 'Palam Airport' }] },

{ date: '1972-11-03', t: 'Pragati Maidan', k: 'industry', at: [28.6194, 77.2425], lm: 'Pragati Maidan', wiki: 'Bharat Mandapam', span: 5,
  d: 'Indira Gandhi opens a fairground of some 150 acres north of Purana Qila for Asia 72, a trade fair marking 25 years of independence. Its Hall of Nations, by Raj Rewal, is a concrete space frame; it is demolished in 2017.',
  src: [WS('Bharat Mandapam')],
  fx: [{ zone: [28.6194, 77.2425, 0.6], c: 'gold', label: 'Pragati Maidan' }, { mark: [28.6094, 77.2442], label: 'Purana Qila' }] },

{ y: 1973.5, disp: '1973', t: 'Badarpur power station', k: 'industry', at: [28.5045, 77.3072], lm: 'Badarpur power station', until: 2018, wiki: 'Badarpur Thermal Power Station', span: 12,
  d: 'A coal-fired power station is commissioned at Badarpur, on the Mathura Road at the city’s southern edge. It grows to five units and 705 MW under NTPC, drawing cooling water from the Agra Canal. It is shut for good on 15 October 2018.',
  src: [WS('Badarpur Thermal Power Station')],
  fx: [{ zone: [28.5045, 77.3072, 0.9], c: 'purple', label: 'Badarpur Thermal Power Station' }, { road: '^Mathura Road$', c: 'white', label: 'Mathura Road' }] },

{ date: '1975-06-25', t: 'A rally, then the Emergency', k: 'crown', major: 1, g: EMERGENCY, at: [28.6419, 77.2307], lm: 'Ramlila Maidan', wiki: 'The Emergency (India)', span: 6,
  d: 'Jayaprakash Narayan and opposition leaders address more than 100,000 people at Ramlila Maidan. Minutes before midnight the President, on Indira Gandhi’s advice, proclaims an internal emergency. Opposition leaders are arrested and the press censored; it lasts until 21 March 1977.',
  src: [WS('Ramlila Maidan'), EMERG],
  fx: [{ zone: [28.6419, 77.2307, 0.35], c: 'orange', label: 'Ramlila Maidan' }, { mark: [28.6144, 77.1996], label: 'Rashtrapati Bhavan: the proclamation' }] },

{ date: '1975-10-02', t: 'The Ring Railway', k: 'rail', at: [28.5822, 77.1862], wiki: 'Delhi Ring Railway', whole: 1,
  d: 'A line round the south and west of the city, from Lajpat Nagar by Safdarjung and Patel Nagar to Adarsh Nagar, is opened so that goods trains can avoid the main stations. Passenger trains on the 35 km ring start with the 1982 Asian Games.',
  src: [WS('Delhi Ring Railway')],
  fx: [{ rail: 1975, c: 'gold', label: 'Delhi Avoiding Line, 2 October 1975' }, { mark: [28.5793, 77.2440], label: 'Lajpat Nagar' }, { mark: [28.5822, 77.1862], label: 'Safdarjung' },
       { mark: [28.6598, 77.1570], label: 'Patel Nagar' }, { mark: [28.7144, 77.1673], label: 'Adarsh Nagar' }] },

{ date: '1976-04-17', t: 'Noida is founded', k: 'civic', at: [28.5902, 77.3125], wiki: 'Noida', span: 20,
  d: 'Uttar Pradesh creates the New Okhla Industrial Development Authority to build an industrial town across the Yamuna from Okhla, part of the urbanisation drive of the Emergency. The city keeps 17 April as Noida Day.',
  src: [WS('Noida')],
  fx: [{ zone: [28.5800, 77.3250, 3.0], c: 'gold', label: 'Noida: the first sectors' }, { mark: [28.5595, 77.2656], label: 'Okhla' },
       { arrow: [[28.5595, 77.2656], [28.5700, 77.2950], [28.5850, 77.3150]], c: 'gold', label: 'Industry to cross the river' }] },

{ date: '1976-04-19', t: 'Turkman Gate', k: 'disaster', war: 1, major: 1, g: EMERGENCY, at: [28.6423, 77.2327], wiki: 'Turkman gate demolition and rioting', nophoto: 1, span: 5,
  d: 'Development Authority bulldozers, at work since 13 April, clear houses by Turkman Gate. On 19 April (18 April in some accounts) police fire on residents who resist. Police admit six deaths; an officer later says at least 20; two journalists count 12.',
  src: [WS('Turkman gate demolition and rioting'), ['Gory Gate — The Week', 'https://www.theweek.in/theweek/cover/Gory-Gate.html'], ['For displaced residents of Turkman Gate — ThePrint', 'https://theprint.in/india/for-displaced-residents-of-old-delhis-turkman-gate-jahangirpuri-is-flashback-to-1976-horror/927200'], WS('Sanjay Gandhi')],
  fx: [{ zone: [28.6423, 77.2327, 0.3], c: 'red', label: 'Turkman Gate' }, { mark: [28.6507, 77.2330], label: 'Jama Masjid' },
       { arrow: [[28.6423, 77.2327], [28.6300, 77.2700], [28.6056, 77.3066]], c: 'orange', label: 'Residents moved across the Yamuna' }] },

{ y: 1976.6, disp: '1975 – 1977', t: 'The resettlement colonies', k: 'people', g: EMERGENCY, at: [28.6056, 77.3066], wiki: 'The Emergency (India)', whole: 1,
  d: 'In the “beautification” drive run by Sanjay Gandhi and Jagmohan of the Development Authority, some 150,000 structures are demolished and an estimated 700,000 people displaced. They are sent to bare plots on the edges, among them Trilokpuri, Nand Nagri and Jahangirpuri.',
  src: [EMERG, ['Gory Gate — The Week', 'https://www.theweek.in/theweek/cover/Gory-Gate.html'], WS('Trilokpuri Assembly constituency'), ['Homes bulldozed to beautify Delhi in 1976 — ThePrint', 'https://theprint.in/pageturner/excerpt/congress-bulldozed-centuries-old-homes-to-beautify-delhi-in-1976-it-was-never-reported/1927284'], WS('Shah Commission')],
  fx: [{ zone: [28.6056, 77.3066, 1.0], c: 'orange', label: 'Trilokpuri' }, { zone: [28.6978, 77.3057, 0.9], c: 'orange', label: 'Nand Nagri' },
       { zone: [28.7260, 77.1627, 0.9], c: 'orange', label: 'Jahangirpuri' }, { zone: [28.6520, 77.2300, 1.6], c: 'white', label: 'The old city' }] },

{ y: 1976.9, disp: '1976', t: 'A bus terminus at Kashmere Gate', k: 'road', at: [28.6686, 77.2295], lm: 'Kashmere Gate ISBT', wiki: 'Maharana Pratap Inter State Bus Terminus', span: 6,
  d: 'The Inter State Bus Terminus opens outside Kashmere Gate, gathering the long-distance buses of northern India in one place. It remains Delhi’s only such terminus until the 1990s, and now handles over 1,800 buses a day.',
  src: [WS('Maharana Pratap Inter State Bus Terminus')],
  fx: [{ mark: [28.6686, 77.2295], label: 'Inter State Bus Terminus' }, { road: '^(Grand Trunk Road|G\\.?T\\.? Road)$', c: 'white', label: 'Grand Trunk Road' }] },

{ date: '1977-02-01', t: 'The Rail Museum', k: 'edu', at: [28.5847, 77.1814], lm: 'National Rail Museum', wiki: 'National Rail Museum, New Delhi', span: 5,
  d: 'The Rail Transport Museum is inaugurated at Chanakyapuri by the railway minister, Kamalapati Tripathi. Its yard of more than four hectares holds locomotives and carriages from a century of Indian railways.',
  src: [WS('National Rail Museum, New Delhi')],
  fx: [{ zone: [28.5847, 77.1814, 0.3], c: 'blue', label: 'Rail Museum' }, { mark: [28.5822, 77.1862], label: 'Safdarjung station' }] },

{ date: '1978-03-17', t: 'A tornado in north Delhi', k: 'disaster', at: [28.6867, 77.2050], wiki: 'Tornadoes of 1978', nophoto: 1, span: 7,
  d: 'At about 6.05 pm a tornado cuts through the University area and nearby parts of north Delhi. It lasts about three minutes. Twenty-eight people are killed and some 700 injured.',
  src: [['North Delhi tornado of 17 March 1978 — Mausam (India Meteorological Department)', 'https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/view/4283'], ['Tornado — FiftyTwo', 'https://fiftytwo.in/story/tornado/'], WS('Tornadoes of 1978')],
  fx: [{ zone: [28.6867, 77.2050, 1.2], c: 'red', label: 'University area (track approximate)' }] },

{ date: '1978-09-06', t: 'The Yamuna in flood', k: 'disaster', at: [28.6636, 77.2487], wiki: 'Yamuna', span: 30,
  d: 'On 5–6 September the Yamuna reaches 207.49 m at the Old Railway Bridge, with 7,175 cumecs passing: its highest recorded level until July 2023. An embankment gives way and Alipur block and Model Town go under water. Higher embankments follow.',
  src: [FLOOD, ['Floods — Delhi Disaster Management Authority', 'https://ddma.delhi.gov.in/ddma/floods'], WS('2023 North India floods')],
  fx: [{ mark: [28.6636, 77.2487], label: 'Old Railway Bridge: 207.49 m' }, { zone: [28.7973, 77.1387, 3.0], c: 'blue', label: 'Alipur block' }, { zone: [28.7073, 77.1885, 1.0], c: 'blue', label: 'Model Town' }] },

/* ───────────── 1980s ───────────── */
{ date: '1980-06-23', t: 'Sanjay Gandhi’s crash', k: 'disaster', at: [28.6060, 77.1920], wiki: 'Sanjay Gandhi', span: 6,
  d: 'At 8.10 am Sanjay Gandhi, the prime minister’s younger son and a member of the Lok Sabha, loses control of a light aircraft during an aerobatic manoeuvre and crashes in the Diplomatic Enclave. He and his passenger, Captain Subhash Saxena, are killed.',
  src: [WS('Sanjay Gandhi'), ['India: Death of the Crown Prince — Time', 'https://time.com/archive/6698390/india-death-of-the-crown-prince']],
  fx: [{ zone: [28.6060, 77.1920, 0.8], c: 'red', label: 'Crash site, behind Willingdon Crescent (approximate)' }, { mark: [28.5844, 77.2058], label: 'Safdarjung Airport and its flying club' }] },

{ date: '1981-12-04', t: 'Stampede in the Qutb Minar', k: 'disaster', at: [28.5244, 77.1852], wiki: 'Qutb Minar', span: 5,
  d: 'The lights fail on the staircase inside the Qutb Minar and 300 to 400 visitors rush for the door. Forty-five are killed, most of them schoolchildren. The public is never again allowed to climb the tower.',
  src: [WS('Qutb Minar')],
  fx: [{ zone: [28.5244, 77.1852, 0.3], c: 'red', label: 'Qutb Minar' }] },

{ date: '1982-08-15', t: 'Television in colour', k: 'tech', g: ASIAD, at: [28.6558, 77.2408], wiki: 'Doordarshan', span: 9,
  d: 'Colour television comes to India with the live telecast of Indira Gandhi’s Independence Day speech from the Red Fort, in time for the Asian Games in November. National programmes begin the same year.',
  src: [WS('Doordarshan')],
  fx: [{ mark: [28.6558, 77.2408], label: 'Red Fort: the first colour telecast' }, { mark: [28.5829, 77.2344], label: 'Jawaharlal Nehru Stadium' }] },

{ date: '1982-11-19', t: 'The Ninth Asian Games', k: 'sport', major: 1, g: ASIAD, at: [28.5829, 77.2344], lm: 'Jawaharlal Nehru Stadium', wiki: '1982 Asian Games', span: 14,
  d: 'The Games open in the new Jawaharlal Nehru Stadium and run to 4 December: 33 nations, 196 events in 21 sports, and Appu the elephant as mascot. An indoor stadium by the Yamuna and a shooting range at Tughlakabad are built for them.',
  src: [WS('1982 Asian Games'), WS('Jawaharlal Nehru Stadium, Delhi'), WS('Indira Gandhi Arena'), ['Asian Games 1982 — Olympics.com', 'https://olympics.com/en/news/asian-games-1982-india']],
  fx: [{ zone: [28.5829, 77.2344, 0.4], c: 'gold', label: 'Jawaharlal Nehru Stadium' }, { mark: [28.6312, 77.2496], label: 'Indraprastha indoor stadium' }, { mark: [28.5001, 77.2675], label: 'Shooting range, Tughlakabad' }] },

{ y: 1982.9, disp: '1982', t: 'A city rebuilt for the Games', k: 'road', g: ASIAD, at: [28.5478, 77.2186], lm: 'Asian Games Village', wiki: 'Asian Games Village (Delhi)', whole: 1,
  d: 'Raj Rewal’s Games Village of about 850 flats rises beside Siri Fort, with an auditorium next to it. The city gets flyovers, among them those at the Oberoi hotel and on Lodhi Road, and passenger trains on the Ring Railway.',
  src: [WS('Asian Games Village (Delhi)'), WS('Siri Fort Auditorium'), WS('Delhi Ring Railway'), ['Four Delhi flyovers set for repair — Hindustan Times', 'https://www.pressreader.com/india/hindustan-times-patiala/20181110/282398400437985']],
  fx: [{ zone: [28.5478, 77.2186, 0.5], c: 'gold', label: 'Asian Games Village' }, { mark: [28.5533, 77.2108], label: 'Siri Fort Auditorium' },
       { rail: 1975, c: 'white', label: 'Ring Railway: passenger trains' }, { road: '^Ring Road$|^Mahatma Gandhi (Marg|Road)$', c: 'gold', label: 'Ring Road' }] },

{ date: '1983-03-07', t: 'Two summits', k: 'crown', at: [28.6108, 77.2207], wiki: '7th Summit of the Non-Aligned Movement', span: 14,
  d: 'Indira Gandhi chairs the seventh Non-Aligned summit at Vigyan Bhavan on 7–12 March, and on 23–29 November the Commonwealth heads of government, from 42 countries. A terminal put up at Palam in 1982 for the visitors later serves domestic flights.',
  src: [WS('7th Summit of the Non-Aligned Movement'), WS('1983 Commonwealth Heads of Government Meeting'), WS('Indira Gandhi International Airport')],
  fx: [{ mark: [28.6108, 77.2207], label: 'Vigyan Bhavan' }, { mark: [28.5648, 77.1227], label: 'Palam: Terminal 1A, 1982' }, { road: 'Sardar Patel Marg|Palam Marg', c: 'white', label: 'Road from the airport' }] },

{ date: '1983-12-14', t: 'The first Maruti', k: 'industry', major: 1, at: [28.4962, 77.0697], lm: 'Maruti works', wiki: 'Maruti Suzuki', span: 16,
  d: 'Indira Gandhi hands over the keys of the first Maruti 800, built at Gurgaon by Maruti Udyog, a government company formed in February 1981 with Suzuki of Japan. The plant’s capacity reaches 100,000 cars a year by 1988, and Gurgaon’s growth begins.',
  src: [WS('Maruti Suzuki'), WS('Maruti 800'), WS('Gurgaon')],
  fx: [{ zone: [28.4962, 77.0697, 0.9], c: 'purple', label: 'Maruti works, Gurgaon' }, { mark: [28.4891, 77.0112], label: 'Gurgaon station' }, { road: 'Delhi-Gurugram Expressway', c: 'white', label: 'Delhi–Jaipur highway' }] },

{ date: '1984-10-31', t: 'Indira Gandhi is assassinated', k: 'people', major: 1, g: NOV84, at: [28.6002, 77.2061], wiki: 'Assassination of Indira Gandhi', span: 7,
  d: 'At about 9.20 am the prime minister is shot by two Sikh bodyguards, Beant Singh and Satwant Singh, in the garden between her house at 1 Safdarjung Road and her office. She is taken to AIIMS and declared dead at 2.20 pm.',
  src: [WS('Assassination of Indira Gandhi')],
  fx: [{ zone: [28.6002, 77.2061, 0.25], c: 'red', label: '1 Safdarjung Road' }, { path: [[28.6002, 77.2061], [28.5850, 77.2080], [28.5650, 77.2100]], c: 'white', dash: 1, label: 'To AIIMS (route schematic)' }, { mark: [28.5650, 77.2100], label: 'AIIMS' }] },

{ date: '1984-11-01', t: 'The killings begin', k: 'disaster', war: 1, g: NOV84, at: [28.6056, 77.3066], wiki: '1984 anti-Sikh riots', nophoto: 1, whole: 1,
  d: 'Crowds outside AIIMS attack Sikhs on the evening of 31 October and stone the President’s car. From the next morning organised mobs kill Sikhs and burn homes and gurdwaras, worst in the outer colonies: Trilokpuri, Sultanpuri, Mangolpuri and Palam Colony.',
  src: [RIOTS84],
  fx: [{ zone: [28.6056, 77.3066, 1.0], c: 'red', label: 'Trilokpuri' }, { zone: [28.6997, 77.0663, 1.0], c: 'red', label: 'Sultanpuri' }, { zone: [28.6873, 77.0960, 0.9], c: 'red', label: 'Mangolpuri' },
       { zone: [28.5813, 77.0958, 0.9], c: 'red', label: 'Palam Colony' }, { mark: [28.5650, 77.2100], label: 'AIIMS: first attacks, 31 October' }] },

{ date: '1984-11-03', t: 'Cremation, and the army', k: 'disaster', war: 1, g: NOV84, at: [28.6441, 77.2490], lm: 'Shakti Sthal', wiki: 'Shakti Sthal', span: 8,
  d: 'Indira Gandhi, who has lain in state at Teen Murti Bhavan since 1 November, is cremated near Raj Ghat at the place now called Shakti Sthal. Only by late evening do the army and police bring the violence under control.',
  src: [WS('Assassination of Indira Gandhi'), RIOTS84, WS('Shakti Sthal')],
  fx: [{ mark: [28.6028, 77.1988], label: 'Teen Murti Bhavan: lying in state' }, { arrow: [[28.6028, 77.1988], [28.6129, 77.2293], [28.6380, 77.2480], [28.6441, 77.2490]], c: 'white', label: 'Funeral procession (route schematic)' },
       { zone: [28.6441, 77.2490, 0.3], c: 'gold', label: 'Shakti Sthal' }] },

{ y: 1984.86, disp: 'November 1984', t: 'The toll', k: 'people', g: NOV84, at: [28.6447, 77.0892], wiki: 'Delhi Sikhs', whole: 1,
  d: 'Official counts put the dead in Delhi at about 2,800; a committee reports 2,733 in 1987, and other estimates are far higher. At least 50,000 Sikhs are displaced. Flats at Tilak Vihar are given to widows and children: the “Widow Colony”.',
  src: [RIOTS84, WS('Delhi Sikhs')],
  fx: [{ zone: [28.6447, 77.0892, 0.6], c: 'white', label: 'Tilak Vihar' }, { zone: [28.6056, 77.3066, 1.0], c: 'red', label: 'Trilokpuri' }, { zone: [28.6997, 77.0663, 1.0], c: 'red', label: 'Sultanpuri' }, { zone: [28.6873, 77.0960, 0.9], c: 'red', label: 'Mangolpuri' }] },

{ y: 1985.1, disp: '1985', t: 'A National Capital Region', k: 'civic', at: [28.6315, 77.2167], wiki: 'National Capital Region (India)', whole: 1,
  d: 'An Act of Parliament creates the National Capital Region and its Planning Board, to plan Delhi together with the surrounding districts of Haryana, Uttar Pradesh and Rajasthan. Gurgaon, Faridabad, Ghaziabad and Noida are to take the capital’s growth.',
  src: [WS('National Capital Region (India)')],
  fx: [{ mark: [28.4560, 77.0290], label: 'Gurgaon' }, { mark: [28.4108, 77.3071], label: 'Faridabad' }, { mark: [28.6529, 77.4282], label: 'Ghaziabad' }, { mark: [28.5902, 77.3125], label: 'Noida' },
       { zone: [28.6315, 77.2167, 16.0], c: 'gold', label: 'Delhi' }] },

{ date: '1985-05-10', t: 'The transistor bombs', k: 'disaster', war: 1, at: [28.6318, 77.2194], wiki: 'Insurgency in Punjab, India', nophoto: 1, whole: 1,
  d: 'Bombs hidden in transistor radios go off in buses and public places in Delhi and nearby towns of Haryana and Uttar Pradesh. Forty-nine people are killed and 127 injured in Delhi alone. In 2020 a court acquits the 30 surviving accused.',
  src: [['Delhi court acquits 30 in 35-year-old transistor bomb blasts case — Deccan Herald', 'https://www.deccanherald.com/india/delhi-court-acquits-30-people-in-35-year-old-transistor-bomb-blasts-case-812063.html'], WS('List of terrorist incidents in India')],
  fx: [{ zone: [28.6400, 77.2200, 9.0], c: 'red', label: 'Buses and public places across the city (sites not mapped)' }] },

{ date: '1986-05-02', t: 'Indira Gandhi International Airport', k: 'air', at: [28.5587, 77.0872], lm: 'IGI Airport', wiki: 'Indira Gandhi International Airport', span: 14,
  d: 'A new international terminal, nearly four times the size of the old one at Palam, opens on 2 May (1 May in some accounts) at a reported cost of Rs 95 crore, and the airport is renamed for Indira Gandhi. Palam’s terminal keeps domestic flights.',
  src: [WS('Indira Gandhi International Airport')],
  fx: [{ zone: [28.5587, 77.0872, 0.9], c: 'blue', label: 'Terminal 2' }, { mark: [28.5648, 77.1227], label: 'Palam terminal: domestic' }] },

{ date: '1986-12-24', t: 'The Lotus Temple', k: 'temple', at: [28.5533, 77.2586], lm: 'Lotus Temple', wiki: 'Lotus Temple', span: 5,
  d: 'The Baháʼí House of Worship at Bahapur is dedicated, and opens to the public on 1 January 1987. Fariborz Sahba’s hall for 1,300 is a half-open lotus of 27 marble-clad concrete petals, set in three rings of nine.',
  src: [WS('Lotus Temple')],
  fx: [{ zone: [28.5533, 77.2586, 0.4], c: 'white', label: 'Lotus Temple' }, { mark: [28.5493, 77.2530], label: 'Nehru Place' }] },

{ date: '1988-07-10', t: 'The first Shatabdi', k: 'rail', at: [28.6428, 77.2191], wiki: 'Shatabdi Express', span: 26,
  d: 'The railway minister, Madhavrao Scindia, announces the Shatabdi Express for the centenary of Nehru’s birth. The first runs from New Delhi to Gwalior at up to 140 km/h, then the fastest train in the country.',
  src: [WS('Shatabdi Express')],
  fx: [{ rail: 1904, c: 'gold', label: 'Agra–Delhi chord, towards Gwalior' }, { mark: [28.6428, 77.2191], label: 'New Delhi station' }, { mark: [28.5890, 77.2535], label: 'Nizamuddin' }] },

{ date: '1988-10-25', t: 'Farmers at the Boat Club', k: 'people', at: [28.6138, 77.2133], wiki: 'Mahendra Singh Tikait', span: 6,
  d: 'Mahendra Singh Tikait of the Bharatiya Kisan Union brings some 500,000 farmers, mostly from western Uttar Pradesh, to the Boat Club lawns near Parliament. From 25 to 31 October they occupy the central vista from Vijay Chowk to India Gate.',
  src: [WS('Mahendra Singh Tikait'), WS('Bharatiya Kisan Union')],
  fx: [{ arrow: [[28.80, 77.60], [28.7000, 77.4000], [28.6300, 77.2600], [28.6138, 77.2133]], c: 'green', label: 'From western Uttar Pradesh' }, { zone: [28.6138, 77.2133, 0.5], c: 'green', label: 'Boat Club lawns, between Krishi Bhavan and Udyog Bhavan' },
       { mark: [28.6157, 77.2091], label: 'Vijay Chowk' }, { mark: [28.6129, 77.2293], label: 'India Gate' }] },

{ y: 1988.9, disp: '1988', t: 'The Pitampura tower', k: 'tech', at: [28.6972, 77.1504], lm: 'Pitampura TV Tower', wiki: 'Pitampura TV Tower', span: 7,
  d: 'A television tower 235 m high is completed at Pitampura, in the new north-western suburbs. It carries Doordarshan’s signal across a city that has had colour television for six years.',
  src: [WS('Pitampura TV Tower')],
  fx: [{ mark: [28.6972, 77.1504], label: 'Pitampura TV Tower, 235 m' }, { zone: [28.7150, 77.1154, 2.0], c: 'white', label: 'Rohini, a DDA sub-city of the 1980s' }] },

{ date: '1989-01-01', t: 'Safdar Hashmi is attacked', k: 'people', at: [28.6659, 77.3512], wiki: 'Safdar Hashmi', span: 9,
  d: 'The street-theatre group Jana Natya Manch is attacked while performing Halla Bol at Jhandapur, Sahibabad, during the Ghaziabad municipal elections. Its founder, the playwright Safdar Hashmi, dies of his injuries the next day, aged 34.',
  src: [WS('Safdar Hashmi'), WS('Jana Natya Manch')],
  fx: [{ zone: [28.6659, 77.3512, 0.9], c: 'red', label: 'Jhandapur, Sahibabad (position approximate)' }, { mark: [28.6743, 77.3644], label: 'Sahibabad Junction' }] },

/* ───────────── 1990s ───────────── */
{ date: '1990-09-19', t: 'The Mandal protests', k: 'people', at: [28.5398, 77.2556], wiki: 'Mandal Commission protests of 1990', span: 9,
  d: 'In August V. P. Singh’s government reserves 27 per cent of central government jobs for the backward classes, and students take to the streets. On 19 September Rajiv Goswami of Deshbandhu College sets himself alight; he survives, and other attempts follow.',
  src: [WS('Mandal Commission protests of 1990'), WS('Rajiv Goswami')],
  fx: [{ mark: [28.5398, 77.2556], label: 'Deshbandhu College' }, { mark: [28.5650, 77.2100], label: 'AIIMS crossing, a centre of the protests' }, { zone: [28.6911, 77.2141, 0.9], c: 'orange', label: 'Delhi University' }] },

{ date: '1993-11-06', t: 'An elected government again', k: 'crown', major: 1, at: [28.6863, 77.2237], wiki: '1993 Delhi Legislative Assembly election', whole: 1,
  d: 'A constitutional amendment in force from 1 February 1992 makes Delhi the National Capital Territory, with an assembly of 70. In its first election the BJP wins 49 seats and Congress 14; Madan Lal Khurana is sworn in as chief minister on 2 December.',
  src: [WS('1993 Delhi Legislative Assembly election'), WS('Madan Lal Khurana'), WS('List of amendments of the Constitution of India')],
  fx: [{ mark: [28.6863, 77.2237], label: 'Old Secretariat: the Assembly' }, { zone: [28.6400, 77.2200, 14.0], c: 'gold', label: 'National Capital Territory' }] },

{ date: '1994-03', t: 'Dilli Haat', k: 'people', at: [28.5732, 77.2085], lm: 'Dilli Haat', wiki: 'Dilli Haat', span: 4,
  d: 'A permanent crafts and food market opens on six acres of reclaimed ground opposite INA Market. Craftsmen from each state take its 62 stalls in rotation, for a small daily rent.',
  src: [WS('Dilli Haat')],
  fx: [{ mark: [28.5732, 77.2085], label: 'Dilli Haat' }, { road: 'Aurobindo Marg', c: 'white', label: 'Aurobindo Marg' }] },

{ date: '1995-05-03', t: 'A metro company', k: 'metro', at: [28.6672, 77.2166], wiki: 'Delhi Metro Rail Corporation', whole: 1,
  d: 'The Delhi Metro Rail Corporation is created, owned half and half by the Union and Delhi governments, with E. Sreedharan as its first managing director. Soft loans from Japan pay for most of the first phase.',
  src: [WS('Delhi Metro Rail Corporation'), WS('Delhi Metro')],
  fx: [{ metro: 'Red Line', where: ([lon, lat]) => lon > 77.2155 && lon < 77.291, c: 'red', label: 'The first line to be built: Shahdara–Tis Hazari' },
       { mark: [28.6734, 77.2899], label: 'Shahdara' }, { mark: [28.6672, 77.2166], label: 'Tis Hazari' }] },

{ date: '1996-05-21', t: 'Bomb in Lajpat Nagar market', k: 'disaster', war: 1, at: [28.5690, 77.2408], wiki: '1996 Lajpat Nagar blast', nophoto: 1, span: 5,
  d: 'At about 6.30 pm a bomb in a stolen car goes off in the crowded Central Market of Lajpat Nagar. Thirteen people are killed and 38 or 39 injured. Members of a Kashmiri militant group are convicted.',
  src: [WS('1996 Lajpat Nagar blast'), ['1996 Lajpat Nagar blasts: life sentence without remission — Deccan Herald', 'https://www.deccanherald.com/india/1996-lajpat-nagar-blasts-sc-awards-life-sentence-without-remission-to-4-accused-1234552.html']],
  fx: [{ zone: [28.5690, 77.2408, 0.3], c: 'red', label: 'Central Market, Lajpat Nagar' }] },

{ date: '1997-06-13', t: 'The Uphaar cinema fire', k: 'disaster', at: [28.5581, 77.2053], wiki: 'Uphaar Cinema fire', span: 5,
  d: 'During the afternoon show of the film Border, smoke from a burning electricity transformer on the ground floor fills the Uphaar cinema at Green Park. Fifty-nine people trapped inside die of asphyxiation and 103 are badly hurt.',
  src: [WS('Uphaar Cinema fire')],
  fx: [{ zone: [28.5581, 77.2053, 0.3], c: 'red', label: 'Uphaar cinema, Green Park' }, { mark: [28.5650, 77.2100], label: 'AIIMS' }] },

{ y: 1997.6, disp: '1997', t: 'Back offices at Gurgaon', k: 'industry', at: [28.4830, 77.1052], lm: 'DLF City', wiki: 'Genpact', span: 14,
  d: 'General Electric founds GE Capital International Services at Gurgaon to process paperwork for its American businesses. It becomes Genpact, and the office blocks of DLF City, which the developer had been assembling from farmland beyond Delhi’s limits, fill with outsourcing firms.',
  src: [WS('Genpact'), WS('Gurgaon'), WS('DLF (company)'), ['How GE laid the foundation for the Indian BPO sector — Business Today', 'https://businesstoday.in/story/ge-genpact-companies-that-changed-india/1/21013.html']],
  fx: [{ zone: [28.4830, 77.1052, 0.6], c: 'gold', label: 'DLF Corporate Park' }, { zone: [28.4944, 77.0906, 0.7], c: 'gold', label: 'DLF Cyber City (later)' }, { road: 'Mehrauli.Gurgaon Road', c: 'white', label: 'Mehrauli–Gurgaon Road' }] },

{ date: '1997-11-18', t: 'School bus in the Yamuna', k: 'disaster', at: [28.7124, 77.2332], wiki: 'Wazirabad barrage', span: 7,
  d: 'An overcrowded school bus, said by police to be carrying about 120 children, skids on the Wazirabad bridge and falls into the Yamuna. Twenty-eight children die (early reports say 26 or 27). The Supreme Court later lays down rules for school transport.',
  src: [['Children die as overcrowded bus plunges off bridge — The Irish Times', 'https://www.irishtimes.com/news/children-die-as-overcrowded-bus-plunges-off-bridge-1.128090'], ['Overspeeding, crowded vans under court scanner — The Hans India', 'https://www.thehansindia.com/news/national/overspeeding-crowded-vans-under-court-scanner-563455']],
  fx: [{ zone: [28.7124, 77.2332, 0.35], c: 'red', label: 'Wazirabad bridge' }, { road: 'Wazirabad Road', c: 'white', label: 'Wazirabad Road' }] },

{ date: '1998-04-05', t: 'ISKCON temple', k: 'temple', at: [28.5564, 77.2536], lm: 'ISKCON Temple', wiki: 'ISKCON Temple, Delhi', span: 5,
  d: 'Prime Minister Atal Bihari Vajpayee inaugurates the Radha Parthasarathi temple of the International Society for Krishna Consciousness on a hill at East of Kailash, a short walk from the Lotus Temple.',
  src: [WS('ISKCON Temple, Delhi')],
  fx: [{ mark: [28.5564, 77.2536], label: 'ISKCON Temple' }, { mark: [28.5533, 77.2586], label: 'Lotus Temple' }] },

{ date: '1998-07-28', t: 'The court orders CNG', k: 'civic', at: [28.6223, 77.2394], wiki: 'Air pollution in Delhi', whole: 1,
  d: 'In a pollution case brought by the lawyer M. C. Mehta, the Supreme Court directs that Delhi’s entire city bus fleet run on compressed natural gas by 31 March 2001. Only a fifth has converted by then; in 2002 the court penalises the Union government.',
  src: [['M. C. Mehta v. Union of India, order of 26 March 2001 — ELAW', 'https://elaw.org/?p=3069'], ['In Delhi, clean-air deadline clears streets — The Christian Science Monitor', 'https://csmonitor.com/2001/0404/p7s1.html'], ['The CNG sabotage — Down To Earth', 'https://www.downtoearth.org.in/environment/the-cng-sabotage-15884']],
  fx: [{ mark: [28.6223, 77.2394], label: 'Supreme Court' }, { road: '^Ring Road$|^Mahatma Gandhi (Marg|Road)$', c: 'green', label: 'Ring Road' }, { mark: [28.6686, 77.2295], label: 'Kashmere Gate bus terminus' }] },

{ date: '1998-10-01', t: 'Work starts on the metro', k: 'metro', major: 1, at: [28.6734, 77.2899], wiki: 'Delhi Metro', span: 12,
  d: 'Construction of the Delhi Metro begins. The first stretch, 8.35 km of elevated line with six stations from Shahdara across the Yamuna to Tis Hazari, opens on 25 December 2002, a day after Vajpayee inaugurates it.',
  src: [WS('Delhi Metro'), WS('Red Line (Delhi Metro)')],
  fx: [{ metro: 'Red Line', where: ([lon, lat]) => lon > 77.2155 && lon < 77.291, c: 'red', label: 'Shahdara–Tis Hazari, under construction' },
       { mark: [28.6734, 77.2899], label: 'Shahdara' }, { mark: [28.6674, 77.2282], label: 'Kashmere Gate' }, { mark: [28.6672, 77.2166], label: 'Tis Hazari' }] },

{ date: '1998-11-25', t: 'The onion election', k: 'crown', at: [28.6863, 77.2237], wiki: '1998 Delhi Legislative Assembly election', whole: 1,
  d: 'With onions at Rs 40 to 50 a kilo, the BJP, which had made Sushma Swaraj chief minister on 13 October, falls from 49 seats to 15. Congress wins 52 of 70 and Sheila Dikshit takes office on 3 December; she stays fifteen years.',
  src: [WS('1998 Delhi Legislative Assembly election'), WS('Sushma Swaraj'), WS('Sheila Dikshit'), ['Why no politician wants to mess with the onion — The Quint', 'https://www.thequint.com/news/india/history-shows-why-no-politician-wants-to-mess-with-the-onion'], ['Onions bring tears to Delhi poll hopefuls — Dawn', 'https://www.dawn.com/news/127078/onions-bring-tears-to-delhi-poll-hopefuls']],
  fx: [{ mark: [28.6863, 77.2237], label: 'Old Secretariat: the Assembly' }, { mark: [28.7219, 77.1649], label: 'Azadpur wholesale market' }] },

{ date: '1999-02-07', t: 'Kumble takes all ten', k: 'sport', at: [28.6378, 77.2431], wiki: 'Anil Kumble', span: 4,
  d: 'On the fourth day of the second Test against Pakistan at the Feroz Shah Kotla, Anil Kumble takes all ten wickets in an innings for 74 runs, the second bowler in Test history to do so. India win by 212 runs.',
  src: [WS('Anil Kumble'), ['Wisden’s Test spell of the 1990s: Anil Kumble, 10-74 — Wisden', 'https://www.wisden.com/cricket-news/wisdens-test-spell-of-the-1990s-no-1-anil-kumble-10-74']],
  fx: [{ mark: [28.6378, 77.2431], label: 'Feroz Shah Kotla ground' }] },
];
})();
