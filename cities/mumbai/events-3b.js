/* Mumbai junctions, 15 August 1947 – 1999. Coordinates are [lat, lon]. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_'));
const WS = t => [t + ' — Wikipedia', W(t)];
const HIST = WS('History of Bombay in independent India');
const SRI = ['Srikrishna Commission report, volume I — Sabrang', 'https://sabrang.com/srikrish/vol1.htm'];
const BLAST_T = ['1993 Mumbai serial blasts: sites and times — Deccan Herald', 'https://www.deccanherald.com/india/1993-mumbai-serial-blasts-march-2250173'];
const BLAST_N = ['Facts related to the 1993 Mumbai serial blasts — IANS / Oneindia', 'https://www.oneindia.com/feature/facts-related-the-1993-mumbai-serial-blasts-1813393.html'];
const SM = 'Samyukta Maharashtra';
const STRIKE = 'Textile strike';
const RIOTS = 'Riots of 1992–93';
const BOMBS = 'Bombings of 12 March 1993';
// Sites, from OpenStreetMap (Nominatim) unless noted: Flora Fountain / Hutatma Chowk 18.9327, 72.8316;
// Stock Exchange 18.9299, 72.8334; Air India Building 18.9288, 72.8221; Maratha Mandir 18.9712, 72.8221;
// Wankhede 18.9385, 72.8257; Victoria Terminus 18.9399, 72.8354 (Wikipedia).

window.EVENTS4 = [
/* ───────────── 1947 – 1949 ───────────── */
{ date: '1947-08-15', t: 'Midnight at the High Court', k: 'crown', at: [18.9307, 72.8302], wiki: 'Bombay State', span: 5,
  d: 'At the stroke of midnight Sir Leonard Stone, the last British Chief Justice, hoists the tricolour in the High Court. The Bombay Presidency becomes Bombay State, with the city as its capital and B. G. Kher at the head of its government.',
  src: [['When a British Chief Justice unfurled the tricolour — Bar and Bench', 'https://www.barandbench.com/columns/when-a-british-chief-justice-unfurled-saluted-tricolour-bombay-high-court-first-independence-day'], HIST, WS('B. G. Kher')],
  fx: [{ mark: [18.9307, 72.8302], label: 'Bombay High Court' }, { zone: [18.9330, 72.8330, 0.9], c: 'gold', label: 'The Fort, seat of the new state government' }] },

{ y: 1948.03, disp: 'January 1948', t: 'Refugees from Sindh', k: 'people', at: [19.0510, 72.8940], wiki: 'Sindhis in India', span: 22,
  d: 'After the Karachi riots of 6 January 1948 Sindhi Hindus crowd the Bombay docks. Camps open at Chembur and at Sion Koliwada; over 100,000 are housed in army barracks near Kalyan, just off this map, which become the town of Ulhasnagar in 1949.',
  src: [['The making of Bombay’s mini Sindh — Gateway House', 'https://gatewayhouse.in/the-making-of-bombays-mini-sindh'], HIST, WS('Chembur'), WS('Sion, Mumbai')],
  fx: [{ arrow: [[18.93, 72.60], [18.875, 72.80], [18.885, 72.862], [18.9370, 72.8404]], c: 'orange', label: 'By sea from Karachi to the docks' },
       { zone: [19.0510, 72.8940, 0.9], c: 'orange', label: 'Chembur camp' }, { zone: [19.0407, 72.8642, 0.6], c: 'orange', label: 'Sion Koliwada (“Punjabi Camp”)' },
       { path: [[18.9399, 72.8354], [19.0180, 72.8440], [19.1846, 72.9710], [19.2300, 73.1150]], c: 'orange', dash: 1, label: 'By rail towards the Kalyan camps' }] },

{ date: '1948-02-28', t: 'The last British troops leave', k: 'crown', major: 1, at: [18.9220, 72.8346], wiki: 'Gateway of India', span: 5,
  d: 'The 1st Battalion, Somerset Light Infantry, the last British troops in India, marches through the Gateway of India to a 21-gun salute and sails for home. The arch built to mark a king-emperor’s landing sees the army out.',
  src: [WS('Gateway of India'), WS('Somerset Light Infantry')],
  fx: [{ mark: [18.9220, 72.8346], label: 'Gateway of India' }, { arrow: [[18.9220, 72.8346], [18.9150, 72.8480], [18.8800, 72.8560]], c: 'white', label: 'Out through the harbour' }] },

{ y: 1948.5, disp: '1948', t: 'Raj Kapoor founds R.K. Films', k: 'people', at: [19.0464, 72.9081], lm: 'R.K. Studio', until: 2019, wiki: 'R. K. Films', span: 9,
  d: 'Raj Kapoor founds R.K. Films; its first picture, Aag, fails, but Barsaat (1949) and Awaara (1951) do not. The studio’s main building goes up at Chembur in the early 1950s. Fire guts it on 16 September 2017 and the land is sold.',
  src: [WS('R. K. Films')],
  fx: [{ zone: [19.0464, 72.9081, 0.4], c: 'purple', label: 'R.K. Studio, Chembur' }, { mark: [19.0626, 72.9011], label: 'Chembur station' }] },

{ y: 1949.5, disp: '1949', t: 'Aarey Milk Colony', k: 'industry', at: [19.1550, 72.8782], lm: 'Aarey Milk Colony', wiki: 'Aarey Forest', span: 12,
  d: 'The state founds a planned dairy colony in the Aarey hills, the idea of dairy pioneer Dara Khurody. Nehru inaugurates it on 4 March 1951. It covers about 1,280 hectares, with some 16,000 cattle in 32 farms.',
  src: [WS('Aarey Forest')],
  fx: [{ zone: [19.1561, 72.8707, 2.0], c: 'green', label: 'Aarey Milk Colony' }, { mark: [19.1550, 72.8782], label: 'Aarey dairy' }] },

/* ───────────── 1950s ───────────── */
{ date: '1950-04', t: 'Greater Bombay is formed', k: 'civic', major: 1, at: [19.1361, 72.8488], wiki: 'Mumbai Suburban district', whole: 1,
  d: 'The suburban district is merged with the city: the Corporation’s limits now reach Jogeshwari and Bhandup, 235 sq km with 2.3 million people in 1951. In February 1957 (some sources say 1956) they are pushed out to Dahisar and Mulund.',
  src: [HIST, WS('Dahisar')],
  fx: [{ mark: [19.1361, 72.8488], label: 'Jogeshwari: limit of 1950' }, { mark: [19.1428, 72.9377], label: 'Bhandup: limit of 1950' },
       { mark: [19.2494, 72.8596], label: 'Dahisar: limit of 1957' }, { mark: [19.1721, 72.9567], label: 'Mulund: limit of 1957' },
       { zone: [18.9600, 72.8300, 5.5], c: 'gold', label: 'Bombay City before 1950' }] },

{ y: 1951.5, disp: '1951', t: 'Trains reach Mankhurd', k: 'rail', at: [19.0482, 72.9317], wiki: 'Harbour line (Mumbai Suburban Railway)', span: 12,
  d: 'Suburban trains on the Harbour line are extended east from Chembur to Mankhurd, on the edge of Thane Creek. It stays the end of the line for 41 years, until the railway bridge to Vashi.',
  src: [WS('Harbour line (Mumbai Suburban Railway)')],
  fx: [{ rail: 1951, c: 'gold', label: 'Chembur–Mankhurd, 1951' }, { rail: 1924, c: 'white', label: 'Kurla–Chembur, in use since 1924' },
       { mark: [19.0626, 72.9011], label: 'Chembur' }, { mark: [19.0482, 72.9317], label: 'Mankhurd' }] },

{ date: '1952-01-21', t: 'Jehangir Art Gallery opens', k: 'edu', at: [18.9275, 72.8317], lm: 'Jehangir Art Gallery', wiki: 'Jehangir Art Gallery', span: 4,
  d: 'B. G. Kher opens a public gallery at Kala Ghoda, founded by Sir Cowasji Jehangir and dedicated to the memory of his son. Entry is free, and the city’s painters at last have a public wall.',
  src: [WS('Jehangir Art Gallery')],
  fx: [{ mark: [18.9275, 72.8317], label: 'Jehangir Art Gallery' }, { zone: [18.9285, 72.8326, 0.3], c: 'blue', label: 'Kala Ghoda' }] },

{ date: '1954-03-21', t: 'The first Filmfare Awards', k: 'people', at: [18.9429, 72.8281], wiki: 'Filmfare Awards', span: 5,
  d: 'The film magazine’s first awards are handed out at the Metro cinema. There are only five; Do Bigha Zamin is best film. The Hindi film industry now has its annual night, and it is held in Bombay.',
  src: [WS('Filmfare Awards'), WS('1st Filmfare Awards')],
  fx: [{ mark: [18.9429, 72.8281], label: 'Metro cinema, Dhobi Talao' }] },

{ y: 1955.5, disp: '1955', t: 'A new Secretariat', k: 'civic', at: [18.9277, 72.8270], lm: 'Mantralaya', wiki: 'Mantralaya, Mumbai', span: 4,
  d: 'A seven-storey Secretariat, the Sachivalaya, is built on Madame Cama Road for the state government. Later renamed Mantralaya, it remains the administrative headquarters of Maharashtra.',
  src: [WS('Mantralaya, Mumbai')],
  fx: [{ mark: [18.9277, 72.8270], label: 'Sachivalaya (Mantralaya)' }, { road: 'Madame Cama Road', c: 'gold', label: 'Madame Cama Road' }] },

{ date: '1955-11-21', t: 'Firing at Flora Fountain', k: 'disaster', war: 1, g: SM, at: [18.9327, 72.8316], wiki: 'Samyukta Maharashtra Samiti', span: 5,
  d: 'With Bombay likely to be kept out of a Marathi-speaking state, the city observes a hartal. Police use tear gas and then fire on protesters heading for the Council Hall; fifteen people are killed.',
  src: [HIST, WS('Samyukta Maharashtra Samiti')],
  fx: [{ zone: [18.9327, 72.8316, 0.35], c: 'red', label: 'Flora Fountain' }, { mark: [18.9524, 72.8219], label: 'Chowpatty: S. K. Patil’s meeting, 20 November' }] },

{ date: '1956-01-16', t: 'The January firings', k: 'disaster', war: 1, g: SM, at: [18.9327, 72.8316], wiki: 'Hutatma Chowk', span: 14,
  d: 'Nehru announces separate Maharashtra and Gujarat, with Bombay city under central rule. In a week of protest and rioting, 16–22 January, police fire repeatedly and more than 80 people die. The movement counts 105 or 106 dead in all.',
  src: [HIST, WS('Hutatma Chowk'), WS('Samyukta Maharashtra Samiti')],
  fx: [{ zone: [18.9750, 72.8300, 5.0], c: 'red', label: 'Protests across the island city, 16–22 January' }, { mark: [18.9327, 72.8316], label: 'Flora Fountain' }] },

{ date: '1956-08-04', t: 'Apsara goes critical', k: 'tech', major: 1, at: [19.0206, 72.9276], lm: 'BARC', wiki: 'Bhabha Atomic Research Centre', span: 12,
  d: 'At 3.45 pm Apsara, a one-megawatt pool reactor at the Atomic Energy Establishment, Trombay (founded 3 January 1954 under Homi Bhabha), goes critical: the first reactor to run in Asia. Nehru names it on 20 January 1957. The centre becomes BARC in 1967.',
  src: [WS('Bhabha Atomic Research Centre'), ['Jawaharlal Nehru at the inauguration of the reactor Apsara — Indian Culture portal', 'https://indianculture.gov.in/photo-archives/jawaharlal-nehru-inauguration-atomic-reactor-apsara'], ['Apsara: Asia’s first nuclear research reactor — YourStory', 'https://yourstory.com/2023/08/apsara-celebrating-legacy-asia-first-nuclear-research-reactor']],
  fx: [{ zone: [19.0206, 72.9276, 1.2], c: 'purple', label: 'Atomic Energy Establishment, Trombay' }] },

{ y: 1958.5, disp: '1958', t: 'IIT Bombay', k: 'edu', at: [19.1326, 72.9150], lm: 'IIT Bombay', wiki: 'IIT Bombay', span: 12,
  d: 'The second Indian Institute of Technology is founded with UNESCO support and Soviet funds. Its first 100 students are taught at Worli while a 545-acre campus is built between Powai and Vihar lakes; Nehru lays the foundation stone in 1959.',
  src: [WS('IIT Bombay'), HIST],
  fx: [{ zone: [19.1326, 72.9150, 1.0], c: 'blue', label: 'IIT campus, Powai' }, { mark: [19.0105, 72.8199], label: 'Worli: the first classes' }] },

/* ───────────── 1960s ───────────── */
{ date: '1960-05-01', t: 'Maharashtra, capital Bombay', k: 'crown', major: 1, g: SM, at: [18.9277, 72.8270], wiki: 'Maharashtra Day', whole: 1,
  d: 'Under the Reorganisation Act of 25 April, Bombay State is divided. Gujarat goes its own way and Bombay becomes capital of Marathi-speaking Maharashtra, with Yashwantrao Chavan as chief minister. The Samiti had won 101 of western Maharashtra’s 133 seats in 1957.',
  src: [WS('Samyukta Maharashtra Samiti'), HIST],
  fx: [{ mark: [18.9277, 72.8270], label: 'Sachivalaya, seat of the new state' }, { mark: [18.9327, 72.8316], label: 'Flora Fountain' }] },

{ date: '1960-08-05', t: 'Mughal-e-Azam at Maratha Mandir', k: 'people', at: [18.9712, 72.8221], lm: 'Maratha Mandir', wiki: 'Mughal-e-Azam', span: 5,
  d: 'K. Asif’s epic opens in 150 cinemas. At the new 1,100-seat Maratha Mandir the foyer is dressed as a Mughal palace and the reels arrive on a decorated elephant. It plays there to full houses for three years.',
  src: [WS('Mughal-e-Azam'), WS('Maratha Mandir')],
  fx: [{ mark: [18.9712, 72.8221], label: 'Maratha Mandir' }, { mark: [18.9697, 72.8194], label: 'Bombay Central station' }] },

{ y: 1961.9, disp: '1961', t: 'Hutatma Chowk', k: 'civic', g: SM, at: [18.9327, 72.8316], lm: 'Hutatma Chowk', wiki: 'Hutatma Chowk', span: 4,
  d: 'The crossing at Flora Fountain is officially renamed Hutatma Chowk, Martyrs’ Square, and a statue of a “Martyr with a Flame” stands beside the fountain for the 106 dead of the movement. Some accounts date the memorial to 1960.',
  src: [WS('Hutatma Chowk'), WS('Flora Fountain')],
  fx: [{ mark: [18.9327, 72.8316], label: 'Hutatma Chowk memorial' }] },

{ date: '1962-01-15', t: 'TIFR moves to Colaba', k: 'edu', at: [18.9071, 72.8050], lm: 'TIFR', wiki: 'Tata Institute of Fundamental Research', span: 6,
  d: 'Nehru inaugurates the Tata Institute of Fundamental Research’s new building on the tip of Colaba. Homi Bhabha’s institute had been named the national centre for large nuclear research projects in 1949.',
  src: [WS('Tata Institute of Fundamental Research')],
  fx: [{ zone: [18.9071, 72.8050, 0.4], c: 'blue', label: 'TIFR, Navy Nagar' }] },

{ y: 1963.5, disp: '1960s', t: 'Two express highways', k: 'road', at: [19.0427, 72.8635], wiki: 'Western Express Highway', whole: 1,
  d: 'Two fast roads are driven up the suburbs: the Eastern Express Highway, 23.55 km towards Thane, and the Western, 25.33 km from Mahim creek to Dahisar and Ghodbunder. Their opening is poorly recorded; this map draws them from 1962 and 1964.',
  src: [WS('Western Express Highway'), WS('Eastern Express Highway')],
  fx: [{ road: 'Western Express Highway', c: 'gold', label: 'Western Express Highway' }, { road: 'Eastern Express Highway', c: 'blue', label: 'Eastern Express Highway' },
       { mark: [19.0427, 72.8635], label: 'Sion' }, { mark: [19.1884, 72.9636], label: 'Thane' }, { mark: [19.2494, 72.8596], label: 'Dahisar' }] },

{ y: 1964.1, disp: '1964', t: 'A railway to Panvel', k: 'rail', at: [19.1888, 73.0414], wiki: 'Vasai Road–Roha line', span: 28,
  d: 'A line opens from Diva, on the main line beyond Thane, south to Panvel; it is carried on to Apta in 1966. A generation later it becomes the way out of the city for Konkan trains.',
  src: [WS('Vasai Road–Roha line')],
  fx: [{ rail: 1964, c: 'gold', label: 'Diva–Panvel, 1964' }, { rail: 1966, c: 'blue', label: 'On towards Apta, 1966' }, { mark: [19.1888, 73.0414], label: 'Diva Junction' }, { mark: [18.9894, 73.1175], label: 'Panvel' }] },

{ date: '1964-03-31', t: 'The last tram', k: 'rail', at: [18.9394, 72.8333], wiki: 'Brihanmumbai Electric Supply and Transport', span: 12,
  d: 'At 10 pm a packed tram leaves Bori Bunder for Dadar, the last in a city that had run them since 1874. BEST, which took over the tramways and electricity supply on 7 August 1947, has replaced them with buses.',
  src: [['50 years since the last tram — DNA', 'https://www.dnaindia.com/mumbai/report-dna-special-it-s-50-years-since-the-last-tram-chugged-along-on-mumbai-streets-1970894'], WS('Brihanmumbai Electric Supply and Transport'), WS('Timeline of Mumbai')],
  fx: [{ road: 'Dr Babasaheb Ambedkar Marg', c: 'gold', label: 'The trunk road north to Dadar (tram route approximate)' }, { mark: [18.9394, 72.8333], label: 'Bori Bunder' }, { mark: [19.0178, 72.8478], label: 'Dadar tram terminus (Khodadad Circle)' }] },

{ date: '1965-04-14', t: 'Kemps Corner flyover', k: 'road', at: [18.9641, 72.8076], wiki: 'Kemps Corner', span: 4,
  d: 'After a year’s work a flyover opens over the Kemps Corner crossing, where Pedder Road, Warden Road and Nepean Sea Road meet. Designed by engineer Shirish Patel, it is widely described as India’s first.',
  src: [WS('Kemps Corner'), WS('Shirish B. Patel'), ['Mumbai’s golden flyover hits a milestone — DNA', 'https://www.dnaindia.com/mumbai/report-dna-exclusive-mumbai-s-golden-flyover-hits-a-milestone-1976503']],
  fx: [{ road: 'Kemps Corner Flyover', c: 'gold', label: 'Kemps Corner flyover' }, { mark: [18.9641, 72.8076], label: 'Kemps Corner' }] },

{ date: '1966-06-19', t: 'Shiv Sena is founded', k: 'people', major: 1, at: [19.0267, 72.8380], wiki: 'Shiv Sena', span: 6,
  d: 'Bal Thackeray, cartoonist and editor of the weekly Marmik, founds the Shiv Sena at his home in Shivaji Park to speak for the Marathi-speaking “sons of the soil”. Its first rally fills the park on Dussehra, 30 October, and becomes a yearly fixture.',
  src: [WS('Shiv Sena'), ['Why Shivaji Park matters for Shiv Sena — ThePrint', 'https://theprint.in/india/why-shivaji-park-matters-for-shiv-sena/1142044/'], HIST],
  fx: [{ zone: [19.0267, 72.8380, 0.35], c: 'orange', label: 'Shivaji Park' }, { mark: [19.0247, 72.8405], label: 'Sena Bhavan, opened 19 June 1977' }] },

{ y: 1969.5, disp: '1969', t: 'A centre for the performing arts', k: 'edu', at: [18.9250, 72.8198], lm: 'NCPA', wiki: 'National Centre for the Performing Arts (India)', span: 4,
  d: 'J. R. D. Tata and Jamshed Bhabha, brother of the physicist, found the National Centre for the Performing Arts. Its halls stand at the very tip of Nariman Point, on land won from Back Bay.',
  src: [WS('National Centre for the Performing Arts (India)')],
  fx: [{ mark: [18.9250, 72.8198], label: 'NCPA' }, { road: '^Marine Drive$', c: 'white', label: 'Marine Drive' }] },

/* ───────────── 1970s ───────────── */
{ date: '1970-03-17', t: 'A twin city across the harbour', k: 'civic', major: 1, at: [19.0758, 72.9952], wiki: 'Navi Mumbai', span: 30,
  d: 'CIDCO is formed to build New Bombay on the mainland, the twin city urged since the mid-1960s by Charles Correa, Pravina Mehta and Shirish Patel. Some 160 sq km of private land in 86 villages is acquired, within a project area of 344 sq km.',
  src: [WS('Navi Mumbai'), WS('City and Industrial Development Corporation'), ['Planning for Bombay — Charles Correa Foundation', 'https://charlescorreafoundation.org/2022/03/13/planning-for-bombay/']],
  fx: [{ zone: [19.0758, 72.9952, 1.6], c: 'gold', label: 'Vashi' }, { zone: [19.0221, 73.0405, 1.4], c: 'gold', label: 'Belapur, the planned centre' },
       { road: 'Thane Belapur Road', c: 'white', label: 'Thane–Belapur Road' }, { arrow: [[18.9600, 72.8400], [19.0000, 72.9300], [19.0500, 72.9900]], c: 'gold', label: 'Growth to be drawn off the island' }] },

{ y: 1973.1, disp: '1973', t: 'A bridge to Vashi', k: 'road', at: [19.0634, 72.9786], wiki: 'Vashi Bridge', span: 12,
  d: 'The first Thane Creek Bridge, about 1,837 m long and conceived by engineer Adi Kanga, opens between Mankhurd and Vashi and puts New Bombay within reach by road. It deteriorates within a few years; a replacement is begun alongside in 1987.',
  src: [WS('Vashi Bridge'), WS('Navi Mumbai')],
  fx: [{ road: '^Vashi Bridge$', c: 'gold', label: 'Thane Creek Bridge, 1973' }, { road: 'Sion.Panvel Highway', c: 'white', label: 'Sion–Panvel Highway' }, { mark: [19.0758, 72.9952], label: 'Vashi' }] },

{ date: '1973-04-07', t: 'Towers on Nariman Point', k: 'civic', at: [18.9270, 72.8204], lm: 'Nariman Point', wiki: 'Nariman Point', span: 5,
  d: 'The 35-storey Oberoi hotel (now the Trident) opens on land newly made in Back Bay; the 23-storey Air India Building follows in 1974. After fishermen’s protests, court stays and criticism the state freezes the scheme in 1978, with only part of the planned land filled.',
  src: [WS('Trident Hotel, Nariman Point'), WS('Air India Building'), WS('Back Bay (Mumbai)'), ['Haphazard land reclamation fuelled Mumbai’s maximum dreams — Down To Earth', 'https://www.downtoearth.org.in/environment/haphazard-land-reclamation-fuelled-mumbais-maximum--dreams-40745'], ['Reclamation — TIFR Bombay pages', 'https://theory.tifr.res.in/bombay/history/reclamation.html']],
  fx: [{ zone: [18.9262, 72.8225, 0.55], c: 'gold', label: 'Nariman Point' }, { zone: [18.9158, 72.8189, 0.5], c: 'gold', label: 'Cuffe Parade' },
       { mark: [18.9270, 72.8204], label: 'Oberoi (Trident), 1973' }, { mark: [18.9288, 72.8221], label: 'Air India Building, 1974' }] },

{ date: '1974-02', t: 'Oil at Bombay High', k: 'industry', major: 1, at: [18.8742, 72.9426], wiki: 'Mumbai High Field', span: 30,
  d: 'The drillship Sagar Samrat strikes oil with its first well, in a structure about 160 km out in the Arabian Sea. Commercial production begins on 21 May 1976, and Bombay becomes the shore base of India’s offshore oil industry.',
  src: [WS('Mumbai High Field'), ['Bombay High: the Russian discovery is 40 years old — RBTH', 'https://www.rbth.com/blogs/2014/06/21/bombay_high_the_russian_discovery_is_40_years_old_36121'], WS('Uran')],
  fx: [{ arrow: [[19.30, 72.60], [19.05, 72.78], [18.8900, 72.9250]], c: 'gold', label: 'From the field, 160 km to the west-north-west' }, { mark: [18.8742, 72.9426], label: 'ONGC plant, Uran' }] },

{ date: '1974-05-08', t: 'The railway strike', k: 'rail', at: [18.9399, 72.8354], wiki: '1974 railway strike in India', span: 14,
  d: 'Railwaymen across India stop work for twenty days, 8–27 May, led by George Fernandes, who had made his name running Bombay’s dock and taxi unions. About 1.7 million strike; thousands are jailed or dismissed before it is broken.',
  src: [WS('1974 railway strike in India'), WS('George Fernandes')],
  fx: [{ rail: 1853, c: 'gold', label: 'Central Railway main line' }, { rail: 1864, c: 'blue', label: 'Western Railway main line' }, { mark: [18.9399, 72.8354], label: 'Victoria Terminus' }, { mark: [18.9354, 72.8272], label: 'Churchgate' }] },

{ date: '1975-01-23', t: 'Wankhede Stadium’s first Test', k: 'sport', at: [18.9385, 72.8257], lm: 'Wankhede Stadium', wiki: 'Wankhede Stadium', span: 4,
  d: 'After a quarrel over tickets with the Cricket Club of India, owner of the Brabourne, the city’s cricket association builds its own ground close by in about 13 months. The first Test, against West Indies on 23–29 January, is lost by 201 runs.',
  src: [WS('Wankhede Stadium')],
  fx: [{ mark: [18.9385, 72.8257], label: 'Wankhede Stadium' }, { mark: [18.9319, 72.8250], label: 'Brabourne Stadium' }] },

{ date: '1975-08-15', t: 'Sholay at the Minerva', k: 'people', at: [18.9629, 72.8180], wiki: 'Sholay', span: 5,
  d: 'Ramesh Sippy’s Sholay is released. Critics pan it and the first weeks are slow; then word of mouth takes over. It runs at the Minerva theatre for more than five years, 286 weeks, a record that stands until 2001.',
  src: [WS('Sholay')],
  fx: [{ zone: [18.9629, 72.8180, 0.3], c: 'purple', label: 'Minerva theatre, Lamington Road (position approximate)' }] },

{ date: '1976-05-17', t: 'Janata Colony is cleared', k: 'people', at: [19.0385, 72.9447], wiki: 'Cheeta Camp', span: 9,
  d: 'During the Emergency some 12,000 police clear Janata Colony, a settlement wanted for the expansion of the atomic centre at Trombay. Between 55,000 and 70,000 people are moved to marshy ground at Cheeta Camp. Most accounts date the demolition 17 May 1976.',
  src: [WS('Cheeta Camp'), ['70 years on, Cheetah Camp residents in transit no more — Free Press Journal', 'https://www.freepressjournal.in/mumbai/mumbai-70-years-on-cheetah-camp-residents-in-transit-no-more']],
  fx: [{ zone: [19.0385, 72.9447, 0.6], c: 'orange', label: 'Cheeta Camp' }, { zone: [19.0206, 72.9276, 1.2], c: 'purple', label: 'Bhabha Atomic Research Centre' }] },

{ date: '1977-03-03', t: 'Nehru Planetarium', k: 'edu', at: [18.9906, 72.8186], lm: 'Nehru Centre', wiki: 'Nehru Centre', span: 5,
  d: 'The planetarium, first part of the Nehru Centre at Worli, is commissioned; Indira Gandhi had laid the foundation stone on 2 November 1972. The tower beside it, by architect I. M. Kadri, is completed in 1985.',
  src: [WS('Nehru Centre')],
  fx: [{ mark: [18.9906, 72.8186], label: 'Nehru Planetarium' }, { road: 'Annie Besant Road', c: 'white', label: 'Dr Annie Besant Road' }] },

{ y: 1977.5, disp: '1977', t: 'Film City', k: 'industry', at: [19.1640, 72.8829], lm: 'Film City', wiki: 'Film City, Mumbai', span: 10,
  d: 'The state founds a studio complex for the film industry on about 210 hectares carved out of Aarey, at Goregaon. It is later named Dadasaheb Phalke Chitranagari, after the maker of the first Indian feature film.',
  src: [WS('Film City, Mumbai'), WS('Aarey Forest')],
  fx: [{ zone: [19.1640, 72.8829, 1.0], c: 'purple', label: 'Film City' }, { zone: [19.1561, 72.8707, 2.0], c: 'green', label: 'Aarey Milk Colony' }] },

{ y: 1977.7, disp: '1977', t: 'A new centre on the creek', k: 'civic', at: [19.0607, 72.8547], lm: 'Bandra–Kurla Complex', wiki: 'Bandra Kurla Complex', span: 9,
  d: 'The metropolitan authority, formed on 26 January 1975, is made planning authority for 370 hectares of low marsh along the Mithi river and Mahim creek, meant to draw offices away from the island’s tip. The first big tenants arrive in the 1990s.',
  src: [WS('Bandra Kurla Complex'), WS('Mumbai Metropolitan Region Development Authority'), ['Bandra-Kurla Complex: from marshy land to commercial hub — Housing.com', 'https://housing.com/news/bandra-kurla-complex-marshy-land-prime-commercial-hub/']],
  fx: [{ zone: [19.0640, 72.8620, 1.3], c: 'gold', label: 'Bandra–Kurla Complex' }, { arrow: [[18.9262, 72.8225], [18.9900, 72.8300], [19.0550, 72.8520]], c: 'gold', label: 'Offices to move north from Nariman Point' }] },

{ date: '1978-01-01', t: 'Flight 855 falls off Bandra', k: 'disaster', at: [19.0500, 72.7900], wiki: 'Air India Flight 855', span: 14,
  d: 'Air India’s Boeing 747 Emperor Ashoka, bound for Dubai, goes into the sea about 3 km off Bandra, 101 seconds after leaving the runway at Santacruz. All 213 aboard die. A failed attitude indicator had disoriented the captain.',
  src: [WS('Air India Flight 855')],
  fx: [{ path: [[19.0886, 72.8681], [19.0800, 72.8300], [19.0500, 72.7900]], c: 'red', dash: 1, label: 'Path after take-off (schematic)' }, { zone: [19.0500, 72.7900, 0.6], c: 'red', label: 'Crash site, about 3 km offshore (approximate)' }, { mark: [19.0886, 72.8681], label: 'Santacruz airport' }] },

/* ───────────── 1980s ───────────── */
{ y: 1980.5, disp: '1980', t: 'A tower on Dalal Street', k: 'industry', at: [18.9299, 72.8334], lm: 'Bombay Stock Exchange', wiki: 'Phiroze Jeejeebhoy Towers', span: 4,
  d: 'The Bombay Stock Exchange completes a 29-storey tower, 118 m high, on Dalal Street; it is later named Phiroze Jeejeebhoy Towers. The exchange’s Sensex index is launched on 1 January 1986.',
  src: [WS('Phiroze Jeejeebhoy Towers'), WS('BSE SENSEX')],
  fx: [{ mark: [18.9299, 72.8334], label: 'Stock Exchange tower' }, { zone: [18.9295, 72.8331, 0.25], c: 'gold', label: 'Dalal Street' }] },

{ date: '1980-12-05', t: 'Sahar international terminal', k: 'air', at: [19.1014, 72.8726], lm: 'Sahar terminal', wiki: 'Chhatrapati Shivaji Maharaj International Airport', span: 9,
  d: 'A new international terminal, begun in November 1977, opens at Sahar, on the far side of the airfield from Santacruz (the same source also says January 1981). Fire had gutted the international wing of the old terminal on 21 September 1979, killing three.',
  src: [WS('Chhatrapati Shivaji Maharaj International Airport')],
  fx: [{ zone: [19.1014, 72.8726, 0.6], c: 'blue', label: 'Sahar terminal' }, { mark: [19.0976, 72.8536], label: 'Santacruz terminal' }] },

{ date: '1982-01-18', t: 'The mills fall silent', k: 'industry', major: 1, g: STRIKE, at: [18.9914, 72.8365], wiki: 'Great Bombay textile strike', span: 9,
  d: 'Nearly 250,000 workers in 65 cotton mills strike behind Dr Datta Samant, for higher wages and bonus and an end to the official union’s monopoly under the Bombay Industrial Act of 1947. Girangaon, the mill district of Lalbaug and Parel, shuts down.',
  src: [WS('Great Bombay textile strike'), WS('Dutta Samant')],
  fx: [{ zone: [19.0000, 72.8360, 2.2], c: 'orange', label: 'Girangaon, the mill district' }, { mark: [18.9914, 72.8365], label: 'Lalbaug' }, { mark: [19.0084, 72.8425], label: 'Parel' }] },

{ date: '1982-08-18', t: 'The police strike', k: 'disaster', war: 1, g: STRIKE, at: [19.0000, 72.8360], wiki: 'Great Bombay textile strike', span: 14,
  d: 'Seven months into the mill strike, men of the city’s armed constabulary stop work too, calling it a workers’ protest, and there is rioting. The Army, the Border Security Force and reserve police are brought in to restore order.',
  src: [['Chronology of events: Bombay textile strike, 1982 — Indian Labour Archives', 'https://indianlabourarchives.org/jspui/handle/20.500.14121/2285'], WS('Great Bombay textile strike')],
  fx: [{ zone: [19.0000, 72.8360, 3.5], c: 'red', label: 'Central Bombay (extent approximate)' }] },

{ y: 1983.4, disp: '1983', t: 'The strike collapses', k: 'industry', g: STRIKE, at: [19.0000, 72.8360], wiki: 'Girangaon', span: 9,
  d: 'The strike breaks with no concessions won. More than 150,000 workers are left without work, most of the industry leaves the city, and Bombay turns from manufacturing to commerce. The mill compounds of central Bombay are later rebuilt as offices and towers.',
  src: [WS('Great Bombay textile strike'), WS('Girangaon')],
  fx: [{ zone: [19.0000, 72.8360, 2.2], c: 'white', label: 'The mill lands' }] },

{ y: 1983.9, disp: '1983', t: 'A railway round the city', k: 'rail', at: [19.1888, 73.0414], wiki: 'Vasai Road–Roha line', span: 34,
  d: 'A line opens between Vasai Road on the western line and Diva on the central. With the Diva–Panvel line of 1964 it lets trains pass between north and south without entering the island.',
  src: [WS('Vasai Road–Roha line')],
  fx: [{ rail: 1983, c: 'gold', label: 'Vasai Road–Diva, 1983' }, { rail: 1964, c: 'white', label: 'Diva–Panvel, 1964' }, { mark: [19.1888, 73.0414], label: 'Diva Junction' }] },

{ date: '1984-05-17', t: 'Riots from Bhiwandi to Bombay', k: 'disaster', war: 1, at: [19.3026, 73.0588], wiki: '1984 Maharashtra riots', nophoto: 1, whole: 1,
  d: 'After weeks of tension following a speech at Chowpatty on 21 April, rioting breaks out on 17 May and runs through the industrial belt of Bhiwandi, Thane and Bombay. Estimates of the dead range from 146 to 278. The army is deployed.',
  src: [WS('1984 Maharashtra riots')],
  fx: [{ zone: [19.3026, 73.0588, 2.0], c: 'red', label: 'Bhiwandi' }, { zone: [19.1900, 72.9750, 2.0], c: 'red', label: 'Thane' },
       { arrow: [[19.3026, 73.0588], [19.1900, 72.9750], [19.0800, 72.9000]], c: 'red', label: 'Violence spreads towards Bombay' }] },

{ y: 1985.99, disp: 'December 1985', t: 'A grant for Dharavi', k: 'civic', at: [19.0414, 72.8497], lm: 'Dharavi', wiki: 'Dharavi', span: 6,
  d: 'At the Congress centenary celebrations in Bombay, Rajiv Gandhi announces a grant of Rs 100 crore for the city’s housing, about a third of it for Dharavi, the dense settlement on the old Mahim marsh. The Prime Minister’s Grant Project gets going in 1987.',
  src: [['Slum dwellers feel better as Atal announces grant (on the 1985 grant) — India Environment Portal', 'https://indiaenvironmentportal.org.in/news-clippings/slum-dwellers-feel-better-as-atal-announces-grant'], WS('Dharavi')],
  fx: [{ zone: [19.0430, 72.8540, 1.0], c: 'orange', label: 'Dharavi' }, { mark: [19.0407, 72.8466], label: 'Mahim station' }, { mark: [19.0427, 72.8635], label: 'Sion' }] },

{ date: '1987-11-05', t: 'A World Cup semi-final lost', k: 'sport', at: [18.9385, 72.8257], wiki: '1987 Cricket World Cup', span: 4,
  d: 'In the first World Cup played outside England, India meet England at the Wankhede. Graham Gooch makes 115 and England reach 254 for 6. India are all out for 219, beaten by 35 runs.',
  src: [WS('1987 Cricket World Cup')],
  fx: [{ mark: [18.9385, 72.8257], label: 'Wankhede Stadium' }] },

{ date: '1989-05-26', t: 'A port at Nhava Sheva', k: 'industry', major: 1, at: [18.9450, 72.9494], lm: 'Jawaharlal Nehru Port', wiki: 'Jawaharlal Nehru Port', span: 26,
  d: 'Jawaharlal Nehru Port is commissioned at Nhava Sheva, on the mainland shore across the harbour from the old docks. Built for containers, it becomes one of the two largest container ports in India, and the cargo trade leaves the island.',
  src: [WS('Jawaharlal Nehru Port')],
  fx: [{ zone: [18.9450, 72.9494, 1.8], c: 'blue', label: 'Jawaharlal Nehru Port' }, { rail: 1989, c: 'gold', label: 'Port railway, 1989' }, { road: 'JNPT Road|Amra Marg', c: 'white', label: 'Port roads' },
       { mark: [18.9370, 72.8404], label: 'Ballard Pier and the old docks' }] },

/* ───────────── 1990s ───────────── */
{ date: '1992-04-23', t: 'The securities scam', k: 'industry', at: [18.9299, 72.8334], wiki: '1992 Indian stock market scam', span: 4,
  d: 'A Times of India column by Sucheta Dalal shows how the broker Harshad Mehta drew on bank funds to buy shares. The index falls from about 4,500 to 2,500 and the fraud is put at Rs 4,000–5,000 crore. Mehta is arrested on 9 November.',
  src: [WS('1992 Indian stock market scam'), WS('Harshad Mehta')],
  fx: [{ mark: [18.9299, 72.8334], label: 'Bombay Stock Exchange' }, { zone: [18.9295, 72.8331, 0.25], c: 'red', label: 'Dalal Street' }] },

{ date: '1992-05-09', t: 'Trains cross to Vashi', k: 'rail', at: [19.0632, 72.9988], wiki: 'Vashi railway station', span: 22,
  d: 'President R. Venkataraman flags off the first train from Mankhurd across Thane Creek to Vashi. The line reaches Nerul in February 1993 and Belapur that June. New Bombay’s own municipal corporation had begun work on 1 January 1992.',
  src: [WS('Harbour line (Mumbai Suburban Railway)'), WS('Navi Mumbai')],
  fx: [{ rail: 1992, c: 'gold', label: 'Mankhurd–Vashi, 9 May 1992' }, { rail: 1993, c: 'blue', label: 'On to Nerul and Belapur, 1993' },
       { mark: [19.0632, 72.9988], label: 'Vashi' }, { mark: [19.0341, 73.0197], label: 'Nerul' }, { mark: [19.0190, 73.0391], label: 'Belapur' }] },

{ date: '1992-12-06', t: 'After Ayodhya', k: 'disaster', war: 1, major: 1, g: RIOTS, at: [18.9545, 72.8332], wiki: 'Bombay riots', nophoto: 1, span: 16,
  d: 'News of the Babri Masjid’s demolition reaches the city. A Shiv Sena cycle rally passes through Dharavi; near midnight crowds protesting at Minara Masjid clash with police. Violence lasts until 10 December. On 7 December alone police fire on 72 occasions, killing 92.',
  src: [SRI, WS('Bombay riots')],
  fx: [{ zone: [18.9545, 72.8332, 0.8], c: 'red', label: 'Minara Masjid, Pydhonie and Bhendi Bazaar' }, { zone: [19.0430, 72.8540, 1.0], c: 'red', label: 'Dharavi' },
       { zone: [19.0476, 72.9052, 1.2], c: 'red', label: 'Deonar' }, { zone: [19.0407, 72.8420, 0.7], c: 'red', label: 'Mahim' }] },

{ date: '1993-01-06', t: 'January: the second phase', k: 'disaster', war: 1, g: RIOTS, at: [19.1361, 72.8520], wiki: 'Bombay riots', nophoto: 1, whole: 1,
  d: 'On the night of 5 January four mathadi workers are fatally stabbed; on 8 January six people die when Radhabai Chawl in Jogeshwari is set alight. Killing and arson run from 6 to 20 January. The inquiry’s count for both months: 900 dead, 2,036 injured.',
  src: [SRI, WS('Bombay riots')],
  fx: [{ zone: [19.1361, 72.8520, 0.9], c: 'red', label: 'Jogeshwari: Radhabai Chawl, 8 January (position approximate)' }, { zone: [18.9600, 72.8350, 1.2], c: 'red', label: 'Dongri, Pydhonie and Nagpada' },
       { zone: [19.0430, 72.8540, 1.0], c: 'red', label: 'Dharavi' }, { zone: [19.0407, 72.8420, 0.7], c: 'red', label: 'Mahim' }] },

{ date: '1993-01-09', t: 'Firing at Suleman Usman Bakery', k: 'disaster', war: 1, g: RIOTS, at: [18.9545, 72.8332], wiki: 'Srikrishna Commission', nophoto: 1, span: 5,
  d: 'Police of the Special Operations Squad, believing gunmen to be on its terrace, fire into the Suleman Usman Bakery in Pydhonie; nine Muslims are killed. The inquiry later calls the firing unjustified. Army columns are out, but mostly on flag marches.',
  src: [SRI, ['Srikrishna report: findings on police officers — Sabrang', 'https://sabrang.com/srikrish/intro.htm']],
  fx: [{ zone: [18.9545, 72.8332, 0.3], c: 'red', label: 'Suleman Usman Bakery, by Minara Masjid (position approximate)' }, { road: 'Ebrahim Rehmatullah Road|Mohammed Ali Road', c: 'white', label: 'Mohammed Ali Road' }] },

{ date: '1993-03-12', t: 'A bomb under the Stock Exchange', k: 'disaster', war: 1, major: 1, g: BOMBS, at: [18.9299, 72.8334], wiki: '1993 Bombay bombings', nophoto: 1, span: 6,
  d: 'At 1.30 pm a car bomb explodes in the basement of the Stock Exchange tower, killing 84. It is the first of twelve blasts in about two hours. Katha Bazaar (2.15), the Air India Building (2.33, 20 dead) and Zaveri Bazaar (3.00, 17 dead) follow.',
  src: [WS('1993 Bombay bombings'), BLAST_T, BLAST_N],
  fx: [{ zone: [18.9299, 72.8334, 0.25], c: 'red', label: 'Stock Exchange, 1.30 pm' }, { mark: [18.9552, 72.8373], label: 'Katha Bazaar, 2.15 (approximate)' },
       { mark: [18.9288, 72.8221], label: 'Air India Building, 2.33' }, { mark: [18.9518, 72.8307], label: 'Zaveri Bazaar, 3.00' }] },

{ date: '1993-03-12', t: 'Worli, Dadar and Mahim', k: 'disaster', war: 1, g: BOMBS, at: [19.0125, 72.8236], wiki: '1993 Bombay bombings', nophoto: 1, span: 9,
  d: 'A bomb beside Shiv Sena Bhavan in Dadar at 2.30 kills four. At 2.45 a jeep bomb at Century Bazaar, Worli, kills 113, the day’s worst toll, and grenades at the Mahim fishermen’s colony kill three. The Plaza cinema is hit at 3.15: ten dead.',
  src: [WS('1993 Bombay bombings'), BLAST_T, BLAST_N],
  fx: [{ zone: [19.0125, 72.8236, 0.3], c: 'red', label: 'Century Bazaar, 2.45 (position approximate)' }, { mark: [19.0247, 72.8405], label: 'Shiv Sena Bhavan, 2.30' },
       { mark: [19.0466, 72.8409], label: 'Mahim fishermen’s colony, 2.45' }, { mark: [19.0209, 72.8421], label: 'Plaza cinema, 3.15' }] },

{ date: '1993-03-12', t: 'Hotels and the airport', k: 'disaster', war: 1, g: BOMBS, at: [19.0434, 72.8195], wiki: '1993 Bombay bombings', nophoto: 1, span: 14,
  d: 'Suitcase bombs left in booked rooms go off at the Sea Rock hotel at Bandra (3.10), the Juhu Centaur (3.20, three hurt) and the Airport Centaur (3.40, two dead). Grenades are thrown at Sahar airport at about 3.30.',
  src: [WS('1993 Bombay bombings'), BLAST_T, BLAST_N],
  fx: [{ mark: [19.0434, 72.8195], label: 'Sea Rock hotel, Land’s End, 3.10 (approximate)' }, { mark: [19.1018, 72.8260], label: 'Juhu Centaur, 3.20 (approximate)' },
       { mark: [19.0976, 72.8536], label: 'Airport Centaur, 3.40' }, { mark: [19.0975, 72.8653], label: 'Sahar airport, 3.30' }] },

{ date: '1993-03-12', t: '257 dead', k: 'disaster', war: 1, g: BOMBS, at: [19.0125, 72.8236], wiki: '1993 Bombay bombings', nophoto: 1, whole: 1,
  d: 'The official toll is 257 dead; counts of the injured run from 700 to 1,400. The plot is traced to Tiger Memon and Dawood Ibrahim, with RDX landed on the Raigad coast in February. Yakub Memon, convicted of conspiracy, is hanged on 30 July 2015.',
  src: [WS('1993 Bombay bombings'), BLAST_N],
  fx: [{ arrow: [[18.72, 72.95], [18.88, 72.90], [18.9500, 72.8500]], c: 'red', label: 'RDX landed at Shekhadi, Raigad coast, 3 and 7 February' },
       { mark: [18.9299, 72.8334], label: 'Stock Exchange: 84' }, { mark: [19.0125, 72.8236], label: 'Century Bazaar: 113' }, { mark: [18.9288, 72.8221], label: 'Air India: 20' },
       { mark: [18.9518, 72.8307], label: 'Zaveri Bazaar: 17' }, { mark: [19.0209, 72.8421], label: 'Plaza: 10' }] },

{ date: '1994-11-03', t: 'The National Stock Exchange', k: 'tech', at: [19.0602, 72.8599], lm: 'National Stock Exchange', wiki: 'National Stock Exchange of India', span: 9,
  d: 'Founded on 27 November 1992, the National Stock Exchange begins share trading on computer screens; its debt market had opened on 30 June. It becomes one of the first big tenants of the Bandra–Kurla Complex. The BSE follows with screen trading in March 1995.',
  src: [WS('National Stock Exchange of India'), WS('Bombay Stock Exchange'), ['How Bandra-Kurla Complex became Mumbai’s business hub — ThePrint', 'https://theprint.in/ideas-that-worked/once-a-marshland-how-bandra-kurla-complex-became-mumbais-prime-business-hangout-hub/902145/']],
  fx: [{ mark: [19.0602, 72.8599], label: 'National Stock Exchange' }, { zone: [19.0640, 72.8620, 1.3], c: 'gold', label: 'Bandra–Kurla Complex' }, { mark: [18.9299, 72.8334], label: 'Bombay Stock Exchange' }] },

{ date: '1995-03-14', t: 'Shiv Sena and BJP take office', k: 'crown', at: [18.9277, 72.8270], wiki: 'Manohar Joshi', span: 5,
  d: 'Manohar Joshi of the Shiv Sena becomes chief minister, at the head of Maharashtra’s first Sena–BJP government. In office until 1999, it gives the city a new official name, a flyover programme and the start of an expressway to Pune.',
  src: [WS('Manohar Joshi'), WS('Shiv Sena')],
  fx: [{ mark: [18.9277, 72.8270], label: 'Mantralaya' }, { mark: [19.0247, 72.8405], label: 'Shiv Sena Bhavan' }] },

{ date: '1995-10-20', t: 'DDLJ begins its run', k: 'people', at: [18.9712, 72.8221], wiki: 'Dilwale Dulhania Le Jayenge', span: 5,
  d: 'Aditya Chopra’s Dilwale Dulhania Le Jayenge is released, and Maratha Mandir keeps it on. It passes Sholay’s record in 2001 and 1,000 weeks in December 2014, survives a plan to end it in 2015, stops only for the 2020 lockdown, and is still shown daily.',
  src: [WS('Dilwale Dulhania Le Jayenge'), WS('Maratha Mandir')],
  fx: [{ mark: [18.9712, 72.8221], label: 'Maratha Mandir' }] },

{ date: '1995-11', t: 'Bombay becomes Mumbai', k: 'crown', major: 1, at: [18.9399, 72.8354], wiki: 'Mumbai', whole: 1,
  d: 'The Government of India makes Mumbai the city’s official English name, at the insistence of the Shiv Sena, which argues that “Bombay” echoes colonial rule. The corporation and the university follow, and in March 1996 Victoria Terminus becomes Chhatrapati Shivaji Terminus.',
  src: [WS('Mumbai'), WS('Chhatrapati Shivaji Terminus'), WS('Timeline of Mumbai')],
  fx: [{ mark: [18.9399, 72.8354], label: 'Victoria Terminus, renamed March 1996' }, { mark: [18.9277, 72.8270], label: 'Mantralaya' }] },

{ date: '1997-01-16', t: 'Datta Samant is shot', k: 'people', g: STRIKE, at: [19.1187, 72.9073], wiki: 'Dutta Samant', span: 9,
  d: 'The doctor who led the mill strike, later an independent member of the Lok Sabha, is shot dead by four gunmen outside his home at Powai at 11.10 am. Union workers gather in a long procession for his cremation.',
  src: [WS('Dutta Samant')],
  fx: [{ zone: [19.1187, 72.9073, 0.8], c: 'red', label: 'Powai' }, { zone: [19.0000, 72.8360, 2.2], c: 'white', label: 'Girangaon, the mill district' }] },

{ date: '1997-07-11', t: 'Firing at Ramabai Nagar', k: 'disaster', war: 1, at: [19.0741, 72.9196], wiki: '1997 Ramabai killings', nophoto: 1, span: 8,
  d: 'Residents of Ramabai Ambedkar Nagar, a Dalit colony at Ghatkopar, find a garland of footwear on a statue of Dr Ambedkar and protest. State Reserve Police fire for ten to fifteen minutes; ten people are killed and 26 injured.',
  src: [WS('1997 Ramabai killings')],
  fx: [{ zone: [19.0741, 72.9196, 0.4], c: 'red', label: 'Ramabai Ambedkar Nagar' }, { road: 'Eastern Express Highway', c: 'white', label: 'Eastern Express Highway' }] },

{ y: 1997.6, disp: '1997', t: 'A second Vashi bridge', k: 'road', at: [19.0612, 72.9716], wiki: 'Vashi Bridge', span: 12,
  d: 'A six-lane bridge of about 1,837 m, under construction since 1987, takes over from the failing 1973 bridge across Thane Creek (the same source also gives 1995). The old bridge still stands just to the north, closed to traffic.',
  src: [WS('Vashi Bridge'), ['The bridge on Thane Creek — L&T', 'https://www.lntecc.com/media/y2ranb23/the-bridge-on-thane-creek-an-article-in-the-indian-express.pdf']],
  fx: [{ road: 'New Vashi Bridge', c: 'gold', label: 'Second Thane Creek Bridge' }, { road: '^Vashi Bridge$', c: 'white', label: 'Bridge of 1973' }] },

{ date: '1998-01-01', t: 'An expressway to Pune', k: 'road', at: [19.0184, 73.1068], wiki: 'Mumbai–Pune Expressway', span: 26,
  d: 'Work orders go out for a six-lane toll expressway of 94.5 km from Kalamboli to Pune, handed to the state road corporation in March 1997. The first sections open in 2000 and the whole road in April 2002, at a cost of Rs 1,630 crore.',
  src: [WS('Mumbai–Pune Expressway'), WS('Maharashtra State Road Development Corporation')],
  fx: [{ mark: [19.0184, 73.1068], label: 'Kalamboli, start of the expressway' }, { road: 'Mumbai - Pune Expressway', c: 'gold', label: 'Mumbai–Pune Expressway' }, { road: 'Sion.Panvel Highway', c: 'white', label: 'Sion–Panvel Highway' }] },

{ date: '1998-01-26', t: 'The Konkan Railway opens', k: 'rail', at: [19.0695, 72.8920], lm: 'Lokmanya Tilak Terminus', wiki: 'Konkan Railway zone', span: 30,
  d: 'The coast line from Roha to Mangalore, built under E. Sreedharan, is opened throughout. From 1 May the Matsyagandha Express runs to Mangalore from Lokmanya Tilak Terminus at Kurla, by way of Panvel. The Harbour line itself reaches Panvel in June.',
  src: [WS('Konkan Railway zone'), WS('Harbour line (Mumbai Suburban Railway)')],
  fx: [{ rail: 1964, c: 'gold', label: 'Diva–Panvel: the way to the Konkan' }, { rail: 1966, c: 'gold', label: 'Panvel towards Roha' }, { rail: 1998, c: 'blue', label: 'Harbour line Belapur–Panvel, June 1998' },
       { mark: [19.0695, 72.8920], label: 'Lokmanya Tilak Terminus' }, { mark: [18.9894, 73.1175], label: 'Panvel' }] },

{ date: '1998-02-16', t: 'The Srikrishna report', k: 'civic', g: RIOTS, at: [18.9307, 72.8302], wiki: 'Srikrishna Commission', span: 5,
  d: 'Justice B. N. Srikrishna, appointed 25 January 1993, reports. Of the 900 dead, 575 were Muslims and 275 Hindus; 356 died in police firing. He holds the Shiv Sena largely responsible for the January phase and finds police bias. The Sena–BJP government rejects the findings.',
  src: [SRI, WS('Srikrishna Commission'), ['Memorandum of action taken on the report — Sabrang', 'https://sabrang.com/srikrish/atr.htm']],
  fx: [{ mark: [18.9307, 72.8302], label: 'Bombay High Court' }, { mark: [18.9277, 72.8270], label: 'Mantralaya' }] },

{ y: 1998.6, disp: '1998', t: 'Fifty flyovers', k: 'road', at: [19.0427, 72.8635], wiki: 'Maharashtra State Road Development Corporation', whole: 1,
  d: 'The state road corporation, set up on 9 July 1996, takes on a programme of about fifty flyovers on the city’s trunk roads. Counts of those planned vary from 50 to 55; MSRDC lists 37 completed. Tolls at five entry points begin in January 2000.',
  src: [WS('Maharashtra State Road Development Corporation'), ['Mumbai flyovers project — MSRDC', 'https://msrdc.in/Site/Common/ProjectListDetails.aspx?ID=73&MainId=18']],
  fx: [{ road: 'Eastern Express Highway', c: 'gold', label: 'Eastern Express Highway' }, { road: 'Western Express Highway', c: 'gold', label: 'Western Express Highway' },
       { road: 'Sion.Panvel Highway', c: 'gold', label: 'Sion–Panvel Highway' }, { mark: [19.0427, 72.8635], label: 'Sion' }] },

{ y: 1999.1, disp: '1999', t: 'The Airoli bridge', k: 'road', at: [19.1509, 72.9794], wiki: 'Airoli Bridge', span: 14,
  d: 'A second road bridge to Navi Mumbai opens across Thane Creek between Mulund and Airoli, built by Afcons between January 1994 and January 1999. It joins the Eastern Express Highway to the Thane–Belapur industrial belt and the city’s northern nodes.',
  src: [WS('Airoli Bridge')],
  fx: [{ road: 'Mulund.{1,3}Airoli', c: 'gold', label: 'Mulund–Airoli bridge and link road' }, { road: 'Thane Belapur Road', c: 'white', label: 'Thane–Belapur Road' }, { mark: [19.1583, 72.9967], label: 'Airoli' }, { mark: [19.1721, 72.9567], label: 'Mulund' }] },
];
})();
