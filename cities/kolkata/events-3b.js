/* Kolkata junctions, 1947 – 1999. Coordinates are [lat, lon]. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_'));
const WS = t => [t + ' — Wikipedia', W(t)];
const SAHA_REB = ['Calcutta in the 1950s and 1970s — Sahapedia', 'https://www.sahapedia.org/calcutta-1950s-and-1970s-what-made-it-hotbed-rebellions'];
const SAHA_REF = ['The refugee colonies of Kolkata — Sahapedia', 'https://www.sahapedia.org/refugee-colonies-kolkata-history-politics-and-memory'];
const STRUCT = ['Vidyasagar Setu — Structurae', 'https://structurae.net/en/structures/vidyasagar-setu'];
const BLUE = 'North-South|Blue Line';
// Blue Line station latitudes, from OpenStreetMap: Tollygunge 22.494, Bhowanipore (Netaji Bhavan) 22.533,
// Esplanade 22.5637, Chandni Chowk 22.567, Central 22.5725, Girish Park 22.587, Shyambazar 22.6014,
// Belgachia 22.606, Dum Dum 22.6205.
const between = (a, b) => ([lon, lat]) => lat > a && lat < b;

window.EVENTS4 = [
/* ───────────── 1947 – 1949 ───────────── */
{ date: '1947-08-15', t: 'Independence, with Gandhi in Beliaghata', k: 'crown', major: 1, at: [22.5637, 88.3892], lm: 'Gandhi Bhawan', wiki: 'Partition of Bengal (1947)', span: 8,
  d: 'Bengal is divided and Calcutta becomes capital of West Bengal. Gandhi, who moved into Hyderi Manzil in riot-torn Beliaghata on 13 August, spends the day fasting and spinning. For a few weeks the city is calm.',
  src: [['Beliaghata, Kolkata — Gandhi Heritage Portal', 'https://gandhiheritageportal.org/gandhi_heritage_site/writeup/MjA='], ['Miracle of Calcutta — mkgandhi.org', 'https://www.mkgandhi.org/articles/miracle-of-calcutta.php']],
  fx: [{ mark: [22.5637, 88.3892], label: 'Hyderi Manzil (now Gandhi Bhawan)' }, { zone: [22.5650, 88.3890, 1.2], c: 'orange', label: 'Beliaghata' }, { mark: [22.5673, 88.3474], label: 'Government House (Raj Bhavan)' }] },

{ date: '1947-09-01', t: 'Gandhi fasts for the city', k: 'people', at: [22.5637, 88.3892], wiki: 'Mahatma Gandhi', span: 8,
  d: 'Rioting returns on 31 August. Gandhi begins a fast at Hyderi Manzil on 1 September and ends it after 73 hours, on 4 September, when Hindu and Muslim leaders pledge to keep the peace.',
  src: [['Miracle of Calcutta — mkgandhi.org', 'https://www.mkgandhi.org/articles/miracle-of-calcutta.php'], WS('List of fasts undertaken by Mahatma Gandhi')],
  fx: [{ mark: [22.5637, 88.3892], label: 'Hyderi Manzil' }, { zone: [22.5720, 88.3700, 2.2], c: 'red', label: 'Riot-hit north and east Calcutta (approximate)' }] },

{ y: 1948.3, disp: '1948', t: 'Refugees found Bijoygarh', k: 'people', at: [22.4928, 88.3614], lm: 'Bijoygarh', wiki: 'Jadavpur', span: 9,
  d: 'Refugees from East Bengal occupy empty wartime barracks at Jadavpur and name the place Bijoygarh, “fort of victory”. It is generally counted the first squatter colony; by 1950 about 150 ring the city.',
  src: [SAHA_REF, WS('Bijoygarh'), WS('Jadavpur')],
  fx: [{ zone: [22.4928, 88.3614, 0.8], c: 'orange', label: 'Bijoygarh, 1948' }, { zone: [22.4867, 88.3556, 0.6], c: 'orange', label: 'Azadgarh' }, { arrow: [[22.62, 88.56], [22.5680, 88.3711], [22.4960, 88.3640]], c: 'orange', label: 'From East Bengal by rail to Sealdah, then south' }] },

{ y: 1948.5, disp: '1948', t: 'Hindustan Motors comes to Uttarpara', k: 'industry', at: [22.6896, 88.3365], lm: 'Hindustan Motors', wiki: 'Hindustan Motors', span: 14,
  d: 'The Birla car company, founded at Port Okha in Gujarat in 1942, moves production to a new plant at Uttarpara on the west bank. The Ambassador is built here from 1957 until the works shut on 24 May 2014.',
  src: [WS('Hindustan Motors factory, Uttarpara'), WS('Hindmotor')],
  fx: [{ zone: [22.6896, 88.3365, 1.0], c: 'purple', label: 'Hindustan Motors works' }, { mark: [22.6837, 88.3418], label: 'Hind Motor station' }] },

{ date: '1948-07-31', t: 'State buses take the road', k: 'road', at: [22.5633, 88.3504], wiki: 'Calcutta State Transport Corporation', span: 7,
  d: 'The West Bengal government starts its own bus service, State Transport Services, alongside the British-owned trams and private buses. It is renamed the Calcutta State Transport Corporation on 15 June 1960.',
  src: [WS('Calcutta State Transport Corporation')],
  fx: [{ zone: [22.5633, 88.3504, 0.5], c: 'gold', label: 'Esplanade, the bus and tram hub' }, { road: 'Chittaranjan Avenue|Jawaharlal Nehru Road|Chowringhee Road', c: 'gold', label: 'Central trunk road' }] },

/* ───────────── 1950s ───────────── */
{ date: '1950-02-08', t: 'Riots in Calcutta and Howrah', k: 'disaster', war: 1, at: [22.5750, 88.3640], wiki: '1950 East Pakistan riots', span: 9,
  d: 'Anti-Muslim rioting breaks out in north and central Calcutta on 8 February and spreads to the mill districts of Howrah. Anti-Hindu riots follow in Dacca and Barisal. People flee across the new border in both directions.',
  src: [['Emotions in West Bengal boiled over in 1950 (book excerpt) — ThePrint', 'https://theprint.in/pageturner/excerpt/emotions-in-west-bengal-boiled-over-in-1950-media-was-inciting-so-was-hindu-mahasabha/1060286'], WS('1950 East Pakistan riots')],
  fx: [{ zone: [22.5780, 88.3650, 1.6], c: 'red', label: 'North and central Calcutta' }, { zone: [22.5900, 88.3300, 1.5], c: 'red', label: 'Howrah mill districts' }] },

{ date: '1950-04-08', t: 'A pact, and Sealdah overflows', k: 'people', major: 1, at: [22.5680, 88.3711], wiki: 'Sealdah railway station', span: 9,
  d: 'Nehru and Liaquat Ali Khan sign a pact in Delhi to protect minorities, and the rioting stops. The refugee trains do not: families from East Bengal live for months on the platforms of Sealdah station.',
  src: [['The Nehru–Liaquat pact and the refugees — Scroll.in', 'https://scroll.in/article/946454/the-nehru-liaquat-pact-failed-refugees-from-bangladesh-but-so-would-the-citizenship-bill'], WS('Liaquat–Nehru Pact'), SAHA_REF],
  fx: [{ arrow: [[22.70, 88.56], [22.63, 88.44], [22.5680, 88.3711]], c: 'orange', label: 'Refugee trains from East Bengal' }, { zone: [22.5680, 88.3711, 0.5], c: 'orange', label: 'Sealdah station' }] },

{ date: '1950-10-07', t: 'The Missionaries of Charity', k: 'temple', at: [22.5531, 88.3637], lm: 'Mother House', wiki: 'Missionaries of Charity', span: 6,
  d: 'The Vatican approves a new congregation in the archdiocese of Calcutta, led by Mother Teresa, who left the Loreto convent in 1948 to work in the slums. In 1953 it moves to the Mother House on Lower Circular Road.',
  src: [['Mother Teresa of Calcutta, biography — Vatican', 'https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20031019_madre-teresa_en.html'], WS('Missionaries of Charity')],
  fx: [{ mark: [22.5531, 88.3637], label: 'Mother House, 54A A.J.C. Bose Road' }] },

{ date: '1952-08-22', t: 'Nirmal Hriday opens at Kalighat', k: 'temple', at: [22.5203, 88.3415], lm: 'Nirmal Hriday', wiki: 'Kalighat Home for the Dying', span: 6,
  d: 'Mother Teresa opens a free home for the dying in a pilgrims’ rest house beside the Kali temple, lent by the Corporation. Most accounts date it 22 August 1952; Wikipedia says her birthday, 26 August.',
  src: [['Homes for the abandoned — Missionaries of Charity', 'https://missionariesofcharity.org/what-we-do/homes-for-the-abandoned/'], WS('Kalighat Home for the Dying')],
  fx: [{ mark: [22.5203, 88.3415], label: 'Nirmal Hriday' }, { mark: [22.5202, 88.3421], label: 'Kalighat Kali temple' }] },

{ date: '1953-07-01', t: 'The one-pice tram fare fight', k: 'people', at: [22.5630, 88.3500], wiki: 'Trams in Kolkata', span: 8,
  d: 'The British-owned Calcutta Tramways Company raises second-class fares by one pice. A month of boycott, strikes and street fighting led by the Left parties follows; trams are stoned and burnt, and the old fare is restored.',
  src: [SAHA_REB, ['Tram workers strike, Calcutta — The Press (NZ), 20 July 1953', 'https://paperspast.natlib.govt.nz/newspapers/CHP19530720.2.83']],
  fx: [{ zone: [22.5630, 88.3500, 0.5], c: 'red', label: 'Esplanade tram terminus' }, { road: 'Bidhan Sarani|Mahatma Gandhi Road|Rash Behari Avenue', c: 'gold', label: 'Tram streets' }] },

{ date: '1955-08-26', t: 'Pather Panchali opens', k: 'civic', at: [22.5226, 88.3463], lm: 'Basusree cinema', wiki: 'Pather Panchali', span: 6,
  d: 'Satyajit Ray’s first film, partly paid for by the West Bengal government, opens at the Basusree cinema in Bhowanipore. Houses are thin at first, then full within a fortnight. Calcutta becomes a name in world cinema.',
  src: [WS('Pather Panchali')],
  fx: [{ mark: [22.5226, 88.3463], label: 'Basusree cinema' }] },

{ date: '1955-12-24', t: 'Jadavpur becomes a university', k: 'edu', at: [22.4995, 88.3716], lm: 'Jadavpur University', wiki: 'Jadavpur University', span: 8,
  d: 'The college of the National Council of Education, founded in the Swadeshi movement of 1906, is made a state university. Its campus stands among the new refugee colonies of the southern suburbs.',
  src: [WS('Jadavpur University')],
  fx: [{ zone: [22.4995, 88.3716, 0.5], c: 'blue', label: 'Jadavpur University' }, { zone: [22.4928, 88.3614, 0.8], c: 'orange', label: 'Bijoygarh colony' }] },

{ date: '1957-12-12', t: 'Electric trains from Howrah', k: 'rail', at: [22.5829, 88.3428], wiki: 'Howrah railway station', span: 22,
  d: 'Nehru flags off the Eastern Railway’s first electric suburban train, from Howrah to Sheoraphuli. Eastern Railway dates it 12 December 1957; The Statesman gives 14 November. The main line to Burdwan follows in 1958.',
  src: [['ER recreates first journey of electric train — PTI / Business Standard', 'https://www.business-standard.com/article/pti-stories/er-recreates-first-journey-of-electric-train-117121201002_1.html'], WS('Seoraphuli Junction railway station')],
  fx: [{ path: [[22.5829, 88.3428], [22.6210, 88.3400], [22.6520, 88.3410], [22.6837, 88.3418], [22.7252, 88.3434], [22.7530, 88.3390], [22.7760, 88.3290]], c: 'gold', dash: 1, label: 'Howrah–Sheoraphuli (line drawn approximately)' }] },

{ date: '1959-08-31', t: 'The food movement is fired on', k: 'disaster', major: 1, war: 1, at: [22.5629, 88.3492], wiki: 'Shaheed Minar, Kolkata', span: 6,
  d: 'A huge rally against rice prices gathers at the Ochterlony Monument and marches on Writers’ Building. Police charge and later fire. Wikipedia counts 39 dead in the agitation; the Left has always said 80. 31 August is still Martyrs’ Day.',
  src: [SAHA_REB, WS('Price Increase and Famine Resistance Committee')],
  fx: [{ mark: [22.5629, 88.3492], label: 'Ochterlony Monument (Shahid Minar)' }, { arrow: [[22.5629, 88.3492], [22.5690, 88.3500], [22.5737, 88.3496]], c: 'red', label: 'March towards Writers’ Building' }] },

/* ───────────── 1960s ───────────── */
{ date: '1961-08-05', t: 'Foundation of Rabindra Sadan', k: 'civic', at: [22.5418, 88.3447], lm: 'Rabindra Sadan', wiki: 'Rabindra Sadan', span: 5,
  d: 'In Tagore’s centenary year Nehru lays the stone for a state theatre on Cathedral Road. Most sources give 5 August 1961, one gives 8 May. It opens in October 1967 and anchors the city’s arts quarter.',
  src: [WS('Rabindra Sadan')],
  fx: [{ mark: [22.5418, 88.3447], label: 'Rabindra Sadan' }, { mark: [22.5430, 88.3454], label: 'Academy of Fine Arts' }] },

{ date: '1962-04-16', t: 'Filling the Salt Lakes', k: 'water', major: 1, at: [22.5840, 88.4154], wiki: 'Bidhannagar', span: 11,
  d: 'Chief Minister B.C. Roy switches on a pipeline that pumps silt dredged from the Hooghly into the salt marshes east of the city, to make land for a new town. He dies on 1 July. Sector I is filled by 1965.',
  src: [['History and chronology — East Kolkata Wetlands Management Authority', 'https://ekwma.wb.gov.in/history_chronology'], WS('Bidhannagar')],
  fx: [{ arrow: [[22.6000, 88.3620], [22.5960, 88.3900], [22.5860, 88.4120]], c: 'blue', label: 'Hooghly silt piped east (route approximate)' }, { zone: [22.5840, 88.4154, 2.2], c: 'gold', label: 'Salt Lake reclamation' }] },

{ y: 1962.6, disp: '1962', t: 'Broad gauge to Hasnabad', k: 'rail', at: [22.7225, 88.4825], wiki: 'Sealdah–Bangaon line', span: 16,
  d: 'The narrow-gauge Barasat–Basirhat Light Railway of 1905 is replaced by a broad-gauge branch on a new alignment, built between 1957 and 1962. Its old Shyambazar branch is abandoned.',
  src: [WS('Sealdah–Bangaon line')],
  fx: [{ rail: 1962, c: 'gold', label: 'Barasat–Hasnabad branch' }, { mark: [22.7225, 88.4825], label: 'Barasat Junction' }] },

{ date: '1963-07-02', t: 'Birla Planetarium opens', k: 'edu', at: [22.5455, 88.3473], lm: 'Birla Planetarium', wiki: 'M.P. Birla Planetarium, Kolkata', span: 5,
  d: 'Nehru opens a planetarium on Chowringhee, a round hall loosely modelled on the Sanchi stupa. It had been giving shows since September 1962 and is one of the largest in Asia.',
  src: [WS('M.P. Birla Planetarium, Kolkata')],
  fx: [{ mark: [22.5455, 88.3473], label: 'Birla Planetarium' }] },

{ date: '1964-01-10', t: 'The 1964 riots', k: 'disaster', war: 1, at: [22.5600, 88.3850], wiki: '1964 Calcutta riots', span: 9,
  d: 'After attacks on Hindus in Khulna and Jessore, rioting against Muslims begins in the eastern slums on the night of 9 January and spreads. The army is called in on 11 January. Official figures count 264 dead; other estimates run from 100 to 500.',
  src: [['1964: Riots in Calcutta leave more than 100 dead — BBC On This Day', 'https://news.bbc.co.uk/onthisday/hi/dates/stories/january/13/newsid_4098000/4098363.stm'], WS('1964 Calcutta riots')],
  fx: [{ zone: [22.5600, 88.3850, 2.0], c: 'red', label: 'Eastern districts where it began (approximate)' }] },

{ date: '1965-06-14', t: 'Howrah Bridge becomes Rabindra Setu', k: 'road', at: [22.5851, 88.3469], wiki: 'Howrah Bridge', span: 5,
  d: 'The cantilever bridge of 1943 is renamed for Rabindranath Tagore. The city goes on calling it Howrah Bridge.',
  src: [WS('Howrah Bridge')],
  fx: [{ road: 'Howrah Bridge|Rabindra Setu', c: 'gold', label: 'Rabindra Setu' }] },

{ date: '1967-03-01', t: 'The United Front takes Writers’', k: 'crown', major: 1, at: [22.5737, 88.3496], wiki: 'Ajoy Mukherjee', span: 6,
  d: 'Congress loses West Bengal for the first time. Ajoy Mukherjee heads a United Front of Left and centre parties with Jyoti Basu as deputy; sources give 1 or 2 March for the oath. It is dismissed on 21 November and returns in February 1969.',
  src: [WS('United Front (West Bengal)'), WS('Ajoy Mukherjee')],
  fx: [{ mark: [22.5737, 88.3496], label: 'Writers’ Building' }, { mark: [22.5673, 88.3474], label: 'Raj Bhavan' }] },

{ date: '1967-07-19', t: 'Gheraos, and the trams taken over', k: 'industry', at: [22.5700, 88.3490], wiki: 'Calcutta Tramways Company', span: 7,
  d: 'With police told to stay out of labour disputes, workers besiege managers in their offices: 151 gheraos in May 1967 against 32 in March. On 19 July the state takes over management of the Calcutta Tramways Company.',
  src: [WS('United Front (West Bengal)'), WS('Trams in Kolkata')],
  fx: [{ zone: [22.5700, 88.3490, 0.8], c: 'red', label: 'Office district, Dalhousie Square' }] },

{ date: '1969-05-01', t: 'CPI(ML) declared at the Maidan', k: 'people', at: [22.5629, 88.3492], wiki: 'Communist Party of India (Marxist–Leninist)', span: 6,
  d: 'At a May Day rally below the Shahid Minar, Kanu Sanyal announces a new party of the Naxalbari rebels (formed, by its own account, on 22 April). For three years its young cadres and the police fight in the city’s lanes.',
  src: [['The Naxalites — New Left Review', 'https://newleftreview.org/issues/i61/articles/gautan-appa-the-naxalites'], WS('Communist Party of India (Marxist–Leninist)')],
  fx: [{ mark: [22.5629, 88.3492], label: 'Shahid Minar' }, { mark: [22.5765, 88.3635], label: 'Presidency College, College Street' }] },

/* ───────────── 1970s ───────────── */
{ date: '1970-03-09', t: 'First residents of Salt Lake', k: 'civic', at: [22.5900, 88.4050], lm: 'Salt Lake', wiki: 'Bidhannagar', span: 9,
  d: 'The first family moves into a house in block AB of Sector I, eight years after the filling began. Sectors II and III were reclaimed by 1969. The town is renamed Bidhannagar, after B.C. Roy, on 5 April 1973.',
  src: [WS('Bidhannagar')],
  fx: [{ zone: [22.5930, 88.4050, 1.0], c: 'gold', label: 'Sector I' }, { zone: [22.5800, 88.4180, 1.6], c: 'white', label: 'Sectors II and III, reclaimed by 1969' }] },

{ date: '1970-07-16', t: 'A development authority for Calcutta', k: 'civic', at: [22.5726, 88.3476], whole: 1, wiki: 'Kolkata Metropolitan Development Authority',
  d: 'Under President’s rule an Act creates the Calcutta Metropolitan Development Authority to plan and build across the whole conurbation on both banks. With World Bank loans it improves bustees, water and sewers and later builds the Bypass.',
  src: [['Calcutta Metropolitan Development Authority Act, 1970 — India Code', 'https://www.indiacode.nic.in/bitstream/123456789/14201/1/1970-17.pdf'], WS('Kolkata Metropolitan Development Authority')],
  fx: [{ zone: [22.5900, 88.3600, 18], c: 'white', label: 'Calcutta Metropolitan District (schematic)' }] },

{ y: 1971.5, disp: '1971', t: 'Bangladesh refugees at Salt Lake', k: 'people', major: 1, at: [22.5800, 88.4180], wiki: 'Bangladesh Liberation War', span: 14,
  d: 'Millions flee the Pakistan army’s crackdown in East Bengal. The largest camp near Calcutta stands on the empty sand of Salt Lake: about 250,000 people by an October news report, 350,000 by a press report of December.',
  src: [['Refugees may want to stay — The Press (NZ), 31 December 1971', 'https://paperspast.natlib.govt.nz/newspapers/CHP19711231.2.123'], ['Remembering Edward Kennedy’s 1971 visit — bdnews24', 'https://bdnews24.com/opinion/remembering-edward-kennedy']],
  fx: [{ arrow: [[22.76, 88.56], [22.66, 88.45], [22.5850, 88.4200]], c: 'orange', label: 'Refugees from East Pakistan' }, { road: 'Jessore Road|Jessor road', c: 'orange', label: 'Jessore Road' }, { zone: [22.5800, 88.4180, 1.5], c: 'orange', label: 'Salt Lake camp' }] },

{ date: '1971-08-12', t: 'Cossipore–Baranagar killings', k: 'disaster', war: 1, at: [22.6260, 88.3725], wiki: 'Naxalite–Maoist insurgency', span: 8,
  d: 'Over 12–14 August armed gangs hunt suspected Naxalites through two northern suburbs. No official toll was published; later accounts say 100 to 150 or more died. A judicial inquiry’s report has not been published.',
  src: [['Cossipore–Baranagar massacre — The Wire', 'https://thewire.in/politics/mamata-banerjee-tmc-cossipore-baranagar-massacre-cpim-congress-bjp'], ['Calcutta, 1971 — The Wire', 'https://thewire.in/politics/calcutta-naxal-violence-police-brutality-1971']],
  fx: [{ zone: [22.6173, 88.3737, 0.9], c: 'red', label: 'Cossipore' }, { zone: [22.6342, 88.3711, 0.9], c: 'red', label: 'Baranagar' }] },

{ date: '1972-02-06', t: 'Mujib and Indira at the Brigade', k: 'people', at: [22.5515, 88.3440], wiki: 'Maidan (Kolkata)', span: 6,
  d: 'Seven weeks after the war, Sheikh Mujibur Rahman comes to Calcutta as leader of Bangladesh and addresses a rally with Indira Gandhi on the Brigade Parade Ground. The press put the crowd at a million.',
  src: [['Brigade Parade Ground: a tale of mammoth rallies — IANS / The Quint', 'https://www.thequint.com/news/hot-news/brigade-parade-ground-a-tale-of-mammoth-rallies-emotion-political-statements'], ['First year of Bangladesh — The Daily Star', 'https://www.thedailystar.net/node/1863994']],
  fx: [{ zone: [22.5515, 88.3440, 0.6], c: 'green', label: 'Brigade Parade Ground' }] },

{ date: '1972-05-20', t: 'A second Hooghly bridge is begun', k: 'road', at: [22.5571, 88.3278], wiki: 'Vidyasagar Setu', span: 8,
  d: 'Indira Gandhi lays the foundation stone of a second road bridge, about three kilometres below the first. Construction starts only on 3 July 1979, and the bridge takes twenty years in all.',
  src: [STRUCT, WS('Vidyasagar Setu')],
  fx: [{ road: 'Vidyasagar Flyover', c: 'gold', label: 'Line of the future bridge and approaches' }, { road: 'Howrah Bridge|Rabindra Setu', c: 'white', label: 'Howrah Bridge, the only city crossing' }] },

{ date: '1972-12-29', t: 'Foundation of the Metro', k: 'metro', at: [22.5637, 88.3511], wiki: 'Kolkata Metro', span: 16,
  d: 'Indira Gandhi lays the foundation stone of India’s first underground railway, 16.45 km from Dum Dum to Tollygunge. Digging by cut-and-cover begins in 1973–74 and tears up the city’s main north–south road for over a decade.',
  src: [WS('Kolkata Metro'), WS('Blue Line (Kolkata Metro)')],
  fx: [{ metro: BLUE, where: between(22.494, 22.6205), c: 'white', label: 'Planned line, Dum Dum–Tollygunge' }] },

{ date: '1975-04-21', t: 'Farakka sends water down', k: 'water', at: [22.5397, 88.3156], wiki: 'Farakka Barrage', span: 16,
  d: 'The Farakka Barrage, far upstream in Murshidabad, starts diverting Ganga water into the Hooghly to flush the silt that is choking Calcutta port. The silt keeps coming, and big ships increasingly use Haldia, opened downstream in 1977.',
  src: [['Farakka Barrage — Banglapedia', 'https://en.banglapedia.org/index.php/Farakka_Barrage'], WS('Farakka Barrage')],
  fx: [{ arrow: [[22.79, 88.3350], [22.70, 88.3520], [22.63, 88.3600], [22.5870, 88.3450]], c: 'blue', label: 'Diverted Ganga water' }, { zone: [22.5400, 88.3100, 1.4], c: 'blue', label: 'Kidderpore and Netaji Subhas docks' }] },

{ date: '1975-08-09', t: 'Television comes to Calcutta', k: 'tech', at: [22.4949, 88.3597], lm: 'Doordarshan Kendra', wiki: 'DD Bangla', span: 8,
  d: 'Doordarshan’s first station in eastern India begins broadcasting on 9 August 1975 (one source says 8 August). Its permanent centre is later built at Golf Green in the south.',
  src: [['DD Bangla — Prasar Bharati', 'https://prasarbharati.gov.in/dd-bangla/'], WS('DD Bangla')],
  fx: [{ mark: [22.4949, 88.3597], label: 'Doordarshan Kendra, Golf Green' }] },

{ date: '1976-03-05', t: 'The first Calcutta Book Fair', k: 'civic', at: [22.5438, 88.3449], wiki: 'Kolkata Book Fair', span: 5,
  d: 'The Publishers and Booksellers Guild holds a fair of 56 stalls on the ground opposite the Academy of Fine Arts. It moves to the Maidan and grows into one of the best-attended book fairs in the world.',
  src: [['Kolkata Book Fair: a look at its history — The Statesman', 'https://www.thestatesman.com/cities/kolkata/kolkata-book-fair-boi-mela-history-1502728281.html'], WS('Kolkata Book Fair')],
  fx: [{ zone: [22.5438, 88.3449, 0.25], c: 'gold', label: 'First fair ground (approximate)' }] },

{ date: '1977-06-21', t: 'The Left Front takes office', k: 'crown', major: 1, at: [22.5737, 88.3496], wiki: 'Jyoti Basu', span: 6,
  d: 'After the Emergency the CPI(M)-led Left Front wins the state election and Jyoti Basu is sworn in as Chief Minister. He holds the post until 2000, and the Front governs from Writers’ Building for 34 years.',
  src: [WS('Left Front (West Bengal)'), WS('Jyoti Basu')],
  fx: [{ mark: [22.5737, 88.3496], label: 'Writers’ Building' }] },

{ date: '1977-09-24', t: 'Pelé plays at Eden Gardens', k: 'sport', at: [22.5646, 88.3433], wiki: 'Eden Gardens', span: 5,
  d: 'The New York Cosmos, with Pelé, draw 2–2 with Mohun Bagan on a rain-soaked Eden Gardens before some 80,000 people. Most reports give 24 September; one gives the 25th.',
  src: [['When Calcutta had the privilege of hosting Pelé — AIFF', 'https://www.the-aiff.com/article/when-calcutta-had-the-privilege-of-hosting-pele'], ['When Pelé visited Kolkata — Outlook', 'https://www.outlookindia.com/sports/when-pele-visited-kolkata-with-cosmos--news-249335']],
  fx: [{ mark: [22.5646, 88.3433], label: 'Eden Gardens' }] },

{ date: '1978-09-27', t: 'The great flood of 1978', k: 'disaster', at: [22.5726, 88.3476], whole: 1, wiki: 'Kolkata',
  d: 'A depression stalls over south Bengal. Alipore records 369.6 mm of rain in 24 hours, still the city’s record, on 27 or 28 September by different sources. Calcutta is under water for days and the districts around it are devastated.',
  src: [['A study of the unprecedented flood in West Bengal, September 1978 — Mausam (IMD)', 'https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/view/2351'], ['Record September rainfall paralyses Kolkata — Outlook', 'https://www.outlookindia.com/national/record-september-rainfall-paralyses-kolkata-seven-dead-in-electrocutions']],
  fx: [{ zone: [22.5500, 88.3700, 9], c: 'blue', label: 'City under water (schematic)' }] },

{ date: '1979-12-10', t: 'Nobel Peace Prize for Mother Teresa', k: 'temple', at: [22.5531, 88.3637], wiki: 'Mother Teresa', span: 6,
  d: 'Mother Teresa receives the Nobel Peace Prize in Oslo for her work among the poor of Calcutta and asks that the banquet money be given to them. The Mother House becomes a place of pilgrimage.',
  src: [['The Nobel Peace Prize 1979 — NobelPrize.org', 'https://www.nobelprize.org/prizes/peace/1979/teresa/facts/']],
  fx: [{ mark: [22.5531, 88.3637], label: 'Mother House' }, { mark: [22.5203, 88.3415], label: 'Nirmal Hriday' }] },

/* ───────────── 1980s ───────────── */
{ date: '1980-08-16', t: 'Sixteen die at the derby', k: 'disaster', at: [22.5646, 88.3433], wiki: 'Kolkata Derby', span: 5,
  d: 'Fighting and a stampede in the stands at a Mohun Bagan–East Bengal league match at Eden Gardens kill 16 spectators. The Indian Football Association has marked 16 August as Football Lovers’ Day ever since.',
  src: [['Crowd mayhem led to 16 deaths at a Kolkata football match in 1980 — The Tribune', 'https://www.tribuneindia.com/news/india/bengaluru-stampede-crowd-mayhem-had-led-to-16-deaths-during-kolkata-football-match-in-1980'], WS("Football Lovers' Day")],
  fx: [{ mark: [22.5646, 88.3433], label: 'Eden Gardens' }] },

{ date: '1982-04-30', t: 'Killings at Bijon Setu', k: 'disaster', war: 1, at: [22.5205, 88.3725], wiki: 'Bijon Setu massacre', span: 6,
  d: 'In daylight, mobs drag members of the Ananda Marga order from taxis at three places around the Ballygunge bridge and kill seventeen, amid rumours of child-lifting. No one has been convicted.',
  src: [WS('Bijon Setu massacre')],
  fx: [{ zone: [22.5205, 88.3725, 0.5], c: 'red', label: 'Bijon Setu, Ballygunge' }] },

{ y: 1982.6, disp: '1982', t: 'The Eastern Metropolitan Bypass', k: 'road', at: [22.5400, 88.3990], wiki: 'Eastern Metropolitan Bypass', span: 16,
  d: 'A highway along the city’s eastern edge, through fishponds and marsh, comes into use in 1982 and is extended through the decade. It opens the wetlands to building, and the city’s growth turns east.',
  src: [WS('Eastern Metropolitan Bypass')],
  fx: [{ road: 'Eastern Metropolitan Bypass|EM Bypass', c: 'gold', label: 'E.M. Bypass' }] },

{ date: '1984-01', t: 'Salt Lake Stadium opens', k: 'sport', at: [22.5690, 88.4091], lm: 'Salt Lake Stadium', wiki: 'Salt Lake Stadium', span: 8,
  d: 'The Yuva Bharati Krirangan, a football ground built for about 120,000 spectators, opens with the Nehru Cup. Big matches move here from the Maidan; a derby in 1997 draws 131,781.',
  src: [WS('Salt Lake Stadium'), WS('Kolkata Derby')],
  fx: [{ zone: [22.5690, 88.4091, 0.45], c: 'green', label: 'Salt Lake Stadium' }] },

{ date: '1984-08-15', t: 'The Circular Railway', k: 'rail', at: [22.5820, 88.3497], wiki: 'Kolkata Circular Railway', span: 10,
  d: 'The Port Commissioners’ goods line along the Hooghly bank, begun in 1875, is rebuilt for passengers and opens between Bagbazar and Prinsep Ghat. It reaches Dum Dum by 17 June 1990 and is later extended to Majerhat.',
  src: [WS('Kolkata Circular Railway')],
  fx: [{ rail: 1984, c: 'gold', label: 'Circular Railway' }, { mark: [22.6055, 88.3656], label: 'Bagbazar' }, { mark: [22.5566, 88.3314], label: 'Prinsep Ghat' }] },

{ date: '1984-10-24', t: 'India’s first Metro runs', k: 'metro', major: 1, at: [22.5637, 88.3511], lm: 'Esplanade Metro', wiki: 'Blue Line (Kolkata Metro)', span: 12,
  d: 'Trains carry passengers under Chowringhee for 3.4 km between Esplanade and Bhowanipore, twelve years after the foundation stone. On 12 November a separate 2.15 km stretch opens in the north, from Dum Dum to Belgachia.',
  src: [WS('Kolkata Metro'), WS('Blue Line (Kolkata Metro)')],
  fx: [{ metro: BLUE, where: between(22.533, 22.5637), c: 'blue', label: 'Esplanade–Bhowanipore, 24 October 1984' }, { metro: BLUE, where: between(22.606, 22.6205), c: 'gold', label: 'Dum Dum–Belgachia, 12 November 1984' }] },

{ date: '1985-09-02', t: 'Nandan opens', k: 'civic', at: [22.5423, 88.3456], lm: 'Nandan', wiki: 'Nandan (Kolkata)', span: 5,
  d: 'Satyajit Ray, who drew its logo, opens the state’s film centre beside Rabindra Sadan; Jyoti Basu laid its stone in 1980. From 1995 it is the home of the Kolkata International Film Festival.',
  src: [WS('Nandan (Kolkata)'), WS('Kolkata International Film Festival')],
  fx: [{ mark: [22.5423, 88.3456], label: 'Nandan' }, { mark: [22.5418, 88.3447], label: 'Rabindra Sadan' }] },

{ date: '1986-04-29', t: 'The Metro reaches Tollygunge', k: 'metro', at: [22.4944, 88.3452], wiki: 'Mahanayak Uttam Kumar metro station', span: 11,
  d: 'The southern section is extended 4.24 km from Bhowanipore to Tollygunge; with the short northern section the Metro now has 9.79 km and eleven stations. That northern section stays cut off, and is shut for want of passengers in October 1992.',
  src: [WS('Kolkata Metro')],
  fx: [{ metro: BLUE, where: between(22.494, 22.533), c: 'blue', label: 'Bhowanipore–Tollygunge, 1986' }, { metro: BLUE, where: between(22.533, 22.5637), c: 'white', label: 'Open since 1984' }] },

{ date: '1987-11-08', t: 'World Cup final at Eden Gardens', k: 'sport', at: [22.5646, 88.3433], lm: 'Eden Gardens', wiki: 'Eden Gardens', span: 5,
  d: 'Australia beat England by seven runs in the first World Cup final played outside England. Eden Gardens was enlarged for it from about 40,000 to nearly 100,000 seats.',
  src: [WS('1987 Cricket World Cup final'), WS('Eden Gardens')],
  fx: [{ mark: [22.5646, 88.3433], label: 'Eden Gardens' }] },

{ y: 1989.5, disp: '1989', t: 'An electronics estate in Sector V', k: 'tech', at: [22.5755, 88.4323], lm: 'Sector V', wiki: 'Salt Lake Electronics Complex', span: 9,
  d: 'The state electronics corporation, Webel, sets aside 87.55 acres at the eastern end of Salt Lake for electronics factories. By 1999 about 160 firms are there, and it becomes the city’s software district.',
  src: [WS('Salt Lake Electronics Complex')],
  fx: [{ zone: [22.5755, 88.4323, 0.8], c: 'purple', label: 'Salt Lake Electronics Complex' }] },

/* ───────────── 1990s ───────────── */
{ date: '1990-05-30', t: 'The Bantala attack', k: 'disaster', at: [22.5254, 88.4412], wiki: '1990 Bantala rape case', span: 12,
  d: 'A mob stops a car carrying three women health officers at Bantala, on the road in from the Sundarbans, and assaults them; one officer and the driver die. Most sources give 30 May; Wikipedia says 3 June.',
  src: [['Bantala, 1990 — Mainstream Weekly', 'https://www.mainstreamweekly.net/article10675.html'], WS('1990 Bantala rape case')],
  fx: [{ zone: [22.5254, 88.4412, 0.6], c: 'red', label: 'Bantala' }, { road: 'Basanti Highway|bantala road', c: 'white', label: 'Basanti Highway' }] },

{ date: '1990-08-24', t: 'Calcutta marks 300 years', k: 'civic', at: [22.5726, 88.3476], wiki: 'Job Charnock', span: 7,
  d: 'The city celebrates its tercentenary, counted from Job Charnock’s landing at Sutanuti on 24 August 1690, with processions, exhibitions and books. In 2003 the High Court rules that Calcutta has no founder and no birthday.',
  src: [['An accidental city — Deccan Herald', 'https://www.deccanherald.com/features/an-accidental-city-2082902'], WS('Job Charnock')],
  fx: [{ zone: [22.5726, 88.3476, 0.7], c: 'gold', label: 'The old English settlement' }, { mark: [22.5936, 88.3517], label: 'Nimtala Ghat, Sutanuti' }] },

{ date: '1992-04-23', t: 'Satyajit Ray dies', k: 'people', at: [22.5425, 88.3551], wiki: 'Satyajit Ray', span: 5,
  d: 'Ray dies at the Belle Vue Clinic, weeks after accepting an honorary Oscar from his bed there; the award was presented in Hollywood on 30 March. Hundreds of thousands file past his body.',
  src: [['When Ray accepted his Oscar from a hospital bed — The Statesman', 'https://www.thestatesman.com/entertainment/when-satyajit-ray-accepted-his-historic-honorary-oscar-from-a-hospital-bed-in-calcutta-in-1992-1503545074.html'], WS('Satyajit Ray')],
  fx: [{ mark: [22.5425, 88.3551], label: 'Belle Vue Clinic' }, { mark: [22.5400, 88.3483], label: 'Bishop Lefroy Road, Ray’s home' }, { mark: [22.5423, 88.3456], label: 'Nandan' }] },

{ date: '1992-10-10', t: 'Vidyasagar Setu opens', k: 'road', major: 1, at: [22.5571, 88.3278], lm: 'Vidyasagar Setu', wiki: 'Vidyasagar Setu', span: 10,
  d: 'The second Hooghly bridge, cable-stayed with a 457-metre main span, opens twenty years after its foundation stone. It takes through traffic off Howrah Bridge and leads west to the Kona Expressway.',
  src: [STRUCT, WS('Vidyasagar Setu')],
  fx: [{ road: 'Vidyasagar Flyover', c: 'gold', label: 'Vidyasagar Setu and approaches' }, { road: 'Kona Expressway', c: 'white', label: 'Kona Expressway (completed later)' }] },

{ date: '1992-12-07', t: 'Curfew after Ayodhya', k: 'disaster', war: 1, at: [22.5565, 88.3796], wiki: 'Demolition of the Babri Masjid', span: 9,
  d: 'After the Babri Masjid is demolished on 6 December, rioting breaks out in parts of Calcutta; in Tangra a mosque is attacked and shanties burnt. The state imposes curfew and calls in the army from Fort William.',
  src: [['Three actions that saved Bengal — IANS / NewsGram', 'https://www.newsgram.com/history/2022/12/07/babri-masjid-demolition-three-instant-actions-that-saved-bengal-from-the-bloodbath'], ['The 1992 Calcutta riot in historical continuum — Modern Asian Studies', 'https://www.cambridge.org/core/journals/modern-asian-studies/article/1992-calcutta-riot-in-historical-continuum-a-relapse-into-communal-fury/AD0829103B96AE191F7B2A1E067F0BA2']],
  fx: [{ zone: [22.5565, 88.3796, 0.9], c: 'red', label: 'Tangra' }, { zone: [22.5436, 88.2800, 1.2], c: 'orange', label: 'Garden Reach and Metiabruz, on watch' }] },

{ date: '1993-03-16', t: 'The Bowbazar blast', k: 'disaster', war: 1, at: [22.5687, 88.3632], wiki: 'Bowbazar', span: 5,
  d: 'Four days after the Bombay bombings, a hoard of explosives goes off at night in a building on B.B. Ganguly Street and brings down its neighbours. Most accounts count 69 dead; some say 45.',
  src: [WS('1993 Bowbazar bombing'), WS('Bowbazar')],
  fx: [{ zone: [22.5687, 88.3632, 0.3], c: 'red', label: 'B.B. Ganguly Street, Bowbazar' }] },

{ date: '1993-07-21', t: 'Police fire on a march', k: 'disaster', at: [22.5620, 88.3478], wiki: '1993 Kolkata firing', span: 5,
  d: 'A Youth Congress march on Writers’ Building, led by Mamata Banerjee to demand photo voter cards, is stopped near Mayo Road. Police open fire and thirteen people are killed. Her party marks 21 July as Martyrs’ Day.',
  src: [WS('1993 Kolkata firing')],
  fx: [{ zone: [22.5620, 88.3478, 0.3], c: 'red', label: 'Mayo Road crossing, Esplanade' }, { mark: [22.5737, 88.3496], label: 'Writers’ Building' }] },

{ date: '1995-09-27', t: 'The Metro runs end to end', k: 'metro', at: [22.5810, 88.3613], wiki: 'Kolkata Metro', span: 16,
  d: 'The gap under Chittaranjan Avenue is closed and trains run the whole 16.45 km from Dum Dum to Tollygunge, 23 years after the foundation stone. The stretches north of Esplanade had opened in stages from August 1994.',
  src: [WS('Kolkata Metro')],
  fx: [{ metro: BLUE, where: between(22.5725, 22.587), c: 'gold', label: 'Central–Girish Park, the last link' }, { metro: BLUE, where: between(22.587, 22.6205), c: 'blue', label: 'Opened 1994–95' }, { metro: BLUE, where: between(22.5637, 22.5725), c: 'blue', label: 'Esplanade–Central, 1994–95' }, { metro: BLUE, where: between(22.494, 22.5637), c: 'white', label: 'Open since 1984–86' }] },

{ y: 1995.8, disp: '1995', t: 'Dum Dum airport is renamed', k: 'air', at: [22.6547, 88.4467], lm: 'NSCBI Airport', wiki: 'Netaji Subhas Chandra Bose International Airport', span: 12,
  d: 'A new domestic terminal opens and Calcutta Airport, in use at Dum Dum since 1924, is named for Netaji Subhas Chandra Bose. VIP Road links it to the city.',
  src: [WS('Netaji Subhas Chandra Bose International Airport')],
  fx: [{ zone: [22.6547, 88.4467, 1.3], c: 'blue', label: 'Airport' }, { road: 'Kazi Nazrul Islam Avenue', c: 'gold', label: 'VIP Road' }] },

{ date: '1996-03-13', t: 'A semi-final abandoned', k: 'sport', at: [22.5646, 88.3433], wiki: 'Eden Gardens', span: 5,
  d: 'Chasing Sri Lanka’s 251, India collapse to 120 for 8 before a crowd put at 110,000. Bottles are thrown and fires lit in the stands, and the referee awards the match to Sri Lanka.',
  src: [WS('1996 Cricket World Cup'), WS('Eden Gardens')],
  fx: [{ mark: [22.5646, 88.3433], label: 'Eden Gardens' }] },

{ date: '1996-11-24', t: 'Operation Sunshine', k: 'civic', at: [22.5946, 88.3709], wiki: 'Hawkers in Kolkata', span: 12,
  d: 'In a night raid the Corporation, police and party workers pull down the pavement stalls on the main shopping streets (some accounts date it 26–27 November). Within months the hawkers’ unions win most pavements back.',
  src: [['Fresh crackdown on Calcutta hawkers — Business Standard, December 1996', 'https://www.business-standard.com/article/specials/fresh-crackdown-on-calcutta-hawkers-196120201037_1.html'], WS('Hawkers in Kolkata')],
  fx: [{ zone: [22.5195, 88.3651, 0.5], c: 'orange', label: 'Gariahat' }, { zone: [22.5975, 88.3715, 0.6], c: 'orange', label: 'Hatibagan and Shyambazar' }, { zone: [22.5680, 88.3711, 0.5], c: 'orange', label: 'Sealdah' }] },

{ date: '1997-02-03', t: 'Fire at the Book Fair', k: 'disaster', at: [22.5520, 88.3480], wiki: 'Kolkata Book Fair', span: 5,
  d: 'Six days into the fair on the Maidan, opened that year by Jacques Derrida, a fire destroys about a third of the stalls and some 100,000 books. A visitor dies of a heart attack in the rush to get out.',
  src: [['Fair and foul — Business Standard, February 1997', 'https://www.business-standard.com/article/specials/fair-and-foul-197020601117_1.html'], ['Kolkata Book Fair: a look at its history — The Statesman', 'https://www.thestatesman.com/cities/kolkata/kolkata-book-fair-boi-mela-history-1502728281.html']],
  fx: [{ zone: [22.5520, 88.3480, 0.4], c: 'red', label: 'Book Fair ground, Maidan (approximate)' }] },

{ date: '1997-07-01', t: 'Science City opens', k: 'edu', at: [22.5406, 88.3958], lm: 'Science City', wiki: 'Science City, Kolkata', span: 9,
  d: 'Prime Minister I.K. Gujral opens a science centre beside the Bypass; its convention centre had opened on 21 December 1996. It is the first big public building on the eastern fringe.',
  src: [WS('Science City, Kolkata')],
  fx: [{ zone: [22.5406, 88.3958, 0.5], c: 'blue', label: 'Science City' }, { road: 'Eastern Metropolitan Bypass|EM Bypass', c: 'white', label: 'E.M. Bypass' }] },

{ date: '1997-09-05', t: 'Mother Teresa dies', k: 'temple', major: 1, at: [22.5531, 88.3637], wiki: 'Mother Teresa', span: 6,
  d: 'Mother Teresa dies at the Mother House aged 87. Her body lies for a week in St Thomas’s Church on Middleton Row, and after a state funeral at the Netaji Indoor Stadium on 13 September she is buried at the Mother House.',
  src: [['Mother Teresa of Calcutta, biography — Vatican', 'https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20031019_madre-teresa_en.html'], WS('Mother Teresa')],
  fx: [{ mark: [22.5531, 88.3637], label: 'Mother House' }, { mark: [22.5502, 88.3522], label: 'St Thomas’s Church' }, { mark: [22.5661, 88.3417], label: 'Netaji Indoor Stadium' }] },
];
})();
