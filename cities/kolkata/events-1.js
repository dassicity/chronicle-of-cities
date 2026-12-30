/* Kolkata junctions, c. 1495 – 1799. Coordinates are [lat, lon].
   k = icon kind · at = site · lm = landmark label left on the map afterwards · wiki = Wikipedia article (photo + source)
   fx = diagram: arrow / path / zone [lat, lon, radius km] / mark / poly / road · war = firelight · major = large tick
   Village sites, the old fort outline, army routes and the Maratha Ditch are drawn from written descriptions: approximate. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const B = t => 'https://en.banglapedia.org/index.php/' + t;
const OLD_FORT = [22.5740, 88.3478], LAL_DIGHI = [22.5720, 88.3491], NEW_FORT = [22.5560, 88.3385];
const SUTANUTI = [22.5960, 88.3580], KALIGHAT = [22.5202, 88.3421], PERRIN = [22.6050, 88.3656];
const FORT_POLY = [[22.5752, 88.3468], [22.5752, 88.3486], [22.5722, 88.3488], [22.5722, 88.3470]];
// Hooghly centre line, north edge of the map down to Budge Budge (from the OSM river geometry)
const RIVER_N = [[22.7850, 88.3355], [22.7647, 88.3395], [22.7426, 88.3613], [22.6926, 88.3636], [22.6533, 88.3534], [22.6184, 88.3651], [22.5965, 88.3505], [22.5792, 88.3452]];
const RIVER_S = [[22.5722, 88.3412], [22.5547, 88.3241], [22.5497, 88.3130], [22.5495, 88.3047], [22.5548, 88.2764], [22.5615, 88.2481], [22.5577, 88.2370], [22.5469, 88.2341], [22.5293, 88.2422], [22.5200, 88.2311], [22.5177, 88.2111], [22.5070, 88.1947], [22.4830, 88.1703]];
// Maratha Ditch, following today's Circular Road (Bagbazar – Shyambazar – Sealdah)
const DITCH = [[22.6045, 88.3632], [22.6050, 88.3690], [22.6018, 88.3736], [22.5941, 88.3754], [22.5806, 88.3741], [22.5766, 88.3735], [22.5701, 88.3709], [22.5651, 88.3684]];
const DITCH_PLAN = [[22.5651, 88.3684], [22.5467, 88.3615], [22.5411, 88.3590], [22.5416, 88.3472], [22.5406, 88.3347], [22.5480, 88.3262]];
const TOLLY = [[22.5506, 88.3247], [22.5396, 88.3334], [22.5305, 88.3415], [22.5107, 88.3401], [22.4948, 88.3411], [22.4837, 88.3441], [22.4698, 88.3680], [22.4654, 88.3849]];
const CIRCULAR = 'Acharya Prafulla Chandra|Acharya Jagadish Chandra Bose Road|AJC Bose Road';
const SIEGE = 'Siege of Calcutta, 1756', CLIVE = 'Clive retakes Calcutta, 1757';

window.EVENTS1 = [
{ y: 1495, disp: 'c. 1495', t: 'A poem names Kalikata', k: 'temple', major: 1, at: KALIGHAT, lm: 'Kalighat', wiki: 'Kalighat Temple', span: 16,
  d: 'Bipradas Pipilai’s Manasa Vijay, dated 1495–96, sends the merchant Chand Sadagar down the river past Chitpur, Kalikata and the Kali shrine at Kalighat. It is the earliest text usually cited for these places; some scholars think the lines were added later.',
  src: [['Bipradas Pipilai — Wikipedia', W('Bipradas_Pipilai')], ['Bipradas Pipilai — Banglapedia', B('Bipradas_Pipilai')], ['Kalighat Temple — Wikipedia', W('Kalighat_Temple')]],
  fx: [{ arrow: [[22.7426, 88.3613], [22.6926, 88.3636], [22.6533, 88.3534], [22.6184, 88.3651], [22.5850, 88.3480], [22.5547, 88.3241], [22.5506, 88.3247], [22.5396, 88.3334], [22.5305, 88.3415], KALIGHAT], c: 'gold', label: 'The poem’s voyage, down the old channel (Adi Ganga)' },
       { mark: [22.6162, 88.3711], label: 'Chitpur' }, { mark: LAL_DIGHI, label: 'Kalikata' }, { zone: [22.5202, 88.3421, 0.5], c: 'gold', label: 'Kalighat shrine' }] },

{ y: 1580, disp: 'c. 1530–80', t: 'Trade shifts down the river', k: 'water', at: [22.5620, 88.3050], wiki: 'Saptagram', span: 30,
  d: 'The Saraswati silts up and the old port of Saptagram, north of this map, declines. Portuguese ships anchor at Betor on the Howrah bank from about 1530. Sheth and Basak merchant families leave Saptagram and settle at Gobindapur and the Sutanuti yarn market.',
  src: [['Saptagram — Wikipedia', W('Saptagram')], ['Gobindapur — Wikipedia', W('Gobindapur,_Kolkata')], ['Satgaon — Banglapedia', B('Satgaon')], ['The Portuguese — Banglapedia', B('Portuguese,_The')]],
  fx: [{ arrow: RIVER_N.concat([[22.5722, 88.3412], [22.5600, 88.3340]]), c: 'gold', label: 'Merchants move down from Saptagram (off the map, north)' },
       { zone: [22.5620, 88.3050, 1.2], c: 'blue', label: 'Betor anchorage (about here)' },
       { zone: [22.5560, 88.3385, 0.7], c: 'green', label: 'Gobindapur' }, { zone: [22.5960, 88.3580, 0.7], c: 'green', label: 'Sutanuti market' }] },

{ y: 1596, disp: 'c. 1596', t: 'The Ain-i-Akbari lists “Kalkata”', k: 'crown', at: LAL_DIGHI, wiki: 'Ain-i-Akbari', span: 12,
  d: 'Abul Fazl’s survey of Akbar’s empire records Kalkata as a revenue unit of the sarkar of Satgaon in Mughal Bengal. It is the first official record of the name. Sources date the entry between about 1590 and 1596.',
  src: [['Kalikata — Wikipedia', W('Kalikata')], ['Gobindapur — Wikipedia', W('Gobindapur,_Kolkata')], ['Satgaon — Banglapedia', B('Satgaon')]],
  fx: [{ zone: [22.5720, 88.3491, 1.0], c: 'gold', label: 'Kalkata, sarkar Satgaon' },
       { arrow: [[22.7850, 88.3355], [22.7426, 88.3613], [22.6533, 88.3534], [22.5900, 88.3520]], c: 'white', label: 'Governed from Satgaon, to the north' }] },

{ date: '1686-12-20', t: 'Charnock’s first landing', k: 'people', at: SUTANUTI, wiki: 'Job Charnock', span: 30,
  d: 'Driven out of Hugli during the Company’s war with the Mughals, Job Charnock drops 27 miles downriver to Sutanuti. He is forced on to Hijli in February 1687, returns later that year, and is evacuated to Madras in November 1688.',
  src: [['Job Charnock — Wikipedia', W('Job_Charnock')], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')], ['Charnock, Job — Banglapedia', B('Charnock,_Job')]],
  fx: [{ arrow: RIVER_N.slice(0, 6).concat([[22.6000, 88.3545]]), c: 'blue', label: 'Retreat from Hugli, December 1686' },
       { zone: [22.5960, 88.3580, 0.6], c: 'gold', label: 'Sutanuti' },
       { arrow: [[22.5900, 88.3480]].concat(RIVER_S.slice(0, 8)), c: 'white', label: 'To Hijli, February 1687' }] },

{ date: '1690-08-24', t: 'Charnock returns to Sutanuti', k: 'people', major: 1, at: SUTANUTI, lm: 'Sutanuti', until: 1800, wiki: 'Sutanuti', span: 30,
  d: 'With Mughal leave to trade again, Charnock lands at Sutanuti with about 30 soldiers and sets up the Company’s Bengal headquarters. The date is kept as Calcutta’s founding, though the High Court ruled in 2003 that he was not the city’s sole founder.',
  src: [['Job Charnock — Wikipedia', W('Job_Charnock')], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')], ['Charnock, Job — Banglapedia', B('Charnock,_Job')]],
  fx: [{ arrow: [[22.4780, 88.1650]].concat(RIVER_S.slice().reverse(), [[22.5900, 88.3480], [22.5965, 88.3530]]), c: 'blue', label: 'Up the river from Madras' },
       { zone: [22.5960, 88.3580, 0.6], c: 'gold', label: 'Sutanuti' }, { zone: [22.5720, 88.3491, 0.6], c: 'green', label: 'Kalikata' }, { zone: [22.5560, 88.3385, 0.6], c: 'green', label: 'Gobindapur' }] },

{ date: '1696', t: 'The first Fort William', k: 'fort', at: OLD_FORT, lm: 'Old Fort William', until: 1758, wiki: 'Fort William, West Bengal', span: 4,
  d: 'A revolt by the zamindar Sobha Singh lets the English claim a need to defend themselves, and they start a brick fort on the river at Kalikata. It is named for William III in 1700; the factory house inside is finished in 1706.',
  src: [['Fort William — Wikipedia', W('Fort_William,_West_Bengal')], ['Fort William — Banglapedia', B('Fort_William')], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')]],
  fx: [{ poly: FORT_POLY, c: 'red', label: 'Old fort, where the General Post Office stands (approximate)' },
       { mark: LAL_DIGHI, label: 'Lal Dighi, the great tank' }] },

{ date: '1698-11-10', t: 'Three villages bought', k: 'crown', major: 1, at: LAL_DIGHI, wiki: 'Kalikata', span: 16,
  d: 'With the consent of the Mughal prince Azim-us-Shan, the Company buys the zamindari rights of Sutanuti, Kalikata and Gobindapur from the Sabarna Roy Choudhury family for Rs 1,300. Some sources date the deed 9 November. The English are now landlords here.',
  src: [['Sabarna Roy Choudhury — Wikipedia', W('Sabarna_Roy_Choudhury')], ['Kalikata — Wikipedia', W('Kalikata')], ['Calcutta — Banglapedia', B('Calcutta')]],
  fx: [{ zone: [22.5960, 88.3580, 0.8], c: 'gold', label: 'Sutanuti' }, { zone: [22.5720, 88.3491, 0.8], c: 'gold', label: 'Kalikata' }, { zone: [22.5560, 88.3385, 0.8], c: 'gold', label: 'Gobindapur' },
       { mark: [22.4792, 88.3118], label: 'Barisha: the Sabarna family moves here' }] },

{ date: '1709-06-05', t: 'St Anne’s Church consecrated', k: 'temple', at: [22.5737, 88.3490], wiki: 'B. B. D. Bagh', span: 3,
  d: 'The settlement’s first Anglican church opens just outside the fort’s east wall. Its steeple falls in the storm of 1737 and the building is wrecked in the siege of 1756. The Writers’ Building later takes its site.',
  src: [['Writers’ Building — Wikipedia', W("Writers'_Building")], ['Saint Anne Church, c. 1730 — Purono Kolkata', 'https://puronokolkata.com/2014/03/11/saint-anne-church-old-fort-william-calcutta-c1830/'], ['Calcutta: Past and Present, ch. 4 — Wikisource', 'https://en.wikisource.org/wiki/Calcutta:_Past_and_Present/Chapter_4']],
  fx: [{ mark: [22.5737, 88.3490], label: 'St Anne’s (site)' }, { poly: FORT_POLY, c: 'red', label: 'Old Fort William (approximate)' }] },

{ date: '1717', t: 'Farrukhsiyar’s farman', k: 'crown', at: OLD_FORT, wiki: 'Farrukhsiyar', span: 14,
  d: 'A Company embassy to Delhi wins an imperial order: trade in Bengal free of customs for Rs 3,000 a year, and the right to rent 38 more villages around Calcutta. The Nawab Murshid Quli Khan blocks the villages; the tax privilege becomes a lasting quarrel.',
  src: [['Farrukh Siyar’s Farman — Banglapedia', B('Farrukh_Siyar%E2%80%99s_Farman')], ['Dihi Panchannagram — Wikipedia', W('Dihi_Panchannagram')]],
  fx: [{ zone: [22.5740, 88.3600, 4.5], c: 'gold', label: '33 villages sought on this bank (approximate ring)' },
       { zone: [22.5850, 88.3250, 1.5], c: 'orange', label: '5 villages sought on the Howrah bank' },
       { zone: [22.5740, 88.3490, 1.3], c: 'green', label: 'The Company’s town in 1717' }] },

{ date: '1724', t: 'The Armenian church', k: 'temple', at: [22.5796, 88.3514], lm: 'Armenian Church', wiki: 'Armenian Church of the Holy Nazareth', span: 3,
  d: 'Aga Nazar builds the Church of Holy Nazareth on the Armenian burial ground, replacing an earlier wooden chapel. Armenian merchants traded here before the English; a tombstone in the yard is dated 1630, though that reading is debated.',
  src: [['Armenian Church of the Holy Nazareth — Wikipedia', W('Armenian_Church_of_the_Holy_Nazareth')], ['The Armenians — Banglapedia', B('Armenians,_The')]],
  fx: [{ mark: [22.5796, 88.3514], label: 'Holy Nazareth church' }, { zone: [22.5800, 88.3520, 0.35], c: 'purple', label: 'Armenian quarter' }] },

{ date: '1727', t: 'A mayor and a court', k: 'civic', at: [22.5731, 88.3509], wiki: "Mayor's Court (India)", span: 3,
  d: 'Under a royal charter of 1726, Calcutta gets a corporation of a mayor and nine aldermen in 1727. They collect ground rents, repair roads and drains, and sit as the Mayor’s Court, the Company’s highest court here until 1774.',
  src: [['Mayor’s Court — Banglapedia', B('Mayor%E2%80%99s_Court')], ['Calcutta Corporation — Banglapedia', B('Calcutta_Corporation')], ["Mayor's Court (India) — Wikipedia", W("Mayor's_Court_(India)")]],
  fx: [{ mark: [22.5731, 88.3509], label: 'Old Court House site (where St Andrew’s Church stands)' }, { zone: [22.5740, 88.3490, 1.2], c: 'gold', label: 'The town under the corporation' }] },

{ date: '1737-10-11', t: 'The great cyclone', k: 'disaster', at: OLD_FORT, wiki: '1737 Calcutta cyclone', whole: 1,
  d: 'A cyclone and storm surge come up the Hooghly, sinking most ships in the river and flattening thatched houses. The Company’s own report gives about 3,000 dead in the town. The often-quoted 300,000, and a supposed earthquake, are doubted.',
  src: [['1737 Calcutta cyclone — Wikipedia', W('1737_Calcutta_cyclone')], ['The 1737 Calcutta earthquake and cyclone evaluated — R. Bilham, BSSA 1994', 'https://cires.colorado.edu/~bilham/gif_images/1737Calcutta.pdf']],
  fx: [{ arrow: [[22.4100, 88.3000], [22.4600, 88.3150], [22.5200, 88.3300], [22.5700, 88.3450]], c: 'blue', label: 'Storm and surge from the Bay of Bengal' },
       { zone: [22.5740, 88.3490, 2.0], c: 'red', label: 'The town: thatched houses destroyed' }] },

{ date: '1742', t: 'The Maratha Ditch', k: 'fort', at: [22.6018, 88.3736], lm: 'Maratha Ditch', until: 1799, wiki: 'Maratha Ditch', span: 9,
  d: 'As Maratha cavalry, the Bargis, raid western Bengal, the townspeople dig a moat round the landward side with the Nawab’s leave. About three miles are dug, in 1742–43, before the danger passes. The ditch becomes the town’s boundary.',
  src: [['Maratha Ditch — Wikipedia', W('Maratha_Ditch')], ['Maratha Raids — Banglapedia', B('Maratha_Raids')], ['AJC Bose Road & APC Road — Wikipedia', W('AJC_Bose_Road_%26_APC_Road')]],
  fx: [{ path: DITCH, c: 'blue', label: 'Ditch as dug, Bagbazar to about Sealdah (approximate)' },
       { path: DITCH_PLAN, c: 'blue', dash: 1, label: 'Planned line to the river, never dug' },
       { arrow: [[22.6000, 88.2000], [22.6000, 88.2600], [22.5950, 88.3100]], c: 'red', label: 'Bargi raids west of the river' },
       { mark: PERRIN, label: 'Perrin’s Point' }] },

{ date: '1756-06-13', t: 'The Nawab marches on Calcutta', k: 'battle', g: SIEGE, war: 1, at: [22.6524, 88.3772], wiki: 'Siraj-ud-Daulah', span: 30,
  d: 'Angered by new fortifications and by the shelter given to a fugitive, Nawab Siraj ud-Daulah takes the Company’s Cossimbazar factory and marches south with 30,000 to 50,000 men. By 13 June his advance guard is a day’s march from Calcutta.',
  src: [['Siege of Calcutta — Wikipedia', W('Siege_of_Calcutta')], ['Sirajuddaula — Banglapedia', B('Sirajuddaula')]],
  fx: [{ arrow: [[22.8000, 88.3750], [22.7608, 88.3690], [22.6524, 88.3772], [22.6120, 88.3771], [22.6065, 88.3680]], c: 'red', label: 'Siraj ud-Daulah’s army from Murshidabad' },
       { path: DITCH, c: 'blue', label: 'Maratha Ditch' }, { poly: FORT_POLY, c: 'gold', label: 'Fort William' }] },

{ date: '1756-06-16', t: 'Fight at Perrin’s Redoubt', k: 'battle', g: SIEGE, war: 1, at: PERRIN, wiki: 'Bagbazar', span: 8,
  d: 'The Nawab’s advance guard attacks the small redoubt where the Maratha Ditch meets the river at Bagbazar and is beaten off. The army then moves round to the east and crosses the ditch near Sealdah, with hard fighting, to enter the town.',
  src: [['Bagbazar — Wikipedia', W('Bagbazar')], ['Sealdah — Wikipedia', W('Sealdah')], ['The Siege of Calcutta — Live History India', 'https://livehistoryindia.com/story/cover-story/the-siege-of-calcutta']],
  fx: [{ arrow: [[22.6162, 88.3711], [22.6090, 88.3670], PERRIN], c: 'red', label: 'Attack on the redoubt, 16 June' },
       { mark: PERRIN, label: 'Perrin’s Redoubt' },
       { arrow: [[22.6120, 88.3771], [22.5940, 88.3790], [22.5750, 88.3765], [22.5680, 88.3711], [22.5727, 88.3600], [22.5727, 88.3515]], c: 'orange', label: 'Round the ditch and in from Sealdah, 17–18 June (approximate)' },
       { path: DITCH, c: 'blue', label: 'Maratha Ditch' }] },

{ date: '1756-06-20', t: 'Fort William falls', k: 'battle', g: SIEGE, war: 1, major: 1, at: OLD_FORT, wiki: 'Siege of Calcutta', span: 5,
  d: 'The decayed fort cannot be held. Governor Roger Drake and most of the council escape to the ships on 19 June; John Zephaniah Holwell, left in command, surrenders the next day. The English town round the fort is sacked.',
  src: [['Siege of Calcutta — Wikipedia', W('Siege_of_Calcutta')], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')], ['Alinagar Treaty — Banglapedia', B('Alinagar_Treaty')]],
  fx: [{ poly: FORT_POLY, c: 'red', label: 'Fort William, taken 20 June' },
       { arrow: [[22.5727, 88.3560], [22.5727, 88.3515], [22.5736, 88.3492]], c: 'red', label: 'Assault from the east' },
       { arrow: [[22.5660, 88.3480], [22.5700, 88.3478], [22.5722, 88.3478]], c: 'red', label: 'Assault on the south wall' },
       { arrow: [[22.5740, 88.3462], [22.5630, 88.3330], [22.5547, 88.3241], [22.5497, 88.3130]], c: 'white', label: 'Drake and others escape downriver, 19 June' }] },

{ date: '1756-06-21', t: 'The Black Hole', k: 'people', g: SIEGE, war: 1, at: [22.5734, 88.3480], wiki: 'Black Hole of Calcutta', span: 3,
  d: 'On the night of 20–21 June, prisoners are shut in the fort’s small guardroom cell and many die. Holwell claimed 123 dead of 146; historians put the numbers far lower, one estimate being 64 held and 21 survivors.',
  src: [['Black Hole of Calcutta — Wikipedia', W('Black_Hole_of_Calcutta')], ['Black Hole Incident — Banglapedia', B('Black_Hole_Incident')]],
  fx: [{ mark: [22.5734, 88.3480], label: 'Guardroom cell, old fort (site)' }, { poly: FORT_POLY, c: 'red', label: 'Old Fort William (approximate)' },
       { mark: [22.5699, 88.3459], label: 'Memorial, now at St John’s Church' }] },

{ date: '1756-07', t: 'Alinagar; the English at Fulta', k: 'crown', g: SIEGE, war: 1, at: LAL_DIGHI, wiki: 'Alivardi Khan', span: 30,
  d: 'Siraj renames the town Alinagar after his grandfather Alivardi Khan, leaves Manikchand to govern it and returns to Murshidabad. The English refugees wait at Fulta, some 30 miles downriver and off this map, for help from Madras.',
  src: [['Kalikata — Wikipedia', W('Kalikata')], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')], ['Alinagar Treaty — Banglapedia', B('Alinagar_Treaty')]],
  fx: [{ zone: [22.5740, 88.3500, 1.6], c: 'green', label: 'Alinagar' },
       { arrow: [[22.5740, 88.3462]].concat(RIVER_S), c: 'white', label: 'English refugees to Fulta (off the map)' },
       { arrow: [[22.6065, 88.3680], [22.6524, 88.3772], [22.7608, 88.3690], [22.7850, 88.3700]], c: 'red', label: 'The Nawab returns to Murshidabad' }] },

{ date: '1756-12-29', t: 'The fleet takes Budge Budge', k: 'battle', g: CLIVE, war: 1, at: [22.4737, 88.1739], wiki: 'Charles Watson (Royal Navy officer)', span: 30,
  d: 'Admiral Watson’s squadron from Madras, carrying Robert Clive with 900 Europeans and 1,500 sepoys, joins the refugees at Fulta on 15 December. On 29 December it drives the Nawab’s garrison from the river fort at Budge Budge.',
  src: [['Battle of Plassey — Wikipedia', W('Battle_of_Plassey')], ['Budge Budge — Wikipedia', W('Budge_Budge')], ['Palashi, The Battle of — Banglapedia', B('Palashi,_The_Battle_of')]],
  fx: [{ arrow: [[22.4790, 88.1500], [22.4830, 88.1703], [22.4745, 88.1745]], c: 'blue', label: 'Watson and Clive upriver from Fulta (off the map)' },
       { mark: [22.4737, 88.1739], label: 'Budge Budge fort' }] },

{ date: '1757-01-02', t: 'Calcutta retaken', k: 'battle', g: CLIVE, war: 1, at: OLD_FORT, wiki: 'Robert Clive', span: 30,
  d: 'The warships come up to Fort William while Clive’s troops march along the bank. The Nawab’s garrison of about 500 gives up after little resistance, and the Company is back in its ruined town. A week later the English sack Hugli.',
  src: [['Battle of Plassey — Wikipedia', W('Battle_of_Plassey')], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')], ['Palashi, The Battle of — Banglapedia', B('Palashi,_The_Battle_of')]],
  fx: [{ arrow: [[22.4790, 88.1560]].concat(RIVER_S.slice().reverse()), c: 'blue', label: 'Fleet and troops from Budge Budge' },
       { poly: FORT_POLY, c: 'gold', label: 'Fort William, retaken 2 January' }] },

{ date: '1757-02-05', t: 'Dawn attack; Treaty of Alinagar', k: 'battle', g: CLIVE, war: 1, at: [22.5900, 88.3760], wiki: 'Treaty of Alinagar', span: 9,
  d: 'Siraj returns and camps beyond the Maratha Ditch. Clive marches through the camp in fog at dawn on 5 February (some accounts say 4 February). On 9 February the Nawab restores the Company’s privileges and lets it fortify and coin money.',
  src: [['Battle of Plassey — Wikipedia', W('Battle_of_Plassey')], ['Treaty of Alinagar — Wikipedia', W('Treaty_of_Alinagar')], ['Alinagar Treaty — Banglapedia', B('Alinagar_Treaty')]],
  fx: [{ zone: [22.5900, 88.3790, 1.1], c: 'red', label: 'Nawab’s camp, east of the ditch (approximate)' },
       { arrow: [[22.6120, 88.3680], [22.5990, 88.3760], [22.5880, 88.3765], [22.5750, 88.3740], [22.5727, 88.3600], [22.5735, 88.3495]], c: 'blue', label: 'Clive’s column, 5 February (approximate)' },
       { path: DITCH, c: 'blue', label: 'Maratha Ditch' }] },

{ date: '1757-03-23', t: 'French Chandernagore taken', k: 'battle', g: CLIVE, war: 1, at: [22.7820, 88.3285], wiki: 'Battle of Chandannagar', span: 30,
  d: 'With Britain and France at war, Clive besieges the French settlement of Chandernagore, 20 miles upriver and off this map, from 14 March. Watson’s ships force the channel and the fort surrenders on 23 March. The Company’s European rival in Bengal is gone.',
  src: [['Battle of Chandannagar — Wikipedia', W('Battle_of_Chandannagar')], ['Battle of Plassey — Wikipedia', W('Battle_of_Plassey')]],
  fx: [{ arrow: [[22.5760, 88.3450]].concat(RIVER_N.slice().reverse()), c: 'blue', label: 'Clive and Watson to Chandernagore (off the map, north)' },
       { poly: FORT_POLY, c: 'gold', label: 'Fort William' }] },

{ date: '1757-06-23', t: 'Plassey', k: 'battle', g: CLIVE, war: 1, major: 1, at: OLD_FORT, wiki: 'Battle of Plassey', span: 30,
  d: 'At Plassey, about 140 km north and off this map, Clive defeats Siraj ud-Daulah after the commander Mir Jafar holds his troops back. Mir Jafar becomes Nawab on the Company’s terms. Calcutta is now the seat of real power in Bengal.',
  src: [['Battle of Plassey — Wikipedia', W('Battle_of_Plassey')], ['Palashi, The Battle of — Banglapedia', B('Palashi,_The_Battle_of')], ['Battle of Plassey — National Army Museum', 'https://www.nam.ac.uk/explore/battle-plassey']],
  fx: [{ arrow: [[22.5760, 88.3450]].concat(RIVER_N.slice().reverse()), c: 'red', label: 'Clive’s army north to Plassey (off the map)' },
       { zone: [22.5740, 88.3500, 1.6], c: 'gold', label: 'Calcutta' }] },

{ date: '1758', t: 'A new fort; the Maidan', k: 'fort', major: 1, at: NEW_FORT, lm: 'Fort William', wiki: 'Gobindapur, Kolkata', span: 8,
  d: 'Gobindapur village is cleared for a new star-shaped Fort William; its people are moved to Taltala, Kumartuli and Shobhabazar, paid from Mir Jafar’s compensation money. The jungle around is cut for a field of fire, the Maidan. It is finished in 1781 (some say 1773).',
  src: [['Gobindapur — Wikipedia', W('Gobindapur,_Kolkata')], ['Fort William — Wikipedia', W('Fort_William,_West_Bengal')], ['Maidan — Wikipedia', W('Maidan_(Kolkata)')], ['Fort William — Banglapedia', B('Fort_William')]],
  fx: [{ zone: [22.5560, 88.3385, 0.65], c: 'red', label: 'New Fort William, on Gobindapur' },
       { zone: [22.5530, 88.3460, 1.5], c: 'green', label: 'Maidan, cleared ground' },
       { arrow: [[22.5600, 88.3400], [22.5780, 88.3560], [22.5961, 88.3653]], c: 'white', label: 'Villagers resettled in the north' },
       { mark: [22.6000, 88.3614], label: 'Kumartuli' }, { mark: [22.5961, 88.3653], label: 'Shobhabazar' }] },

{ date: '1765-08-16', t: 'The diwani of Bengal', k: 'crown', at: OLD_FORT, wiki: 'Treaty of Allahabad', span: 30,
  d: 'By the Treaty of Allahabad the Mughal emperor Shah Alam II makes the Company diwan, the revenue collector, of Bengal, Bihar and Orissa. A trading company based in Calcutta now takes the taxes of a province of millions.',
  src: [['Treaty of Allahabad — Wikipedia', W('Treaty_of_Allahabad')], ['Diwani — Banglapedia', B('Diwani')]],
  fx: [{ arrow: RIVER_N, c: 'gold', label: 'Bengal’s land revenue now flows to the Company' },
       { zone: [22.5740, 88.3500, 1.6], c: 'gold', label: 'Calcutta' }] },

{ date: '1767', t: 'Park Street cemetery', k: 'people', at: [22.5464, 88.3603], lm: 'Park Street Cemetery', wiki: 'South Park Street Cemetery', span: 5,
  d: 'A new burial ground is opened on the edge of town, with a road built out to it, Burial Ground Road. The road is later renamed Park Street after Sir Elijah Impey’s deer park, and becomes the spine of the European quarter.',
  src: [['South Park Street Cemetery — Wikipedia', W('South_Park_Street_Cemetery')]],
  fx: [{ road: 'Park Street', c: 'gold', label: 'Burial Ground Road (Park Street)' }, { zone: [22.5464, 88.3603, 0.2], c: 'white', label: 'Burial ground' }] },

{ date: '1770', t: 'The great Bengal famine', k: 'disaster', at: OLD_FORT, wiki: 'Great Bengal famine of 1770', whole: 1,
  d: 'After the rains fail in 1769, famine kills a very large part of Bengal’s people; the Company’s estimate in 1770 was about a third, up to ten million, a figure modern historians question. Rice is doled out in Calcutta to about 3,000 people a day.',
  src: [['Great Bengal famine of 1770 — Wikipedia', W('Great_Bengal_famine_of_1770')], ['Famine — Banglapedia', B('Famine')]],
  fx: [{ zone: [22.6000, 88.3650, 20], c: 'red', label: 'Famine across all of Bengal' }, { mark: OLD_FORT, label: 'Calcutta: rice distribution' }] },

{ date: '1772', t: 'Capital of British Bengal', k: 'crown', major: 1, at: OLD_FORT, wiki: 'Warren Hastings', span: 30,
  d: 'Warren Hastings becomes governor and moves the treasury and revenue offices from Murshidabad to Calcutta. The Regulating Act of 1773 makes him Governor-General over Madras and Bombay as well, so Calcutta is the capital of British India until 1911.',
  src: [['Warren Hastings — Wikipedia', W('Warren_Hastings')], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')], ['Hastings, Warren — Banglapedia', B('Hastings,_Warren')], ['Regulating Act, 1773 — Banglapedia', B('Regulating_Act,_1773')]],
  fx: [{ arrow: RIVER_N, c: 'gold', label: 'Treasury and revenue offices moved from Murshidabad' },
       { zone: [22.5740, 88.3500, 1.8], c: 'gold', label: 'Calcutta, seat of government' }] },

{ date: '1772', t: 'Barrackpore cantonment', k: 'fort', at: [22.7600, 88.3700], lm: 'Barrackpore cantonment', wiki: 'Barrackpore', span: 34,
  d: 'The Company builds barracks for its Bengal army on the river about 20 km north of the town. Barrackpore is usually called the first cantonment in India; another account dates the station to 1765.',
  src: [['Barrackpore — Wikipedia', W('Barrackpore')], ['Barrackpur Cantonment — Wikipedia', W('Barrackpur_Cantonment')]],
  fx: [{ zone: [22.7600, 88.3700, 1.5], c: 'red', label: 'Barrackpore cantonment' }, { mark: NEW_FORT, label: 'Fort William' }] },

{ date: '1774', t: 'The Supreme Court', k: 'civic', at: [22.5687, 88.3435], wiki: 'Supreme Court of Judicature at Fort William', span: 4,
  d: 'A royal court with a chief justice, Sir Elijah Impey, and three judges replaces the Mayor’s Court under the Regulating Act. It quarrels with Hastings’s council over its reach until 1781, and is succeeded by the High Court in 1862.',
  src: [['Supreme Court of Judicature at Fort William — Wikipedia', W('Supreme_Court_of_Judicature_at_Fort_William')], ['Supreme Court of Judicature — Banglapedia', B('Supreme_Court_of_Judicature')]],
  fx: [{ mark: [22.5687, 88.3435], label: 'Court house on the Esplanade (High Court site, approximate)' }, { mark: [22.5731, 88.3509], label: 'Old Court House of the Mayor’s Court' }] },

{ date: '1777', t: 'Tolly’s Nullah opens', k: 'water', at: [22.5305, 88.3415], lm: 'Tolly’s Nullah', wiki: 'Adi Ganga', span: 14,
  d: 'Colonel William Tolly re-digs the silted Adi Ganga at his own cost in 1775–76 and opens it to boats in 1777, linking the port with the rivers of eastern Bengal. He collects the tolls; his market gives Tollygunge its name.',
  src: [['William Tolly — Wikipedia', W('William_Tolly')], ['Adi Ganga — Wikipedia', W('Adi_Ganga')]],
  fx: [{ path: TOLLY, c: 'blue', label: 'Tolly’s Nullah, continuing east off the old channel' },
       { mark: [22.4986, 88.3454], label: 'Tolly’s market (Tollygunge)' }, { mark: KALIGHAT, label: 'Kalighat' }] },

{ date: '1777', t: 'Writers’ Building begun', k: 'civic', at: [22.5737, 88.3496], lm: 'Writers’ Building', wiki: "Writers' Building", span: 3,
  d: 'Thomas Lyon builds a long block for the Company’s junior clerks, the “writers”, on the site of the ruined St Anne’s Church, finishing in 1780. Some sources give 1776. It becomes the seat of Bengal’s government.',
  src: [["Writers' Building — Wikipedia", W("Writers'_Building")], ['Writers’ Building — Banglapedia', B('Writers%E2%80%99_Building')]],
  fx: [{ zone: [22.5737, 88.3496, 0.15], c: 'gold', label: 'Writers’ Building' }, { mark: LAL_DIGHI, label: 'Lal Dighi (Tank Square)' }] },

{ date: '1780-01-29', t: 'Hicky’s Bengal Gazette', k: 'civic', at: [22.5732, 88.3523], wiki: "Hicky's Bengal Gazette", span: 3,
  d: 'James Augustus Hicky prints the first newspaper in India, a weekly, from Radha Bazar. It attacks Warren Hastings and others; Hicky is jailed, and the paper ends on 30 March 1782 when the Supreme Court orders its types seized.',
  src: [["Hicky's Bengal Gazette — Wikipedia", W("Hicky's_Bengal_Gazette")], ['History of Kolkata — Wikipedia', W('History_of_Kolkata')]],
  fx: [{ mark: [22.5732, 88.3523], label: 'Hicky’s press, Radha Bazar (street; exact house not marked)' }] },

{ date: '1784-01-15', t: 'The Asiatic Society', k: 'edu', at: [22.5687, 88.3435], wiki: 'The Asiatic Society', span: 5,
  d: 'Sir William Jones, a Supreme Court judge, gathers 30 British residents in the court’s grand jury room and founds a society to study Asia’s history, languages and nature. It moves to its own building on Park Street in 1808.',
  src: [['The Asiatic Society — Wikipedia', W('The_Asiatic_Society')], ['Asiatic Society — Banglapedia', B('Asiatic_Society')]],
  fx: [{ mark: [22.5687, 88.3435], label: 'Supreme Court, first meeting (approximate)' }, { mark: [22.5549, 88.3511], label: 'Park Street building, from 1808' }] },

{ date: '1787', t: 'St John’s Church', k: 'temple', at: [22.5699, 88.3459], lm: 'St John’s Church', wiki: "St. John's Church, Kolkata", span: 3,
  d: 'Begun in 1784 on land given by Raja Nabakrishna Deb and paid for partly by a lottery, St John’s is finished in 1787 and is the Anglican cathedral until 1847. Job Charnock’s mausoleum of 1695 stands in its churchyard.',
  src: [["St. John's Church, Kolkata — Wikipedia", W("St._John's_Church,_Kolkata")], ['Job Charnock — Wikipedia', W('Job_Charnock')]],
  fx: [{ mark: [22.5699, 88.3459], label: 'St John’s Church and Charnock’s tomb' }] },

{ date: '1787', t: 'The Botanic Garden', k: 'park', at: [22.5582, 88.2892], lm: 'Botanic Garden', wiki: 'Acharya Jagadish Chandra Bose Indian Botanic Garden', span: 12,
  d: 'On Colonel Robert Kyd’s proposal of June 1786, the Company lays out a garden at Shibpur, across the river, to trial spices, teak, cotton and other useful plants. Sources give the founding as 1786 or 1787.',
  src: [['Indian Botanic Garden — Wikipedia', W('Acharya_Jagadish_Chandra_Bose_Indian_Botanic_Garden')], ['Calcutta Botanic Garden — Banglapedia', B('Calcutta_Botanic_Garden')]],
  fx: [{ zone: [22.5582, 88.2892, 0.8], c: 'green', label: 'Company’s Botanic Garden, Shibpur' }, { mark: NEW_FORT, label: 'Fort William' }] },

{ date: '1793', t: 'The Permanent Settlement', k: 'crown', at: [22.5673, 88.3474], wiki: 'Permanent Settlement', span: 9,
  d: 'Lord Cornwallis fixes for ever the land revenue that Bengal’s zamindars owe the Company and makes their estates saleable property. Landed families gather in Calcutta, building mansions in the Indian town north of the old fort.',
  src: [['Permanent Settlement — Wikipedia', W('Permanent_Settlement')], ['Permanent Settlement, The — Banglapedia', B('Permanent_Settlement,_The')], ['Kidderpore — Wikipedia', W('Kidderpore')]],
  fx: [{ zone: [22.5930, 88.3590, 1.6], c: 'gold', label: 'Indian town: landlord families’ houses' },
       { mark: [22.5961, 88.3653], label: 'Shobhabazar' }, { mark: [22.5673, 88.3474], label: 'Governor-General’s house' }] },

{ date: '1795-11-27', t: 'Lebedev’s Bengali theatre', k: 'people', at: [22.5756, 88.3532], wiki: 'Gerasim Lebedev', span: 3,
  d: 'The Russian musician Gerasim Lebedev stages two comedies translated into Bengali, with Bengali actors and actresses, at his playhouse in Domtala, now Ezra Street. It is counted as the first modern Bengali theatre performance.',
  src: [['Gerasim Lebedev — Wikipedia', W('Gerasim_Lebedev')], ['Lebedeff, Gerasim Steppanovich — Banglapedia', B('Lebedeff,_Gerasim_Steppanovich')]],
  fx: [{ mark: [22.5756, 88.3532], label: 'Lebedev’s theatre, Domtala (Ezra Street)' }] },

{ date: '1799', t: 'Circular Road', k: 'road', at: [22.5701, 88.3709], wiki: 'AJC Bose Road & APC Road', span: 10,
  d: 'The Maratha Ditch, long useless, is filled in and a broad road is laid along it round the landward side of the town. Circular Road, today’s A.P.C. Road and A.J.C. Bose Road, stays the city’s eastern edge for decades.',
  src: [['AJC Bose Road & APC Road — Wikipedia', W('AJC_Bose_Road_%26_APC_Road')], ['Maratha Ditch — Wikipedia', W('Maratha_Ditch')], ['Calcutta — Banglapedia', B('Calcutta')]],
  fx: [{ road: CIRCULAR, c: 'gold', label: 'Circular Road, 1799' }, { path: DITCH, c: 'blue', dash: 1, label: 'Line of the filled Maratha Ditch (approximate)' }] },

{ date: '1799', t: 'Government House begun', k: 'civic', at: [22.5673, 88.3474], lm: 'Government House', wiki: 'Lok Bhavan, Kolkata', span: 4,
  d: 'Governor-General Lord Wellesley starts a palace on the Esplanade in place of a rented house, designed by Captain Charles Wyatt on the model of Kedleston Hall. Finished in 1803, it houses governors-general and viceroys until 1911.',
  src: [['Lok Bhavan, Kolkata — Wikipedia', W('Lok_Bhavan,_Kolkata')], ['Wellesley, Lord — Banglapedia', B('Wellesley,_Lord')]],
  fx: [{ zone: [22.5673, 88.3474, 0.2], c: 'gold', label: 'Government House' }, { mark: [22.5699, 88.3459], label: 'St John’s Church' }, { mark: [22.5737, 88.3496], label: 'Writers’ Building' }] },
];
})();
