/* New York City junctions, 1990 – 2026. Coordinates are [lat, lon]. Sites from Wikipedia / OpenStreetMap. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + t;
const wp = (name, t) => [name + ' — Wikipedia', W(t || name.replace(/ /g, '_'))];
const SEPT11 = wp('September 11 attacks'), COLLAPSE = wp('Collapse of the World Trade Center'), RESCUE = wp('Rescue and recovery effort after the September 11 attacks', 'Rescue_and_recovery_effort_after_the_September_11_attacks_on_the_World_Trade_Center');
const WTC93 = wp('1993 World Trade Center bombing'), CROWN = wp('Crown Heights riot'), SANDY = wp('Effects of Hurricane Sandy in New York'), COVID = wp('COVID-19 pandemic in New York City'), FLOYD = wp('George Floyd protests in New York City');
const YEAR26 = ['2026 year in review: top NYC news stories — amNewYork', 'https://amny.com/news/top-nyc-news-stories-in-2026/'];
const TRANSIT26 = ['2026 year in review: transportation — amNewYork', 'https://www.amny.com/news/2026-year-in-review-nyc-transit-transportation/'];
const POLITICS26 = ['2026 year in review: politics — amNewYork', 'https://www.amny.com/politics/2026-year-review-mayor-trump-nyc-politics/'];
const CITY_HALL = [40.7127, -74.0059], WTC = [40.7117, -74.0133], POLICE_HQ = [40.7122, -74.0017], FOLEY = [40.7147, -74.0028], COURTHOUSE = [40.7136, -74.0028];
const UNION_SQ = [40.7356, -73.9906], TIMES_SQ = [40.7575, -73.9858], PENN = [40.7506, -73.9939], MOYNIHAN = [40.7511, -73.9953], MSG = [40.7506, -73.9936], GRAND_CENTRAL = [40.7528, -73.9772];
const WHITEHALL = [40.7014, -74.0131], ST_GEORGE = [40.6433, -74.0742], BATTERY = [40.7035, -74.0168], BARCLAYS = [40.6827, -73.9752], GRACIE = [40.7761, -73.9431];
const YANKEE = [40.8292, -73.9264], LGA = [40.7750, -73.8750], JFK = [40.6397, -73.7789], AQUEDUCT = [40.6722, -73.8297], METLIFE = [40.8136, -74.0744], RIKERS = [40.7911, -73.8828];
const SUBWAY_1997 = '^(IRT (?!Flushing Line \\(ext)|IND (?!Second|63rd)|BMT (?!63rd))';   // without the 63rd Street line, part of it not open until 2001
const LEX = '^IRT Lexington Avenue Line$', SAS = 'IND Second Avenue Line', FLUSH_X = 'IRT Flushing Line \\(extension\\)', ALL_SUBWAY = '^(IRT|IND|BMT) ', SUBWAY_THEN = '^(IRT (?!Flushing Line \\(ext)|IND (?!Second)|BMT (?!63rd))';
const SAS_LINE = [[40.7899, -73.9430], [40.7996, -73.9359], [40.8014, -73.9344], [40.8028, -73.9345], [40.8043, -73.9374]];   // 105th Street to 125th Street and Lexington Avenue
const ZONE_CBD = [[40.7715, -73.9945], [40.7644, -73.9730], [40.7588, -73.9585], [40.7430, -73.9720], [40.7290, -73.9725], [40.7108, -73.9780], [40.7050, -74.0030], [40.7013, -74.0125], [40.7045, -74.0175], [40.7260, -74.0110], [40.7500, -74.0080]];

window.EVENTS5 = [
/* ───────────── 1990 – 1999 ───────────── */
{ date: '1990-03-25', t: 'Fire at the Happy Land', k: 'disaster', major: 1, at: [40.8431, -73.8859], wiki: 'Happy Land fire', span: 5,
  d: 'A man put out after a quarrel burns the only stairway of an unlicensed social club in West Farms. Eighty-seven people die, many of them Garifuna from Honduras. The city had ordered it closed in 1988. He is convicted of murder.',
  src: [['Family and friends mark 25th anniversary — CBS New York', 'https://www.cbsnews.com/newyork/news/family-friends-of-victims-mark-25th-anniversary-of-happy-land-fire-in-the-bronx/'], wp('Happy Land fire')],
  fx: [{ zone: [40.8431, -73.8859, 0.2], c: 'red', label: '1959 Southern Boulevard' }, { road: '^Southern Boulevard$', c: 'white', label: 'Southern Boulevard' }] },

{ date: '1991-08-19', t: 'A crash in Crown Heights', k: 'people', g: 'Crown Heights, 1991', at: [40.6672, -73.9317], wiki: 'Crown Heights riot', nophoto: 1, span: 4,
  d: 'About 8.20 pm a car in the motorcade of the Lubavitcher Rebbe crosses Utica Avenue, hits another vehicle and strikes two children of Guyanese families, killing a boy of seven. Rumours about who was given medical help first spread through the crowd.',
  src: [CROWN],
  fx: [{ zone: [40.6672, -73.9317, 0.12], c: 'red', label: 'President Street at Utica Avenue' }, { mark: [40.6694, -73.9422], label: 'Kingston Avenue' }] },

{ date: '1991-08-20', t: 'Three days of unrest', k: 'people', war: 1, g: 'Crown Heights, 1991', at: [40.6694, -73.9422], wiki: 'Crown Heights riot', nophoto: 1, span: 5,
  d: 'Hours after the crash about twenty young Black men surround a Jewish student from Australia, who is stabbed and dies. For three days Jewish residents are attacked, homes and shops damaged and police pelted. Hundreds of extra officers fail to restore order.',
  src: [CROWN],
  fx: [{ arrow: [[40.6672, -73.9317], [40.6690, -73.9370], [40.6694, -73.9422]], c: 'red', label: 'Crowds move toward Kingston Avenue' }, { zone: [40.6685, -73.9370, 0.8], c: 'red', label: 'Area of the unrest (approx.)' }, { road: '^Eastern Parkway$', c: 'white', label: 'Eastern Parkway' }] },

{ date: '1991-08-22', t: 'Police flood Crown Heights', k: 'civic', g: 'Crown Heights, 1991', at: [40.6688, -73.9311], wiki: 'Crown Heights riot', nophoto: 1, span: 6,
  d: 'More than 1,800 police end the unrest. The count is 152 officers and 38 civilians injured and at least 129 arrests. The city’s response weighs on Mayor David Dinkins in 1993; Black and Jewish leaders later build a joint outreach programme.',
  src: [['A look back at the 1991 riots — amNewYork', 'https://www.amny.com/news/crown-heights-riots-of-1991-a-look-back-at-gavin-cato-s-death-and-the-racial-unrest-that-followed-1.12184841'], CROWN],
  fx: [{ zone: [40.6685, -73.9370, 0.9], c: 'blue', label: '1,800 police deployed (approx.)' }, { mark: [40.6694, -73.9422], label: 'Kingston Avenue' }] },

{ date: '1991-08-28', t: 'Derailment at Union Square', k: 'disaster', at: [40.7360, -73.9895], wiki: '1991 Union Square derailment', nophoto: 1, span: 6,
  d: 'Just after midnight a speeding No. 4 train jumps the track entering 14th Street–Union Square, tearing out steel columns. Five passengers die, the worst subway accident since 1928. The motorman, who had been drinking, is later jailed for manslaughter.',
  src: [['The motorman’s crash, decades on — AP/Fox News', 'https://www.foxnews.com/us/decades-after-nyc-subway-motormans-notorious-crash-he-is-victim-of-hit-and-run'], wp('1991 Union Square derailment')],
  fx: [{ metro: LEX, where: ([lon, lat]) => lat > 40.7345, c: 'white', label: 'Lexington Avenue Line, from the Bronx' }, { zone: [40.7360, -73.9895, 0.15], c: 'red', label: 'Derailment north of the station' }] },

{ date: '1991-10-08', t: 'The African burial ground', k: 'people', major: 1, at: [40.7144, -74.0044], wiki: 'African Burial Ground National Monument', lm: 'African Burial Ground', span: 3,
  d: 'The federal government announces that graves have been found under its office site at 290 Broadway. Archaeologists lift the remains of 419 people from a cemetery that may hold 15,000 Africans, enslaved and free. Protest halts the digging; it becomes a national monument in 2006.',
  src: [wp('African Burial Ground National Monument')],
  fx: [{ zone: [40.7144, -74.0044, 0.13], c: 'gold', label: 'Burial ground, five to six acres (approx.)' }, { mark: CITY_HALL, label: 'City Hall' }] },

{ date: '1992-03-22', t: 'USAir 405 crashes in ice', k: 'air', at: [40.7717, -73.8561], wiki: 'USAir Flight 405', nophoto: 1, span: 7,
  d: 'A Fokker F28 bound for Cleveland with ice on its wings fails to climb from LaGuardia and comes to rest in Flushing Bay. Of 51 people aboard, 27 die. Up to 35 minutes had passed since de-icing; the crash changes winter practice at airports.',
  src: [['Accident report AAR-93/02 — NTSB', 'https://libraryonline.erau.edu/online-full-text/ntsb/aircraft-accident-reports/AAR93-02.pdf'], wp('USAir Flight 405')],
  fx: [{ arrow: [[40.7815, -73.8780], [40.7717, -73.8561]], c: 'red', label: 'Take-off on runway 13 (approx.)' }, { mark: LGA, label: 'LaGuardia Airport' }] },

{ date: '1992-04-21', t: 'Bryant Park reopens', k: 'park', at: [40.7539, -73.9839], wiki: 'Bryant Park', lm: 'Bryant Park', span: 3,
  d: 'Closed since July 1988, the park behind the Public Library opens again with new entrances, gardens and paths, and with library stacks built beneath the lawn. The city hands its upkeep to a private corporation.',
  src: [wp('Bryant Park')],
  fx: [{ zone: [40.7539, -73.9839, 0.12], c: 'green', label: 'Bryant Park' }, { road: '^West 42nd Street$', c: 'white', label: 'West 42nd Street' }] },

{ date: '1992-12-11', t: 'The nor’easter floods the Drive', k: 'disaster', at: [40.7190, -73.9755], wiki: "December 1992 nor'easter", span: 14,
  d: 'A slow storm drives the tide to 8.04 feet at the Battery, over the sea wall. The FDR Drive lies under four feet of water and stranded drivers are rescued. A power failure stops the subway for about five hours; PATH closes for days.',
  src: [wp('December 1992 nor’easter', "December_1992_nor'easter")],
  fx: [{ road: '^FDR Drive$', c: 'blue', label: 'FDR Drive flooded' }, { mark: BATTERY, label: 'The Battery: 8.04 ft tide' }, { arrow: [[40.50, -73.88], [40.60, -74.04], [40.695, -74.022]], c: 'blue', label: 'Storm tide' }] },

{ date: '1993-02-26', t: 'A bomb under the towers', k: 'battle', war: 1, major: 1, g: 'World Trade Center bombing, 1993', at: [40.7115, -74.0119], wiki: '1993 World Trade Center bombing', nophoto: 1, span: 4,
  d: 'At 12.18 pm a bomb of more than half a ton in a rented van explodes on level B-2 of the garage beneath the World Trade Center, tearing a hole about 100 feet wide. Six people are killed and more than a thousand injured.',
  src: [['1993 bombing: fast facts — CNN', 'https://www.cnn.com/2013/11/05/us/1993-world-trade-center-bombing-fast-facts/index.html'], WTC93],
  fx: [{ path: [[40.7170, -74.0128], [40.7115, -74.0119]], c: 'red', label: 'The van drives into the garage (route approx.)' }, { zone: [40.7115, -74.0119, 0.15], c: 'red', label: 'The garage' }] },

{ date: '1993-02-26', t: 'Fifty thousand walk down', k: 'people', g: 'World Trade Center bombing, 1993', at: WTC, wiki: 'World Trade Center (1973–2001)', span: 4,
  d: 'The blast cuts the towers’ power and sends smoke up to the 93rd floor. About 50,000 people leave, many down dark stairs. Seventeen kindergarten children are trapped in a lift between the 35th and 36th floors for five hours.',
  src: [WTC93],
  fx: [{ zone: [40.7117, -74.0133, 0.35], c: 'white', label: 'About 50,000 evacuated' }, { mark: [40.7127, -74.0134], label: 'North Tower' }, { mark: [40.7109, -74.0131], label: 'South Tower' }] },

{ date: '1993-05-27', t: 'A park on a sewage plant', k: 'park', at: [40.8250, -73.9570], wiki: 'Riverbank State Park', lm: 'Riverbank State Park', span: 6,
  d: 'Riverbank State Park opens in West Harlem: 28 acres with a pool, pitches and gardens, laid on the roof of a sewage treatment works beside the Hudson. Local objections had changed the first designs. It becomes one of the state’s most heavily used parks.',
  src: [wp('Riverbank State Park')],
  fx: [{ zone: [40.8250, -73.9570, 0.3], c: 'green', label: 'Riverbank State Park' }, { road: '^Henry Hudson Parkway$', c: 'white', label: 'Henry Hudson Parkway' }] },

{ date: '1993-06-06', t: 'The Golden Venture runs aground', k: 'people', at: [40.5600, -73.8860], wiki: 'Golden Venture', nophoto: 1, span: 14,
  d: 'About 2 am a cargo ship with 286 Chinese migrants, four months out from Bangkok, grounds off Fort Tilden. Ten drown trying to reach the beach. The survivors are held in prisons, the last until February 1997; about a tenth win asylum.',
  src: [wp('Golden Venture')],
  fx: [{ arrow: [[40.46, -73.72], [40.52, -73.82], [40.5600, -73.8860]], c: 'red', label: 'From the Atlantic' }, { mark: [40.5670, -73.8830], label: 'Fort Tilden' }] },

{ date: '1993-11-02', t: 'Giuliani beats Dinkins', k: 'civic', at: CITY_HALL, wiki: '1993 New York City mayoral election', nophoto: 1, whole: 1,
  d: 'Rudolph Giuliani defeats David Dinkins, the city’s first Black mayor, in a rematch of 1989, the first Republican win since 1965. Crime has begun to fall, but the campaign turns on safety, race and unemployment, 11.1 per cent in 1992.',
  src: [wp('1993 New York City mayoral election')],
  fx: [{ zone: [40.7127, -74.0059, 0.3], c: 'gold', label: 'City Hall' }] },

{ date: '1994-03-04', t: 'Four men convicted', k: 'civic', g: 'World Trade Center bombing, 1993', at: [40.7136, -74.0028], wiki: 'Thurgood Marshall United States Courthouse', span: 3,
  d: 'A federal jury convicts four men of the World Trade Center bombing; each is sentenced to 240 years, later cut to terms of over 100. Two more are convicted in November 1997: Ramzi Yousef, the organiser, and the man who drove the van.',
  src: [['1993 bombing: fast facts — CNN', 'https://www.cnn.com/2013/11/05/us/1993-world-trade-center-bombing-fast-facts/index.html'], WTC93],
  fx: [{ zone: [40.7136, -74.0028, 0.12], c: 'gold', label: 'Federal courts, Foley Square' }, { mark: WTC, label: 'World Trade Center' }] },

{ date: '1994-04', t: 'CompStat counts crime', k: 'civic', major: 1, at: POLICE_HQ, wiki: '1 Police Plaza', whole: 1,
  d: 'Commissioner William Bratton and his aide Jack Maple start CompStat: weekly meetings at One Police Plaza where commanders answer for mapped, up-to-date crime figures, once compiled only every six months. Police departments around the world later copy it.',
  src: [wp('CompStat')],
  fx: [{ zone: [40.7122, -74.0017, 0.2], c: 'blue', label: 'One Police Plaza' }] },

{ date: '1994-06-25', t: 'Gay Games end at Yankee Stadium', k: 'sport', at: [40.8269, -73.9281], wiki: 'Yankee Stadium (1923)', span: 16,
  d: 'The fourth Gay Games close at Yankee Stadium, timed for the 25th anniversary of the Stonewall uprising. With 10,864 athletes they are larger than the Barcelona Olympics of 1992. Travel limits on people with HIV are waived for the event.',
  src: [wp('Gay Games')],
  fx: [{ zone: [40.8269, -73.9281, 0.3], c: 'pink', label: 'The old Yankee Stadium' }, { mark: [40.7339, -74.0022], label: 'Stonewall Inn' }] },

{ date: '1997-04-02', t: 'Forty-second Street made over', k: 'civic', major: 1, at: [40.7561, -73.9878], wiki: 'New Amsterdam Theatre', lm: 'New Amsterdam Theatre', span: 3,
  d: 'Disney’s restoration of the 1903 New Amsterdam Theatre is finished, on a long-neglected block, and The Lion King follows. The New 42nd Street, a body set up in 1990 to save seven old theatres here, had reopened the first, the Victory, in 1995.',
  src: [wp('New Amsterdam Theatre'), wp('New 42', 'New_42')],
  fx: [{ road: '^West 42nd Street$', c: 'gold', label: 'West 42nd Street' }, { zone: [40.7563, -73.9885, 0.15], c: 'gold', label: 'The theatre block' }, { mark: TIMES_SQ, label: 'Times Square' }] },

{ date: '1997-07-04', t: 'Free transfers by MetroCard', k: 'metro', at: [40.7067, -74.0092], wiki: 'MetroCard', whole: 1,
  d: 'Riders can change free between bus and subway for the first time. Every turnstile has taken the MetroCard since 14 May; the first did so at Wall Street in January 1994. Unlimited passes come in 1998 and ridership climbs. Tokens end in 2003.',
  src: [wp('MetroCard')],
  fx: [{ metro: SUBWAY_1997, c: 'gold', label: 'The subway takes MetroCard throughout' }, { mark: [40.7067, -74.0092], label: 'Wall Street, 1994' }] },

{ date: '1997-08-09', t: 'Assault at the 70th Precinct', k: 'civic', at: [40.6304, -73.9737], wiki: 'Abner Louima', nophoto: 1, span: 10,
  d: 'Abner Louima, a Haitian immigrant, is beaten and sexually assaulted by police in a Brooklyn station house. On 29 August some 7,000 people march in protest. One officer is sentenced to 30 years; the city and the police union settle for $8.75 million in 2001.',
  src: [['Settlement approved — The Irish Times', 'https://www.irishtimes.com/news/ny-police-torture-case-settlement-approved-1.390167'], wp('Abner Louima')],
  fx: [{ zone: [40.6304, -73.9737, 0.25], c: 'red', label: '70th Precinct, Lawrence Avenue' }, { mark: CITY_HALL, label: 'March of 29 August' }] },

{ date: '1997-08-25', t: 'Arthur Ashe Stadium opens', k: 'sport', at: [40.7499, -73.8470], wiki: 'Arthur Ashe Stadium', lm: 'Arthur Ashe Stadium', span: 5,
  d: 'The US Open begins in a new $254 million stadium at Flushing Meadows, the largest built for tennis. It is named after Arthur Ashe, winner of the first US Open in 1968, who died in 1993. A roof is added in 2016.',
  src: [wp('Arthur Ashe Stadium')],
  fx: [{ zone: [40.7499, -73.8470, 0.25], c: 'green', label: 'Arthur Ashe Stadium' }, { mark: [40.7546, -73.8457], label: 'Mets–Willets Point station' }] },

{ date: '1999-02-04', t: 'Forty-one shots in Soundview', k: 'civic', at: [40.8275, -73.8800], wiki: 'Killing of Amadou Diallo', nophoto: 1, span: 5,
  d: 'Four plainclothes police fire 41 shots at Amadou Diallo, an unarmed 23-year-old from Guinea, in his doorway on Wheeler Avenue. Protests bring 1,200 arrests. A jury in Albany acquits the officers in February 2000; the city later pays $3 million.',
  src: [['The Diallo case: a timeline — CBS News', 'https://www.cbsnews.com/news/the-diallo-case-a-timeline'], wp('Killing of Amadou Diallo')],
  fx: [{ zone: [40.8275, -73.8800, 0.15], c: 'red', label: 'Wheeler Avenue' }, { mark: [40.8286, -73.8792], label: 'Elder Avenue station' }] },

/* ───────────── 2000 – 2009 ───────────── */
{ date: '2000-10-26', t: 'The Subway Series', k: 'sport', at: [40.7556, -73.8481], wiki: 'Shea Stadium', span: 16,
  d: 'The Yankees beat the Mets at Shea Stadium to take the World Series four games to one, their third title running and 26th in all. It is the first Series between two New York teams since 1956, played at two grounds linked by subway.',
  src: [wp('2000 World Series')],
  fx: [{ zone: [40.7556, -73.8481, 0.3], c: 'orange', label: 'Shea Stadium, the Mets' }, { zone: [40.8269, -73.9281, 0.3], c: 'blue', label: 'Yankee Stadium' }, { metro: '^IRT Flushing Line$', c: 'purple', label: 'The 7 train' }] },

{ date: '2001-03-22', t: 'The last barge to Fresh Kills', k: 'civic', at: [40.5767, -74.1873], wiki: 'Fresh Kills Landfill', lm: 'Freshkills Park', span: 12,
  d: 'The city’s last landfill takes its final barge of rubbish. Opened as a stopgap in 1948, Fresh Kills covered 2,200 acres and received up to 29,000 tons a day. Waste now goes to other states; the mounds are being turned into a park.',
  src: [wp('Fresh Kills Landfill')],
  fx: [{ zone: [40.5767, -74.1873, 1.7], c: 'green', label: 'Fresh Kills, 2,200 acres (approx.)' }, { road: '^West Shore Expressway$', c: 'white', label: 'West Shore Expressway' }] },

{ date: '2001-09-11', t: 'The North Tower is hit', k: 'battle', war: 1, major: 1, g: '11 September 2001', at: [40.7127, -74.0134], wiki: 'American Airlines Flight 11', nophoto: 1, span: 12,
  d: 'At 8.46 am hijackers from al-Qaeda fly American Airlines Flight 11, taken on its way from Boston, into floors 93 to 99 of the North Tower. No one above the 91st floor can get out. Fire companies start up the stairs.',
  src: [wp('American Airlines Flight 11'), SEPT11],
  fx: [{ arrow: [[41.00, -73.94], [40.86, -73.965], [40.7127, -74.0134]], c: 'red', label: 'Flight 11, from the north (approx.)' }, { mark: [40.7127, -74.0134], label: 'North Tower' }] },

{ date: '2001-09-11', t: 'The South Tower is hit', k: 'battle', war: 1, g: '11 September 2001', at: [40.7109, -74.0131], wiki: 'United Airlines Flight 175', nophoto: 1, span: 14,
  d: 'At 9.03 am United Airlines Flight 175 strikes the south face of the second tower between floors 77 and 85, live on television. It is now clear that this is an attack. A third aircraft hits the Pentagon; a fourth falls in Pennsylvania.',
  src: [wp('United Airlines Flight 175'), SEPT11],
  fx: [{ arrow: [[40.55, -74.21], [40.64, -74.09], [40.7109, -74.0131]], c: 'red', label: 'Flight 175, from the south-west (approx.)' }, { mark: [40.7109, -74.0131], label: 'South Tower' }] },

{ date: '2001-09-11', t: 'The towers fall', k: 'disaster', war: 1, major: 1, g: '11 September 2001', at: WTC, wiki: 'Collapse of the World Trade Center', nophoto: 1, span: 4,
  d: 'The South Tower collapses at 9.59 am and the North Tower at 10.28; 7 World Trade Center follows at 5.21 pm. In all 2,753 people are killed at the site, among them 343 firefighters. Dust covers Lower Manhattan.',
  src: [['Two new identifications of victims — City of New York', 'https://www.nyc.gov/mayors-office/news/2023/09/mayor-adams-chief-medical-examiner-dr-graham-two-new-identifications-world-trade'], COLLAPSE, SEPT11],
  fx: [{ zone: [40.7117, -74.0133, 0.25], c: 'red', label: 'World Trade Center' }, { zone: [40.7105, -74.0100, 0.8], c: 'white', label: 'Dust and debris (approx.)' }, { mark: [40.7133, -74.0120], label: '7 World Trade Center' }] },

{ date: '2001-09-11', t: 'The boatlift from the Battery', k: 'water', g: '11 September 2001', at: BATTERY, wiki: 'Staten Island Ferry', nophoto: 1, span: 12,
  d: 'Local boats and ferries steam to Lower Manhattan, many answering a Coast Guard call, and carry off people stranded there. In about eight hours they move an estimated 500,000 or more, by most accounts the largest evacuation by water ever.',
  src: [RESCUE],
  fx: [{ arrow: [[40.7020, -74.0165], [40.6730, -74.0450], [40.6440, -74.0715]], c: 'blue', label: 'To Staten Island' }, { arrow: [[40.7080, -74.0190], [40.7140, -74.0300]], c: 'blue', label: 'To New Jersey' }, { arrow: [[40.7025, -74.0090], [40.6990, -74.0010]], c: 'blue', label: 'To Brooklyn' }] },

{ date: '2001-11-12', t: 'Flight 587 falls on Belle Harbor', k: 'air', at: [40.5772, -73.8506], wiki: 'American Airlines Flight 587', nophoto: 1, span: 12,
  d: 'Two minutes after leaving JFK for Santo Domingo, an American Airlines Airbus loses its tail fin and crashes in the Rockaways, killing all 260 aboard and five people on the ground. Investigators blame excessive rudder use in another jet’s wake, not terrorism.',
  src: [['Accident report AAR-04/04 — NTSB', 'https://www.ntsb.gov/investigations/AccidentReports/Reports/AAR0404.pdf'], wp('American Airlines Flight 587')],
  fx: [{ arrow: [JFK, [40.6250, -73.8150], [40.5772, -73.8506]], c: 'red', label: 'Path from JFK (approx.)' }, { zone: [40.5772, -73.8506, 0.25], c: 'red', label: 'Newport Avenue and Beach 131st Street' }] },

{ date: '2002-05', t: 'Ground Zero is cleared', k: 'civic', g: '11 September 2001', at: WTC, wiki: 'Rescue and recovery effort after the September 11 attacks on the World Trade Center', nophoto: 1, span: 26,
  d: 'Ironworkers, firefighters and labourers finish clearing the site after more than eight months. The debris has gone to Fresh Kills, reopened to be searched. Many who worked on “the Pile” later fall ill from its dust.',
  src: [RESCUE, wp('Fresh Kills Landfill')],
  fx: [{ zone: [40.7117, -74.0133, 0.3], c: 'gold', label: 'Ground Zero' }, { arrow: [[40.7070, -74.0190], [40.6450, -74.0600], [40.6440, -74.1500], [40.6200, -74.2020], [40.5767, -74.1900]], c: 'gold', label: 'Debris to Fresh Kills (route approx.)' }] },

{ date: '2003-08-14', t: 'The lights go out', k: 'disaster', major: 1, at: TIMES_SQ, wiki: 'Northeast blackout of 2003', nophoto: 1, whole: 1,
  d: 'Just after 4.10 pm on a Thursday a grid failure that began in Ohio blacks out the whole city with much of the north-east and Ontario. The subway stops, with limited service from about 8 pm. Power is fully back on 16 August.',
  src: [wp('Northeast blackout of 2003')],
  fx: [{ zone: [40.7200, -73.9200, 20], c: 'white', label: 'The whole city without power' }, { metro: SUBWAY_THEN, c: 'red', label: 'The subway stopped' }] },

{ date: '2003-10-15', t: 'The ferry hits the pier', k: 'disaster', at: [40.6445, -74.0715], wiki: '2003 Staten Island Ferry crash', nophoto: 1, span: 12,
  d: 'At 3.21 pm the Staten Island ferry Andrew J. Barberi, with about 1,500 aboard, runs at full speed into a concrete maintenance pier at St. George. Eleven people die and 70 are hurt. The pilot and the ferry director plead guilty to manslaughter.',
  src: [['Accident report MAR-05/01 — NTSB', 'https://www.ntsb.gov/investigations/AccidentReports/Reports/MAR0501.pdf'], wp('2003 Staten Island Ferry crash')],
  fx: [{ path: [[40.7000, -74.0140], [40.6750, -74.0420], [40.6445, -74.0715]], c: 'orange', label: 'Ferry route' }, { zone: [40.6445, -74.0715, 0.2], c: 'red', label: 'St. George Terminal' }, { mark: WHITEHALL, label: 'Whitehall Terminal' }] },

{ date: '2003-12-17', t: 'AirTrain reaches JFK', k: 'rail', at: [40.6610, -73.8290], wiki: 'AirTrain JFK', lm: 'AirTrain JFK', span: 10,
  d: 'After half a century of proposals and several lawsuits, a driverless railway links Kennedy Airport with the subway at Howard Beach and with the subway and Long Island Rail Road at Jamaica. The 8.1-mile elevated system runs day and night.',
  src: [wp('AirTrain JFK')],
  fx: [{ path: [[40.6998, -73.8077], [40.6830, -73.8060], [40.6600, -73.8037], [40.6440, -73.7880]], c: 'gold', label: 'Jamaica branch (approx.)' }, { path: [[40.6610, -73.8296], [40.6570, -73.8150], [40.6600, -73.8037]], c: 'orange', label: 'Howard Beach branch (approx.)' }, { mark: JFK, label: 'JFK terminals' }] },

{ date: '2005-12-20', t: 'The subway goes on strike', k: 'metro', at: [40.6846, -73.9775], wiki: '2005 New York City transit strike', whole: 1,
  d: 'At 3 am more than 32,000 transit workers walk out over pensions and pay, stopping subways and buses for almost three days in the week before Christmas. State law forbids it: the union is fined $2.5 million and its president jailed for ten days.',
  src: [wp('2005 New York City transit strike')],
  fx: [{ metro: SUBWAY_THEN, c: 'red', label: 'The subway shut, 20–22 December' }] },

{ date: '2008-09-15', t: 'Lehman Brothers fails', k: 'industry', major: 1, at: [40.7605, -73.9830], wiki: 'Bankruptcy of Lehman Brothers', span: 9,
  d: 'The investment bank Lehman Brothers, at 745 Seventh Avenue, files the largest bankruptcy in American history, with over $600 billion in assets. The Dow falls 4.5 per cent in a day and panic spreads worldwide.',
  src: [wp('Bankruptcy of Lehman Brothers'), wp('745 Seventh Avenue')],
  fx: [{ zone: [40.7605, -73.9830, 0.15], c: 'red', label: 'Lehman Brothers' }, { zone: [40.7069, -74.0113, 0.25], c: 'gold', label: 'Wall Street' }] },

{ date: '2009-01-15', t: 'A jet lands on the Hudson', k: 'air', major: 1, at: [40.7695, -74.0046], wiki: 'US Airways Flight 1549', span: 16,
  d: 'Geese knock out both engines of a US Airways Airbus soon after it leaves LaGuardia. Chesley Sullenberger and Jeffrey Skiles glide it over the George Washington Bridge onto the river off Midtown. Ferries reach it within minutes; all 155 aboard survive.',
  src: [wp('US Airways Flight 1549')],
  fx: [{ arrow: [[40.7790, -73.8760], [40.8450, -73.8800], [40.8620, -73.9250], [40.8480, -73.9560], [40.7695, -74.0046]], c: 'blue', label: 'Flight path (approx.)' }, { mark: [40.7646, -73.9996], label: 'Intrepid Museum' }, { road: '^George Washington Bridge', c: 'white', label: 'George Washington Bridge' }] },

{ date: '2009-04-16', t: 'A new Yankee Stadium', k: 'sport', at: YANKEE, wiki: 'Yankee Stadium', lm: 'Yankee Stadium', span: 4,
  d: 'The Yankees open their season in a $2.3 billion stadium one block north of the 1923 ground, built on a public park with $1.2 billion in public subsidies. They win the World Series there in the first season.',
  src: [wp('Yankee Stadium')],
  fx: [{ zone: [40.8292, -73.9264, 0.17], c: 'blue', label: 'The new stadium, on Macombs Dam Park' }, { zone: [40.8269, -73.9281, 0.15], c: 'white', label: 'The old stadium, 1923–2008' }] },

{ date: '2009-05', t: 'Broadway closed to cars', k: 'road', at: TIMES_SQ, wiki: 'Times Square', lm: 'Times Square plaza', span: 3,
  d: 'From the Memorial Day weekend the city closes Broadway to traffic between 42nd and 47th Streets, and a stretch at Herald Square, as a trial. Visitors sit on cheap lawn chairs in the road. Injuries fall, and in 2010 the plazas are made permanent.',
  src: [wp('Times Square')],
  fx: [{ path: [[40.7555, -73.9867], [40.7575, -73.9858], [40.7592, -73.9847]], c: 'green', label: 'Broadway, 42nd to 47th Street' }, { zone: [40.7497, -73.9878, 0.1], c: 'green', label: 'Herald Square' }] },

{ date: '2009-06-08', t: 'The High Line opens', k: 'park', major: 1, at: [40.7420, -74.0076], wiki: 'High Line', lm: 'High Line', span: 4,
  d: 'A goods viaduct unused since 1980 becomes a park in the air, saved from demolition by a neighbourhood group. The first stretch runs from Gansevoort Street to 20th Street; later ones open in 2011 and 2014. Property prices along it rise steeply.',
  src: [wp('High Line')],
  fx: [{ path: [[40.7394, -74.0081], [40.7425, -74.0077], [40.7460, -74.0062]], c: 'green', label: 'Opened 2009 (approx.)' }, { path: [[40.7460, -74.0062], [40.7480, -74.0047], [40.7515, -74.0022], [40.7540, -74.0068], [40.7565, -74.0052]], c: 'white', dash: 1, label: 'Opened 2011 and 2014 (approx.)' }] },

/* ───────────── 2010 – 2019 ───────────── */
{ date: '2010-05-01', t: 'A car bomb fails', k: 'civic', at: [40.7581, -73.9858], wiki: '2010 Times Square car bombing attempt', span: 4,
  d: 'On a Saturday evening two street vendors see smoke coming from a parked car in Times Square. Police clear the area and disarm a bomb that had been lit but did not explode. The driver is arrested two days later aboard an aircraft at JFK.',
  src: [wp('2010 Times Square car bombing attempt')],
  fx: [{ zone: [40.7581, -73.9858, 0.3], c: 'red', label: 'Area evacuated (approx.)' }] },

{ date: '2011-09-11', t: 'The memorial pools', k: 'civic', major: 1, at: [40.7117, -74.0136], wiki: 'National September 11 Memorial & Museum', lm: '9/11 Memorial', span: 3,
  d: 'Ten years after the attacks the memorial is dedicated: two one-acre pools where the towers stood, edged in bronze with 2,983 names from 2001 and 1993. The public is admitted the next day; the museum below opens in May 2014.',
  src: [wp('National September 11 Memorial & Museum', 'National_September_11_Memorial_%26_Museum')],
  fx: [{ zone: [40.7120, -74.0134, 0.05], c: 'blue', label: 'North pool' }, { zone: [40.7111, -74.0133, 0.05], c: 'blue', label: 'South pool' }] },

{ date: '2011-09-17', t: 'Occupy Wall Street', k: 'people', at: [40.7092, -74.0112], wiki: 'Occupy Wall Street', span: 3,
  d: 'Protesters against inequality and the power of finance camp in Zuccotti Park, chosen after police fence off other sites; as private land it could not be cleared at once. Police empty it on 15 November, after 59 days, but the movement has spread widely.',
  src: [wp('Occupy Wall Street')],
  fx: [{ zone: [40.7092, -74.0112, 0.08], c: 'gold', label: 'Zuccotti Park' }, { mark: [40.7056, -74.0134], label: 'Charging Bull, fenced off' }, { mark: [40.7067, -74.0092], label: 'Wall Street' }] },

{ date: '2012-09-28', t: 'An arena for Brooklyn', k: 'sport', at: BARCLAYS, wiki: 'Barclays Center', lm: 'Barclays Center', span: 4,
  d: 'Barclays Center opens with a sold-out Jay-Z concert, above the rail hub at Atlantic and Flatbush Avenues. The basketball Nets move in from New Jersey. Residents had fought the use of eminent domain for years.',
  src: [wp('Barclays Center')],
  fx: [{ zone: [40.6827, -73.9752, 0.17], c: 'gold', label: 'Barclays Center' }, { road: '^Atlantic Avenue$', c: 'white', label: 'Atlantic Avenue' }, { road: '^Flatbush Avenue$', c: 'white', label: 'Flatbush Avenue' }] },

{ date: '2012-10-29', t: 'Sandy’s surge', k: 'disaster', major: 1, g: 'Hurricane Sandy, 2012', at: [40.7014, -74.0150], wiki: 'Effects of Hurricane Sandy in New York', whole: 1,
  d: 'Sandy drives the harbour to 14.06 feet at the Battery, a record. Water enters homes of more than 443,000 New Yorkers and the lights go out in much of Manhattan. Bellevue and other hospitals are evacuated. The storm causes 43 deaths in the city.',
  src: [['Sandy death toll rises to 43 — CBS New York', 'https://www.cbsnews.com/newyork/news/nypd-sandy-related-death-toll-rises-to-43-in-nyc/'], SANDY],
  fx: [{ arrow: [[40.42, -73.80], [40.53, -73.98], [40.62, -74.045], [40.695, -74.020]], c: 'blue', label: 'The surge, up the harbour' }, { mark: BATTERY, label: 'The Battery: 14.06 ft' }, { mark: [40.7393, -73.9753], label: 'Bellevue Hospital' }] },

{ date: '2012-10-29', t: 'Breezy Point burns', k: 'disaster', g: 'Hurricane Sandy, 2012', at: [40.5555, -73.9250], wiki: 'Breezy Point, Queens', nophoto: 1, span: 9,
  d: 'Sea and bay meet across the western tip of the Rockaways. Salt water reaches the wiring of one house and starts a six-alarm fire; fire crews, trapped for hours by the flood, find well over 100 homes burned to the ground.',
  src: [wp('Breezy Point, Queens'), SANDY],
  fx: [{ zone: [40.5555, -73.9250, 0.4], c: 'red', label: 'The fire (approx.)' }, { arrow: [[40.52, -73.92], [40.5500, -73.9240]], c: 'blue', label: 'From the Atlantic' }, { arrow: [[40.5760, -73.9150], [40.5610, -73.9210]], c: 'blue', label: 'From Jamaica Bay' }] },

{ date: '2012-10-29', t: 'Staten Island’s shore', k: 'disaster', g: 'Hurricane Sandy, 2012', at: [40.5730, -74.0940], wiki: 'Midland Beach, Staten Island', nophoto: 1, span: 12,
  d: 'Of the city’s 43 storm deaths, 23 are on Staten Island. Floodwater carries off entire blocks of houses in Midland Beach, New Dorp and Oakwood Beach, and a tanker, the John B. Caddell, is driven ashore.',
  src: [['Sandy death toll rises to 43 — CBS New York', 'https://www.cbsnews.com/newyork/news/nypd-sandy-related-death-toll-rises-to-43-in-nyc/'], SANDY],
  fx: [{ arrow: [[40.51, -74.02], [40.5700, -74.0850]], c: 'blue', label: 'Surge from the Lower Bay' }, { path: [[40.5480, -74.1130], [40.5620, -74.1000], [40.5730, -74.0900], [40.5850, -74.0720]], c: 'red', label: 'Shore worst hit (approx.)' }] },

{ date: '2012-11-13', t: 'Pumping out the tunnels', k: 'metro', g: 'Hurricane Sandy, 2012', at: [40.7017, -74.0131], wiki: 'South Ferry/Whitehall Street station', nophoto: 1, span: 8,
  d: 'The Brooklyn–Battery Tunnel reopens after 86 million gallons are pumped out, the last river crossing to do so. Seawater filled subway tunnels under the East River; four-fifths of service was back by 3 November. The new South Ferry station is ruined until 2017.',
  src: [wp('Brooklyn–Battery Tunnel'), wp('South Ferry/Whitehall Street station', 'South_Ferry/Whitehall_Street_station'), SANDY],
  fx: [{ road: '^Brooklyn–Battery Tunnel$', c: 'blue', label: 'Brooklyn–Battery Tunnel' }, { mark: [40.7017, -74.0131], label: 'South Ferry station, wrecked' }] },

{ date: '2013-05-27', t: 'Citi Bike starts', k: 'road', at: [40.7265, -73.9930], wiki: 'Citi Bike', nophoto: 1, span: 12,
  d: 'A public bicycle scheme opens with 6,000 bikes at 332 stations, below 59th Street and in nearby Brooklyn. Sandy had flooded its store at the Brooklyn Navy Yard and delayed the start. It is at once the largest in the United States.',
  src: [wp('Citi Bike')],
  fx: [{ zone: [40.7360, -73.9930, 3.2], c: 'blue', label: 'Manhattan below 59th Street (approx.)' }, { zone: [40.6930, -73.9720, 1.6], c: 'blue', label: 'North-west Brooklyn (approx.)' }] },

{ date: '2013-08-12', t: 'Stop-and-frisk ruled unlawful', k: 'civic', at: COURTHOUSE, wiki: 'Stop-and-frisk in New York City', nophoto: 1, whole: 1,
  d: 'In Floyd v. City of New York, federal judge Shira Scheindlin rules that police stops of pedestrians have broken the constitutional bans on unreasonable search and on racial discrimination, and orders remedies. The case had been tried in the spring.',
  src: [wp('Floyd v. City of New York'), wp('Stop-and-frisk in New York City')],
  fx: [{ zone: [40.7136, -74.0028, 0.2], c: 'gold', label: 'Federal court, Foley Square' }] },

{ date: '2013-12-01', t: 'A train leaves the curve', k: 'disaster', at: [40.8796, -73.9228], wiki: 'December 2013 Spuyten Duyvil derailment', nophoto: 1, span: 5,
  d: 'Early on a Sunday a Metro-North train from the Hudson Valley takes the Spuyten Duyvil bend at almost three times the limit and derails by the water. Four passengers die and 61 people are hurt. The engineer, with an undiagnosed sleep disorder, had fallen asleep.',
  src: [['Accident brief RAB-14/12 — NTSB', 'https://www.ntsb.gov/investigations/AccidentReports/Reports/RAB1412.pdf'], wp('December 2013 Spuyten Duyvil derailment')],
  fx: [{ arrow: [[40.9150, -73.9160], [40.8900, -73.9210], [40.8796, -73.9228]], c: 'red', label: 'Hudson Line, southbound' }, { mark: [40.8789, -73.9222], label: 'Spuyten Duyvil station' }] },

{ date: '2014-03-12', t: 'Gas blast in East Harlem', k: 'disaster', at: [40.7997, -73.9433], wiki: '2014 East Harlem gas explosion', nophoto: 1, span: 4,
  d: 'At 9.31 am a gas explosion levels two five-storey buildings on Park Avenue near 116th Street. Eight people die, dozens are hurt and about 100 families lose their homes. Federal investigators fault both Consolidated Edison and the city.',
  src: [['Accident report PAR-15/01 — NTSB', 'https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR1501.pdf'], wp('2014 East Harlem gas explosion')],
  fx: [{ zone: [40.7997, -73.9433, 0.15], c: 'red', label: '1644–1646 Park Avenue' }, { road: '^Park Avenue$', c: 'white', label: 'Park Avenue' }] },

{ date: '2014-07-17', t: 'The death of Eric Garner', k: 'civic', at: [40.6372, -74.0767], wiki: 'Killing of Eric Garner', nophoto: 1, span: 8,
  d: 'Eric Garner dies after a police officer puts him in a banned chokehold on Bay Street, a scene filmed by a bystander; the medical examiner rules it a homicide. A grand jury declines to indict, and protests spread nationwide. The officer is dismissed in 2019.',
  src: [['Officer dismissed — AP/Fortune', 'https://fortune.com/2019/08/19/daniel-pantaleo-fired-eric-garner/'], wp('Killing of Eric Garner')],
  fx: [{ zone: [40.6372, -74.0767, 0.15], c: 'red', label: '202 Bay Street, Tompkinsville' }, { mark: ST_GEORGE, label: 'St. George' }] },

{ date: '2014-11-03', t: 'One World Trade Center opens', k: 'industry', major: 1, at: [40.7131, -74.0133], wiki: 'One World Trade Center', nophoto: 1, lm: 'One World Trade Center', span: 4,
  d: 'The first tenants enter the tower that replaces the Twin Towers, begun in April 2006. Its spire reaches 1,776 feet, for the year of independence, making it the tallest building in the city. The observatory opens in May 2015.',
  src: [wp('One World Trade Center')],
  fx: [{ zone: [40.7131, -74.0133, 0.1], c: 'gold', label: 'One World Trade Center, 1,776 ft' }, { mark: [40.7117, -74.0136], label: 'The memorial' }] },

{ date: '2015-09-13', t: 'The 7 goes to Hudson Yards', k: 'metro', at: [40.7558, -74.0020], wiki: '34th Street–Hudson Yards station', lm: '34th Street–Hudson Yards', span: 5,
  d: 'The Flushing Line is extended from Times Square to 34th Street and Eleventh Avenue, the subway’s first wholly new station since 1989. The city paid $2.4 billion for it to open the far West Side to building; a stop at Tenth Avenue was dropped.',
  src: [wp('34th Street–Hudson Yards station')],
  fx: [{ metro: FLUSH_X, c: 'purple', label: '7 extension, 2015' }, { mark: [40.7558, -74.0020], label: '34th Street–Hudson Yards' }, { mark: [40.7552, -73.9875], label: 'Times Square' }] },

{ date: '2016-03-03', t: 'The Oculus opens', k: 'rail', at: [40.7115, -74.0114], wiki: 'World Trade Center station (PATH)', lm: 'The Oculus', span: 3,
  d: 'Santiago Calatrava’s white-ribbed hall opens over the PATH terminal at the World Trade Center, with a shopping mall inside. Trains from New Jersey had returned to the site in November 2003, to a temporary station.',
  src: [wp('World Trade Center station (PATH)')],
  fx: [{ zone: [40.7115, -74.0114, 0.1], c: 'gold', label: 'The Oculus' }, { metro: 'World Trade Center|^PATH$', where: ([lon, lat]) => lat < 40.725 && lon > -74.045, c: 'blue', label: 'PATH' }] },

{ date: '2016-06-24', t: 'Stonewall, a national monument', k: 'people', at: [40.7339, -74.0022], wiki: 'Stonewall National Monument', lm: 'Stonewall National Monument', span: 3,
  d: 'President Barack Obama designates the Stonewall Inn, Christopher Park and the streets around them, 7.7 acres in all, as the first national monument to LGBTQ rights. The uprising of June 1969 began here.',
  src: [wp('Stonewall National Monument')],
  fx: [{ zone: [40.7339, -74.0022, 0.1], c: 'pink', label: 'Stonewall National Monument' }] },

{ date: '2017-01-01', t: 'Second Avenue Subway at last', k: 'metro', major: 1, at: [40.7779, -73.9518], wiki: 'Second Avenue Subway', lm: 'Second Avenue Subway', span: 6,
  d: 'The Q train begins to run under Second Avenue, with new stations at 72nd, 86th and 96th Streets. The line was planned from the 1920s and first dug in 1972. The 1.8-mile opening phase cost $4.45 billion.',
  src: [wp('Second Avenue Subway')],
  fx: [{ metro: SAS, c: 'yellow', label: 'Phase 1, 2017' }, { mark: [40.7688, -73.9584], label: '72nd Street' }, { mark: [40.7779, -73.9518], label: '86th Street' }, { mark: [40.7843, -73.9472], label: '96th Street' }] },

{ date: '2017-05-01', t: 'Ferries return to the river', k: 'water', at: [40.7035, -74.0050], wiki: 'NYC Ferry', nophoto: 1, span: 22,
  d: 'NYC Ferry, subsidised by the city, starts with boats on the East River and to the Rockaways; Bay Ridge and Astoria follow the same year. Most of the harbour’s ferries had stopped by the 1960s. It becomes the largest passenger fleet in the country.',
  src: [wp('NYC Ferry')],
  fx: [{ path: [[40.7030, -74.0045], [40.6900, -74.0120], [40.6300, -74.0420], [40.5680, -74.0100], [40.5620, -73.9400], [40.5760, -73.8850], [40.5870, -73.8350]], c: 'blue', label: 'Rockaway route (approx.)' }, { path: [[40.7030, -74.0045], [40.7060, -73.9930], [40.7060, -73.9740], [40.7200, -73.9670], [40.7430, -73.9650]], c: 'gold', label: 'East River route (approx.)' }] },

{ date: '2017-06-28', t: 'The subway in an emergency', k: 'metro', at: [40.8108, -73.9526], wiki: '2017–2021 New York City transit crisis', whole: 1,
  d: 'A day after an A train derails at 125th Street, injuring 39 people, Governor Andrew Cuomo declares a state of emergency for the subway. Only 65 per cent of weekday trains are on time, the worst since the 1970s. An $836 million repair plan follows.',
  src: [wp('2017–2021 New York City transit crisis')],
  fx: [{ metro: ALL_SUBWAY, c: 'white', label: '65 per cent of trains on time' }, { zone: [40.8108, -73.9526, 0.3], c: 'red', label: 'Derailment at 125th Street' }] },

{ date: '2017-10-31', t: 'Truck attack on the bike path', k: 'battle', at: [40.7173, -74.0131], wiki: '2017 New York City truck attack', nophoto: 1, span: 4,
  d: 'On Halloween afternoon a man inspired by Islamic State drives a hired truck down the Hudson River bike path for about a mile, killing eight people, six of them foreign tourists. He is sentenced to life in prison in 2023; bollards now guard the path.',
  src: [['Attacker sentenced — CBS News', 'https://www.cbsnews.com/news/sayfullo-saipov-nyc-bike-path-terror-attacker-sentenced'], wp('2017 New York City truck attack')],
  fx: [{ arrow: [[40.7288, -74.0113], [40.7230, -74.0118], [40.7173, -74.0131]], c: 'red', label: 'Houston Street to Chambers Street' }, { road: '^West Street$', c: 'white', label: 'West Street' }] },

{ date: '2019-02-14', t: 'Amazon walks away', k: 'industry', at: [40.7490, -73.9540], wiki: 'Amazon HQ2', nophoto: 1, span: 6,
  d: 'Amazon drops its plan for a headquarters of 25,000 jobs in Long Island City, announced in November 2018. Local politicians and organisers had opposed the public incentives; in a poll most New Yorkers backed the project but split over the tax breaks.',
  src: [wp('Amazon HQ2')],
  fx: [{ zone: [40.7490, -73.9540, 0.4], c: 'orange', label: 'Proposed campus (approx.)' }, { mark: [40.7542, -74.0025], label: 'Hudson Yards' }] },

{ date: '2019-03-15', t: 'Hudson Yards opens', k: 'industry', at: [40.7542, -74.0025], wiki: 'Hudson Yards (development)', lm: 'Hudson Yards', span: 5,
  d: 'The first phase of a 28-acre quarter of towers, shops and a climbable sculpture, the Vessel, opens on a platform over working Long Island Rail Road tracks. Building began in 2012; the western half of the yard is still to be covered.',
  src: [wp('Hudson Yards (development)')],
  fx: [{ zone: [40.7538, -74.0015, 0.2], c: 'gold', label: 'Phase 1, 2019' }, { zone: [40.7545, -74.0048, 0.17], c: 'white', label: 'Western yard, not yet built' }] },

/* ───────────── 2020 – 2026 ───────────── */
{ date: '2020-03-01', t: 'The first Covid-19 case', k: 'people', g: 'Covid-19, 2020', at: [40.7840, -73.9660], wiki: 'COVID-19 pandemic in New York City', nophoto: 1, whole: 1,
  d: 'The state confirms its first case of Covid-19, in Manhattan, in a person back from Iran. Genetic studies later show that the virus had been spreading in the city since January, mostly from Europe. Within weeks New York is the worst-hit place in the country.',
  src: [COVID],
  fx: [{ zone: [40.7840, -73.9660, 2.5], c: 'pink', label: 'Manhattan: first confirmed case' }] },

{ date: '2020-03-22', t: 'New York on pause', k: 'civic', major: 1, g: 'Covid-19, 2020', at: TIMES_SQ, wiki: 'COVID-19 pandemic in New York City', nophoto: 1, whole: 1,
  d: 'At 8 pm Governor Andrew Cuomo’s stay-at-home order takes effect: every business not judged essential must close. Theatres and libraries have already shut. Streets, offices and trains empty. The first easing in the city comes only on 8 June.',
  src: [COVID],
  fx: [{ zone: [40.7575, -73.9858, 1.2], c: 'white', label: 'Midtown empties' }, { zone: [40.7200, -73.9200, 20], c: 'white', label: 'The whole city under the order' }] },

{ date: '2020-03-25', t: 'Thirteen deaths at Elmhurst', k: 'disaster', g: 'Covid-19, 2020', at: [40.7447, -73.8864], wiki: 'Elmhurst Hospital Center', span: 14,
  d: 'Elmhurst Hospital in Queens, with 545 beds, reports 13 deaths in 24 hours; some patients die waiting for a bed. On 30 March the Navy hospital ship Comfort docks, and the Javits Center is fitted out as a hospital. Both stay far below capacity.',
  src: [['Comfort departs after 182 patients — Military Times', 'https://www.militarytimes.com/news/your-navy/2020/04/30/hospital-ship-comfort-departs-nyc-having-treated-fewer-than-200-patients/'], ['13 deaths in a day — The Irish Times/New York Times', 'https://www.irishtimes.com/news/world/us/13-deaths-in-a-day-an-apocalyptic-coronavirus-surge-at-an-nyc-hospital-1.4212738'], ['13 die at same hospital in 24 hours — ABC7', 'https://abc7ny.com/post/an-apocalyptic-surge-in-deaths-at-elmhurst-hospital/6050772/'], wp('Javits Center')],
  fx: [{ zone: [40.7447, -73.8864, 0.35], c: 'red', label: 'Elmhurst Hospital' }, { mark: [40.7575, -74.0025], label: 'Javits Center' }, { arrow: [[40.58, -74.03], [40.69, -74.025], [40.7690, -74.0010]], c: 'blue', label: 'USNS Comfort, 30 March' }] },

{ date: '2020-05-28', t: 'Protest from Union Square', k: 'people', g: 'George Floyd protests, 2020', at: UNION_SQ, wiki: 'Union Square, Manhattan', nophoto: 1, span: 6,
  d: 'Three days after George Floyd’s death under a police officer’s knee in Minneapolis, nearly 100 people gather at Union Square and march to City Hall. Dozens are arrested. Protests will reach all five boroughs.',
  src: [FLOYD],
  fx: [{ arrow: [UNION_SQ, [40.7255, -73.9960], CITY_HALL], c: 'gold', label: 'March to City Hall (route approx.)' }] },

{ date: '2020-05-29', t: 'Clashes at Barclays Center', k: 'people', war: 1, major: 1, g: 'George Floyd protests, 2020', at: BARCLAYS, wiki: 'George Floyd protests in New York City', nophoto: 1, span: 6,
  d: 'Crowds at Barclays Center and Fort Greene Park clash with police, who use batons and pepper spray; some protesters throw bricks and bottles. More than 200 are arrested, mostly on minor charges.',
  src: [FLOYD],
  fx: [{ zone: [40.6827, -73.9752, 0.3], c: 'red', label: 'Barclays Center' }, { zone: [40.6915, -73.9755, 0.25], c: 'red', label: 'Fort Greene Park (approx.)' }, { arrow: [FOLEY, [40.7061, -73.9969], [40.6970, -73.9880]], c: 'gold', label: 'Over the Brooklyn Bridge' }] },

{ date: '2020-06-01', t: 'The first curfew since 1943', k: 'civic', g: 'George Floyd protests, 2020', at: [40.7497, -73.9878], wiki: 'George Floyd protests in New York City', nophoto: 1, whole: 1,
  d: 'After looting in Manhattan the city is put under a night curfew until 7 June, its first since 1943. Most marches are peaceful. The state soon makes police chokeholds a crime and opens officers’ disciplinary records.',
  src: [['First night of curfew — CBS New York', 'https://www.cbsnews.com/newyork/news/new-york-city-protest-curfew-night-1'], FLOYD],
  fx: [{ zone: [40.7540, -73.9850, 1], c: 'red', label: 'Shops looted in Midtown (approx.)' }, { zone: [40.7200, -73.9200, 20], c: 'white', label: 'City-wide curfew, 1–7 June' }] },

{ date: '2020-06-08', t: 'The city begins to reopen', k: 'people', g: 'Covid-19, 2020', at: GRAND_CENTRAL, wiki: 'Grand Central Terminal', nophoto: 1, whole: 1,
  d: 'After 78 days, building sites, factories and shops offering kerbside collection may work again; between 200,000 and 400,000 people are expected back. Offices follow on 22 June. By August 2023 the city counts more than 45,000 confirmed Covid-19 deaths.',
  src: [COVID],
  fx: [{ metro: ALL_SUBWAY, c: 'green', label: 'Riders begin to return' }, { mark: GRAND_CENTRAL, label: 'Grand Central' }] },

{ date: '2020-12-14', t: 'The first vaccine', k: 'edu', g: 'Covid-19, 2020', at: [40.7542, -73.7089], wiki: 'Long Island Jewish Medical Center', span: 20,
  d: 'Just after 9 am a critical-care nurse at Long Island Jewish Medical Center, on the edge of Queens, gets the first Covid-19 vaccination in the country outside a trial. In March 2021 the Javits Center gives up to 14,000 doses in a day.',
  src: [['Queens nurse first to receive the vaccine — QNS', 'https://qns.com/2020/12/queens-nurse-first-american-to-receive-covid-19-vaccine-cuomo/'], wp('Javits Center')],
  fx: [{ zone: [40.7542, -73.7089, 0.35], c: 'green', label: 'Long Island Jewish Medical Center' }, { mark: [40.7575, -74.0025], label: 'Javits Center, mass vaccination' }] },

{ date: '2021-01-01', t: 'Moynihan Train Hall', k: 'rail', at: MOYNIHAN, wiki: 'Moynihan Train Hall', lm: 'Moynihan Train Hall', span: 3,
  d: 'Amtrak and Long Island Rail Road passengers get a skylit hall inside the old post office across Eighth Avenue from Penn Station. The idea, pressed by Senator Daniel Patrick Moynihan, took nearly thirty years; the hall and its shops cost $1.6 billion.',
  src: [wp('Moynihan Train Hall')],
  fx: [{ zone: [40.7511, -73.9953, 0.12], c: 'gold', label: 'Moynihan Train Hall' }, { mark: PENN, label: 'Penn Station' }] },

{ date: '2021-09-01', t: 'Ida floods the basements', k: 'disaster', major: 1, at: [40.7456, -73.9031], wiki: 'Hurricane Ida', nophoto: 1, whole: 1,
  d: 'The remains of Hurricane Ida bring the first flash flood emergency ever declared for the city. Subway lines stop. At least 13 people die in the city, 11 of them in flooded basement flats, among them a family of three in Woodside, Queens.',
  src: [['13 dead, most in basements — ABC7', 'https://abc7ny.com/post/nyc-flooding-deadly-13-killed-basement-apartments-flood/10995579/'], wp('Hurricane Ida')],
  fx: [{ arrow: [[40.62, -74.36], [40.70, -74.10], [40.7456, -73.9031]], c: 'blue', label: 'The storm, from the south-west' }, { zone: [40.7456, -73.9031, 0.6], c: 'red', label: 'Woodside (approx.)' }] },

{ date: '2022-01-09', t: 'Smoke in Twin Parks', k: 'disaster', at: [40.8539, -73.8981], wiki: '2022 Bronx apartment fire', span: 5,
  d: 'A faulty space heater starts a fire in a 19-storey block on East 181st Street. Self-closing doors fail and smoke spreads through the building, killing 17 people, eight of them children. It is the city’s deadliest fire since Happy Land, not far away, in 1990.',
  src: [['Faulty door had been cited — Bronx Times/The City', 'https://www.bxtimes.com/faulty-door-at-site-of-deadly-twin-parks-blaze/'], wp('2022 Bronx apartment fire')],
  fx: [{ zone: [40.8539, -73.8981, 0.15], c: 'red', label: 'Twin Parks North West' }, { mark: [40.8431, -73.8859], label: 'Happy Land, 1990' }] },

{ date: '2022-04-12', t: 'Shooting on the N train', k: 'battle', at: [40.6551, -74.0035], wiki: '2022 New York City Subway attack', nophoto: 1, span: 6,
  d: 'In the morning rush a gunman sets off smoke grenades in a train nearing 36th Street, Sunset Park, and fires more than 30 shots. Ten people are hit and 19 others hurt; no one dies. He pleads guilty and in 2023 receives ten life sentences.',
  src: [['Gunman sentenced to life — AP/PBS', 'https://www.pbs.org/newshour/nation/brooklyn-subway-gunman-who-shot-10-people-in-2022-attack-sentenced-to-life-in-prison'], wp('2022 New York City Subway attack')],
  fx: [{ path: [[40.6414, -74.0179], [40.6489, -74.0100], [40.6551, -74.0035]], c: 'red', label: 'Between 59th and 36th Streets' }, { mark: [40.6414, -74.0179], label: '59th Street' }, { mark: [40.6551, -74.0035], label: '36th Street' }] },

{ date: '2023-01-25', t: 'Grand Central Madison', k: 'rail', at: [40.7542, -73.9770], wiki: 'Grand Central Madison', lm: 'Grand Central Madison', span: 9,
  d: 'Long Island Rail Road trains reach the East Side for the first time, at a new terminal deep under Grand Central. Priced at $4.4 billion in 2004, the project had reached $11.1 billion by 2017. Full service begins on 27 February.',
  src: [wp('Grand Central Madison')],
  fx: [{ rail: 2023, c: 'gold', label: 'New tunnels from Queens, 2023' }, { mark: [40.7542, -73.9770], label: 'Grand Central Madison' }] },

{ date: '2023-05', t: 'The Roosevelt takes in migrants', k: 'people', at: [40.7547, -73.9775], wiki: 'Roosevelt Hotel (Manhattan)', span: 5,
  d: 'The city reopens the closed Roosevelt Hotel, built in 1924, as its arrival centre for asylum seekers. The city is then receiving about 4,000 a week. By its count more than 173,000 register here before the centre closes on 24 June 2025.',
  src: [['Closure of the Roosevelt centre — City of New York', 'https://www.nyc.gov/mayors-office/news/2025/02/mayor-adams-forthcoming-closure-roosevelt-hotel-asylum-seeker-humanitarian-relief-and'], wp('Roosevelt Hotel (Manhattan)')],
  fx: [{ zone: [40.7547, -73.9775, 0.12], c: 'gold', label: 'Roosevelt Hotel' }, { mark: GRAND_CENTRAL, label: 'Grand Central' }] },

{ date: '2023-06-07', t: 'An orange sky', k: 'disaster', at: [40.7484, -73.9856], wiki: '2023 Canadian wildfires', nophoto: 1, whole: 1,
  d: 'Smoke from forest fires in Canada turns the sky orange. The air quality index passes 400, the city’s worst since the smog of 1966 and for a time the worst of any big city in the world. Flights are held and a million masks promised.',
  src: [['Skyline turns orange — CNN/ABC7', 'https://abc7.com/post/air-quality-update-philadelphia-smoke-nyc-canada-wildfires/13354826/'], wp('2023 Canadian wildfires')],
  fx: [{ arrow: [[41.03, -74.12], [40.88, -74.03], [40.7484, -73.9856]], c: 'orange', label: 'Smoke from the north' }, { zone: [40.7200, -73.9200, 20], c: 'orange', label: 'Air quality index above 400' }] },

{ date: '2023-09-29', t: 'Nine inches of rain', k: 'disaster', at: [40.6681, -73.9806], wiki: 'September 2023 New York floods', whole: 1,
  d: 'A stalled storm drops up to 9.8 inches of rain, the most in Park Slope, Brooklyn. Virtually every subway line is disrupted, expressways flood, water enters schools and a LaGuardia terminal closes. The governor declares an emergency.',
  src: [['Rush-hour storm floods the city — AP/PBS', 'https://www.pbs.org/newshour/nation/rush-hour-storm-floods-new-york-city-filling-streets-and-stranding-people-in-traffic'], wp('September 2023 New York floods')],
  fx: [{ zone: [40.6681, -73.9806, 1], c: 'blue', label: 'Park Slope: 9.8 inches' }, { road: '^Prospect Expressway$', c: 'blue', label: 'Prospect Expressway flooded' }, { mark: LGA, label: 'LaGuardia terminal flooded' }] },

{ date: '2024-04-05', t: 'The ground shakes', k: 'disaster', at: [40.7484, -73.9680], wiki: '2024 New Jersey earthquake', nophoto: 1, whole: 1,
  d: 'At 10.23 am an earthquake of magnitude 4.8, centred some 45 miles west in New Jersey, rattles the city, the strongest felt here since 1884. The Security Council pauses its meeting. Damage is slight; phone alerts come up to 40 minutes late.',
  src: [['Earthquake rattles millions — AP/News4Jax', 'https://www.news4jax.com/news/national/2024/04/05/earthquake-centered-near-new-york-city-rattles-the-northeast/'], wp('2024 New Jersey earthquake')],
  fx: [{ arrow: [[40.70, -74.41], [40.72, -74.20], [40.74, -74.00]], c: 'orange', label: 'From the epicentre in New Jersey' }] },

{ date: '2024-04-30', t: 'Police clear Hamilton Hall', k: 'edu', at: [40.8069, -73.9617], wiki: 'Gaza war protests at Columbia University', nophoto: 1, span: 4,
  d: 'Columbia calls in police to retake a hall that pro-Palestinian protesters seized that morning and to end a two-week camp on the lawns. Police count 109 arrests at Columbia. The camp, begun on 17 April, had been copied at universities across the country.',
  src: [['Nearly 300 arrests at two campuses — CBS News', 'https://www.cbsnews.com/news/columbia-university-protests-nypd-arrests/'], ['Police clear Hamilton Hall — NPR/OPB', 'https://www.opb.org/article/2024/05/01/new-york-police-have-cleared-hamilton-hall-and-the-encampment-at-columbia-university/'], wp('Gaza war protests at Columbia University')],
  fx: [{ zone: [40.8069, -73.9617, 0.07], c: 'red', label: 'Hamilton Hall' }, { zone: [40.8075, -73.9626, 0.25], c: 'gold', label: 'Columbia University' }] },

{ date: '2024-09-26', t: 'A sitting mayor indicted', k: 'civic', at: GRACIE, wiki: 'Investigations into the Eric Adams administration', nophoto: 1, span: 12,
  d: 'Federal prosecutors unseal five charges against Mayor Eric Adams, including bribery and soliciting foreign campaign money, and agents take his phone at Gracie Mansion. He is the first sitting mayor charged in modern times. He pleads not guilty.',
  src: [['Mayor Adams pleads not guilty — ABC7', 'https://abc7ny.com/post/eric-adams-indicted-not-guilty-plea-arraignment-nyc-mayor-corruption/15362620/'], wp('Investigations into the Eric Adams administration')],
  fx: [{ zone: [40.7761, -73.9431, 0.2], c: 'gold', label: 'Gracie Mansion' }, { mark: COURTHOUSE, label: 'Federal courts' }, { mark: CITY_HALL, label: 'City Hall' }] },

{ date: '2024-12-04', t: 'A killing outside the Hilton', k: 'civic', at: [40.7628, -73.9798], wiki: 'Killing of Brian Thompson', nophoto: 1, span: 4,
  d: 'The head of the insurer UnitedHealthcare is shot dead on a Midtown pavement, setting off a national argument over health insurance. In 2026 Luigi Mangione pleads guilty to federal stalking charges and receives over 35 years. He denies state murder charges; a trial is due.',
  src: [['State prosecution can go ahead — NBC New York', 'https://www.nbcnewyork.com/news/local/luigi-mangione-state-murder-case-fate/6583293/'], ['Sentenced to just over 35 years — CNN/KEYT', 'https://keyt.com/news/national-world/cnn-national/2026/12/19/luigi-mangione-was-sentenced-to-just-over-35-years-heres-what-that-may-mean-for-his-state-murder-case/'], wp('Killing of Brian Thompson')],
  fx: [{ zone: [40.7628, -73.9798, 0.12], c: 'red', label: 'New York Hilton Midtown' }] },

{ date: '2025-01-05', t: 'A toll to enter Midtown', k: 'road', major: 1, at: [40.7625, -73.9725], wiki: 'Congestion pricing in New York City', span: 10,
  d: 'Drivers entering Manhattan below 60th Street now pay $9 at peak hours to fund transit, the first such charge in the country. The state counts 11 per cent fewer vehicles. In 2026 a judge voids Washington’s order to end it; the government appeals.',
  src: [['Government appeals — amNewYork', 'https://www.amny.com/news/congestion-pricing-trump-appeals-federal-ruling/'], ['Toll begins — ABC7', 'https://abc7ny.com/post/congestion-pricing-toll-begins-nyc-drivers-entering-center-manhattan/15757042/'], ['Judge rules effort to kill it unlawful — amNewYork', 'https://www.amny.com/news/congestion-pricing-judge-rules-trump-unlawful'], wp('Congestion pricing in New York City')],
  fx: [{ poly: ZONE_CBD, c: 'gold', label: 'Congestion Relief Zone (approx.)' }, { road: '^(FDR Drive|West Side Highway)$', c: 'white', label: 'No charge on the edge highways' }] },

{ date: '2025-04-02', t: 'The case against Adams dropped', k: 'civic', at: COURTHOUSE, wiki: 'Thurgood Marshall United States Courthouse', nophoto: 1, span: 4,
  d: 'Judge Dale Ho dismisses the charges against Mayor Adams for good, at the Justice Department’s request but not on its terms. He says the ruling is no finding on guilt or innocence, and that the request “smacks of a bargain” over immigration policy.',
  src: [['Judge drops case against Adams — NPR', 'https://www.npr.org/2025/04/02/g-s1-57386/judge-new-york-eric-adams'], wp('Investigations into the Eric Adams administration')],
  fx: [{ zone: [40.7136, -74.0028, 0.12], c: 'gold', label: 'Federal court, Foley Square' }, { mark: CITY_HALL, label: 'City Hall' }] },

{ date: '2025-04-10', t: 'Tour helicopter falls into Hudson', k: 'air', at: [40.7292, -74.0272], wiki: '2025 Hudson River helicopter crash', nophoto: 1, span: 12,
  d: 'A sightseeing helicopter breaks up in the air and drops into the river off Jersey City, killing a Spanish family of five and the pilot. Investigators conclude in December 2026 that it had most likely struck large birds.',
  src: [['Bird strike caused the crash, NTSB finds — CBS News', 'https://www.cbsnews.com/news/new-york-helicopter-crash-hudson-river-bird-strike-ntsb/'], wp('2025 Hudson River helicopter crash')],
  fx: [{ zone: [40.7292, -74.0272, 0.25], c: 'red', label: 'Crash site off Jersey City' }] },

{ date: '2025-05-17', t: 'A tall ship hits the bridge', k: 'disaster', at: [40.7044, -73.9950], wiki: 'Cuauhtémoc–Brooklyn Bridge collision', nophoto: 1, span: 4,
  d: 'Leaving the Seaport, the Mexican Navy’s sail-training ship Cuauhtémoc, with 277 aboard, gathers speed backwards and passes under the Brooklyn Bridge. Its masts, some 30 feet too tall, snap against the deck. Two of the crew are killed.',
  src: [['Preliminary findings — NTSB', 'https://www.ntsb.gov/investigations/Pages/DCA25MM039.aspx'], ['What went wrong? — Al Jazeera', 'https://www.aljazeera.com/news/2025/5/19/mexican-ship-hits-brooklyn-bridge-what-went-wrong-who-were-the-victims'], wp('Cuauhtémoc–Brooklyn Bridge collision')],
  fx: [{ arrow: [[40.7048, -74.0015], [40.7030, -73.9985], [40.7044, -73.9950]], c: 'red', label: 'The ship moves astern (approx.)' }, { road: '^Brooklyn Bridge$', c: 'white', label: 'Brooklyn Bridge' }] },

{ date: '2025-07-28', t: 'Shooting at 345 Park Avenue', k: 'battle', at: [40.7578, -73.9725], wiki: '345 Park Avenue', nophoto: 1, span: 4,
  d: 'A gunman kills four people in a Midtown office tower, one of them a police officer working as a guard, then himself. His note blamed the National Football League, which has offices there, for brain injury. It is the city’s deadliest shooting since 2000.',
  src: [['4 killed in Midtown office shooting — ABC7', 'https://abc7ny.com/post/345-park-avenue-nyc-shooting-nypd-officer-shot-midtown-manhattan-investigation-underway-police-sources/17340660/'], wp('2025 Midtown Manhattan shooting')],
  fx: [{ zone: [40.7578, -73.9725, 0.12], c: 'red', label: '345 Park Avenue' }, { road: '^Park Avenue$', c: 'white', label: 'Park Avenue' }] },

{ date: '2025-10-21', t: 'Federal raid on Canal Street', k: 'people', at: [40.7195, -74.0018], find: 'Canal Street ICE raid October 2025', span: 4,
  d: 'Federal agents led by Immigration and Customs Enforcement sweep the pavement vendors of Canal Street. Nine are detained, and five people are arrested as crowds try to block the agents. Washington calls it a drive against counterfeit goods; the governor and city politicians protest.',
  src: [['Canal Street raid — CBS New York', 'https://www.cbsnews.com/newyork/news/canal-street-ice-raid-lower-manhattan-nyc-dhs'], ['Crackdown on Canal Street — ABC7', 'https://abc7ny.com/post/federal-agents-conducting-enforcement-illegal-vending-canal-street-nyc/18052570/']],
  fx: [{ road: '^Canal Street$', c: 'red', label: 'Canal Street' }, { mark: [40.7155, -74.0042], label: '26 Federal Plaza' }] },

{ date: '2025-11-04', t: 'Mamdani is elected mayor', k: 'civic', major: 1, at: CITY_HALL, wiki: '2025 New York City mayoral election', nophoto: 1, whole: 1,
  d: 'Zohran Mamdani, a democratic socialist campaigning on the cost of living, wins with 50.78 per cent against former governor Andrew Cuomo, an independent, and Republican Curtis Sliwa. Over two million vote, the most since 1969. Mayor Adams had withdrawn in September.',
  src: [['Certified results — NYC Board of Elections', 'https://vote.nyc/sites/default/files/pdf/election_results/2025/20251104General%20Election/00000100000Citywide%20Mayor%20Citywide%20Recap.pdf'], ['Mamdani wins mayoral race — NPR', 'https://www.npr.org/2025/11/04/nx-s1-5597788/election-results-zohran-mamdani-new-york-city-mayor'], ['Most votes cast since 1969 — Bloomberg', 'https://news.bloomberglaw.com/daily-tax-report/new-york-city-mayors-race-sees-highest-turnout-in-decades'], wp('2025 New York City mayoral election')],
  fx: [{ zone: [40.7127, -74.0059, 0.3], c: 'gold', label: 'City Hall' }] },

{ date: '2025-11-15', t: 'The Studio Museum comes home', k: 'edu', at: [40.8085, -73.9475], wiki: 'Studio Museum in Harlem', nophoto: 1, lm: 'Studio Museum in Harlem', span: 4,
  d: 'After seven years closed, the Studio Museum in Harlem opens a seven-floor, 82,000-square-foot home on 125th Street, the first built for it since it began in a rented loft in 1968. It shows and collects artists of African descent.',
  src: [['New home opens — Studio Museum', 'https://www.studiomuseum.org/press/studio-museum-in-harlem-opens-to-the-public-on-saturday-november-15'], wp('Studio Museum in Harlem')],
  fx: [{ zone: [40.8085, -73.9475, 0.1], c: 'gold', label: 'Studio Museum' }, { road: '^West 125th Street$', c: 'white', label: 'West 125th Street' }] },

{ date: '2025-12-15', t: 'Three casino licences', k: 'industry', at: [40.7552, -73.8440], wiki: 'Citi Field', nophoto: 1, span: 24,
  d: 'The state Gaming Commission licenses three full casinos, all outside Manhattan: Hard Rock beside Citi Field, Bally’s at Ferry Point in the Bronx and Resorts World at Aqueduct. Resorts World, a slot-machine hall since 2011, opens the city’s first live tables on 28 April 2026.',
  src: [['First full casino opens — AP/WTOP', 'https://wtop.com/news/2026/04/new-york-citys-first-full-casino-with-live-table-games-opens/'], ['Board gives licences to 3 casinos — 6sqft', 'https://www.6sqft.com/new-york-city-casinos-gaming-licenses/'], ['Final approval for all three — ABC7', 'https://abc7ny.com/post/nyc-casinos-state-gaming-board-set-finalize-approval-3-sites-casino-licenses/18288318/']],
  fx: [{ zone: [40.7552, -73.8440, 0.4], c: 'gold', label: 'Metropolitan Park (Hard Rock)' }, { zone: [40.8130, -73.8330, 0.5], c: 'gold', label: 'Bally’s Bronx, Ferry Point' }, { zone: [40.6731, -73.8328, 0.4], c: 'gold', label: 'Resorts World, Aqueduct' }] },

{ date: '2025-12-31', t: 'The last MetroCard', k: 'metro', at: [40.7552, -73.9870], wiki: 'OMNY', whole: 1,
  d: 'Sales of the MetroCard end after almost 32 years. More than 90 per cent of trips are already paid by tapping a bank card, telephone or OMNY card, a system begun in May 2019. Old cards with money on them still open the turnstiles.',
  src: [['Subway ends its MetroCard era — AP/ABC7', 'https://abc7ny.com/post/new-york-subway-ends-metrocard-era-switches-fully-tap-go-fares/18327933/'], wp('OMNY')],
  fx: [{ metro: ALL_SUBWAY, c: 'blue', label: 'Tap-and-go across the subway' }] },

{ date: '2026-01-01', t: 'Sworn in under City Hall', k: 'civic', major: 1, at: [40.7126, -74.0067], wiki: 'City Hall station (IRT Lexington Avenue Line)', lm: 'Old City Hall station', span: 3,
  d: 'At midnight Zohran Mamdani takes the oath on a Quran in the disused City Hall station of 1904, becoming the first Muslim and first South Asian mayor. Senator Bernie Sanders swears him in publicly that afternoon on the steps of City Hall.',
  src: [['Mamdani takes oath in old subway station — CBS News', 'https://www.cbsnews.com/news/zohran-mamdani-new-york-city-mayor-takes-oath-of-office-old-city-hall-subway-station'], YEAR26],
  fx: [{ zone: [40.7126, -74.0067, 0.07], c: 'gold', label: 'Old City Hall station' }, { mark: CITY_HALL, label: 'City Hall' }] },

{ date: '2026-01-12', t: 'Fifteen thousand nurses strike', k: 'people', at: [40.8412, -73.9408], wiki: '2026 New York City nurses strike', span: 14,
  d: 'Nurses walk out at Mount Sinai, Montefiore and NewYork-Presbyterian over staffing, safety and pay, the largest nurses’ strike in the city’s history. Two groups return on 14 February with rises of over 12 per cent; the last ratify on 21 February, after 41 days.',
  src: [['Strike ends with three-year contracts — AJMC', 'https://www.ajmc.com/view/historic-nyc-nursing-strike-ends-with-3-year-contract-wins'], ['Nurses strike ends — CBS New York', 'https://www.cbsnews.com/newyork/news/nurses-strike-ends-nyc-newyork-presbyterian'], YEAR26, wp('2026 New York City nurses strike')],
  fx: [{ zone: [40.8412, -73.9408, 0.3], c: 'red', label: 'NewYork-Presbyterian/Columbia' }, { zone: [40.7901, -73.9532, 0.3], c: 'red', label: 'Mount Sinai' }, { zone: [40.8804, -73.8791, 0.3], c: 'red', label: 'Montefiore' }] },

{ date: '2026-02-23', t: 'The blizzard of 2026', k: 'disaster', at: [40.7820, -73.9650], wiki: 'February 2026 North American blizzard', whole: 1,
  d: 'A blizzard leaves 19.7 inches in Central Park and up to 29 on Staten Island, a month after another storm brought 11.5. Mayor Mamdani closes the schools and bans all but essential traffic from 9 pm on 22 February until noon next day.',
  src: [['Blizzard dumps nearly 2 feet — Our Town', 'https://www.ourtownny.com/news/blizzard-blitz-dumps-nearly-2-feet-of-snow-on-manhattan-GA5604392'], ['Snowfall totals — ABC7', 'https://abc7ny.com/post/how-snow-winter-blizzard-22226-snowfall-totals-nyc-ny-nj-ct/18636536/'], wp('February 2026 North American blizzard')],
  fx: [{ zone: [40.7200, -73.9400, 18], c: 'white', label: 'Snow across the city' }, { mark: [40.7820, -73.9650], label: 'Central Park: 19.7 inches' }, { zone: [40.5800, -74.1500, 5], c: 'white', label: 'Staten Island: up to 29 inches' }] },

{ date: '2026-03-07', t: 'Bombs thrown at Gracie Mansion', k: 'battle', at: GRACIE, wiki: 'Gracie Mansion', span: 4,
  d: 'During an anti-Islam rally and a counter-protest outside the mayor’s residence, two home-made bombs are thrown and fail to explode. No one is hurt. Two men are charged with attempting an attack in support of Islamic State. They plead not guilty in April.',
  src: [['Two charged over explosive devices — US Department of Justice', 'https://www.justice.gov/opa/pr/two-isis-supporters-charged-attempting-detonate-explosive-devices-during-protests-outside'], ['Two plead not guilty — News 12/AP', 'https://westchester.news12.com/2-men-plead-not-guilty-in-alleged-islamic-state-inspired-bomb-attempt-outside-new-york-mayors-home'], YEAR26],
  fx: [{ zone: [40.7758, -73.9440, 0.15], c: 'red', label: 'East End Avenue (approx.)' }, { mark: GRACIE, label: 'Gracie Mansion' }] },

{ date: '2026-03-16', t: 'A bridge that need not open', k: 'rail', at: [40.7536, -74.0947], wiki: 'Portal North Bridge', lm: 'Portal North Bridge', span: 8,
  d: 'Trains between Newark and Manhattan begin to use the first track of Portal North Bridge, 50 feet above the Hackensack. The second follows on 16 November, retiring the swing bridge of 1910, a cause of long delays. The contract was worth $1.56 billion.',
  src: [['First track to open on 16 March — NJ Transit', 'https://www.njtransit.com/press-releases/nj-transit-and-amtrak-prepare-open-first-track-new-portal-north-bridge'], ['Portal North Bridge completed — Railway Gazette', 'https://www.railwaygazette.com/news/2026/11/23/portal-north-bridge-completed-to-address-new-jersey-rail-bottleneck/'], ['Full service launched — METRO Magazine', 'https://www.metro-magazine.com/news/amtrak-nj-transit-launch-full-service-on-new-portal-north-bridge'], wp('Portal North Bridge')],
  fx: [{ rail: 2026, c: 'gold', label: 'Portal North Bridge' }, { path: [[40.7565, -74.0874], [40.7598, -74.0796], [40.7683, -74.0601], [40.7726, -74.0480]], c: 'white', label: 'Northeast Corridor to New York' }] },

{ date: '2026-03-22', t: 'Collision on LaGuardia’s runway', k: 'air', at: [40.7755, -73.8789], wiki: 'Air Canada Express Flight 8646', nophoto: 1, span: 5,
  d: 'Late on a Sunday an Air Canada Express jet from Montreal lands into an airport fire truck cleared to cross the runway. Both pilots are killed and 39 people hurt. It is LaGuardia’s first fatal accident since USAir 405, on the same date in 1992.',
  src: [['Investigation DCA26MA161 — NTSB', 'https://www.ntsb.gov/investigations/Pages/DCA26MA161.aspx'], ['LaGuardia crash: what to know — NPR', 'https://www.npr.org/2026/03/23/g-s1-114773/laguardia-air-canada-plane-collision-fire-truck'], wp('Air Canada Express Flight 8646')],
  fx: [{ arrow: [[40.7560, -73.8940], [40.7692, -73.8841], [40.7755, -73.8789]], c: 'red', label: 'Landing on runway 4 (approx.)' }, { zone: [40.7755, -73.8789, 0.15], c: 'red', label: 'The collision' }, { mark: [40.7717, -73.8561], label: 'USAir 405, 1992' }] },

{ date: '2026-05-16', t: 'Long Island’s trains stop', k: 'rail', at: PENN, wiki: 'New York Penn Station', nophoto: 1, whole: 1,
  d: 'Five unions, about 3,500 workers, strike on the Long Island Rail Road over pay, its first stoppage in three decades. Some 300,000 daily riders look for other ways in. A deal is reached on the night of 18 May and trains run again next day.',
  src: [['Deal ends 3-day strike — amNewYork', 'https://www.amny.com/nyc-transit/mta-lirr-unions-end-strike/'], ['Strike updates — ABC7', 'https://abc7ny.com/post/lirr-strike-2026-update-mta/19080853/'], TRANSIT26],
  fx: [{ path: [[40.7506, -73.9939], [40.7450, -73.9350], [40.7456, -73.9031], [40.7180, -73.8450], [40.6998, -73.8077], [40.7180, -73.7300]], c: 'red', label: 'LIRR main line, shut (approx.)' }, { mark: [40.6998, -73.8077], label: 'Jamaica' }] },

{ date: '2026-06-08', t: 'Digging to 125th Street', k: 'metro', at: [40.7996, -73.9359], wiki: 'Second Avenue Subway', span: 6,
  d: 'Work starts at 120th Street and Second Avenue on the shaft for a tunnel boring machine, due early in 2027. The second phase takes the Q train to 125th Street and Lexington Avenue by 2032, partly in tunnels dug in the 1970s.',
  src: [['Second Avenue Subway marks milestone — NY1', 'https://ny1.com/nyc/all-boroughs/news/2026/06/09/second-avenue-subway-extension-marks-milestone'], TRANSIT26],
  fx: [{ path: SAS_LINE, c: 'yellow', dash: 1, label: 'Phase 2 (approx.)' }, { metro: SAS, c: 'yellow', label: 'Phase 1, 2017' }, { mark: [40.7996, -73.9359], label: 'Launch shaft, 120th Street' }] },

{ date: '2026-06-18', t: 'The Knicks’ parade', k: 'sport', major: 1, at: [40.7085, -74.0108], wiki: '2026 NBA Finals', nophoto: 1, span: 5,
  d: 'Crowds fill Broadway for the Knicks’ first ticker-tape parade. On 13 June they had beaten the San Antonio Spurs, four games to one, for their first title since 1973; Jalen Brunson scored 45 points in the last game. City Hall gives them its keys.',
  src: [['City celebrates Knicks — NY1', 'https://ny1.com/nyc/all-boroughs/news/2026/06/18/nyc-new-york-knicks-ticker-tape-parade-celebration'], YEAR26, wp('2026 NBA Finals')],
  fx: [{ arrow: [[40.7042, -74.0137], [40.7085, -74.0108], [40.7122, -74.0075]], c: 'orange', label: 'Canyon of Heroes, Broadway' }, { mark: CITY_HALL, label: 'City Hall' }] },

{ date: '2026-06-25', t: 'Rents are frozen', k: 'civic', at: [40.7931, -73.9514], wiki: 'El Museo del Barrio', nophoto: 1, whole: 1,
  d: 'Meeting at El Museo del Barrio, the Rent Guidelines Board votes 7–1 for no rise on one- and two-year leases in about a million rent-stabilised flats, a central pledge of Mayor Mamdani’s and the first two-year freeze. A judge upholds it in November; landlords appeal.',
  src: [['Landlords appeal — amNewYork', 'https://www.amny.com/law/landlords-appeal-court-upheld-rent-freeze/'], ['Board freezes rent — ABC7', 'https://abc7ny.com/post/final-rent-guidelines-board-vote-thursday-east-harlem-increase-freeze-hanging-balance/19378211/'], ['Board votes for freeze — News 12', 'https://brooklyn.news12.com/2026/06/26/rent-guidelines-board-votes-7-1-for-rent-freeze-on-all-leases/5aAwPoMFtasYkUmollk4vd'], POLITICS26],
  fx: [{ zone: [40.7931, -73.9514, 0.15], c: 'gold', label: 'El Museo del Barrio' }] },

{ date: '2026-06-28', t: 'Last race at Aqueduct', k: 'sport', at: AQUEDUCT, wiki: 'Aqueduct Racetrack', until: 2026, lm: 'Aqueduct racetrack', span: 16,
  d: 'The last horses run at Aqueduct, opened in 1894 and the only track left within the city. Racing moves to a rebuilt Belmont Park, just over the line in Nassau. The state takes back more than 100 acres for redevelopment.',
  src: [['Aqueduct closes after 132 years — ABC7', 'https://abc7ny.com/post/was-good-run-aqueduct-racetrack-close-132-years/19399987/'], wp('Aqueduct Racetrack')],
  fx: [{ zone: [40.6722, -73.8297, 0.5], c: 'green', label: 'Aqueduct' }, { arrow: [AQUEDUCT, [40.6950, -73.7750], [40.7150, -73.7228]], c: 'green', label: 'Racing moves to Belmont Park' }] },

{ date: '2026-07-04', t: 'Tall ships for the 250th', k: 'water', at: [40.6860, -74.0330], wiki: 'Sail250', span: 24,
  d: 'More than 40 tall ships from over 20 countries parade from the Verrazzano Narrows past the Statue of Liberty and up the Hudson for the 250th anniversary of American independence. An international naval review is held the same day.',
  src: [['Parade of ships marks America 250 — Bloomberg', 'https://news.bloomberglaw.com/new-york-brief/nyc-gets-a-parade-of-historic-military-ships-to-mark-america-250'], wp('Sail250')],
  fx: [{ arrow: [[40.5900, -74.0400], [40.6400, -74.0480], [40.6860, -74.0330], [40.7500, -74.0150], [40.8480, -73.9560]], c: 'blue', label: 'Parade of Sail' }, { mark: [40.6892, -74.0444], label: 'Statue of Liberty' }] },

{ date: '2026-07-19', t: 'The World Cup final', k: 'sport', major: 1, at: METLIFE, wiki: '2026 FIFA World Cup final', lm: 'MetLife Stadium', span: 18,
  d: 'Before 80,663 people at the stadium in East Rutherford, Spain beat the holders, Argentina, 1–0 in extra time with a goal by Ferran Torres. It is Spain’s second title and the last of eight matches played there.',
  src: [['Spain is the World Cup champion — NPR', 'https://www.npr.org/2026/07/19/nx-s1-5899071/spain-2026-world-cup-champion'], wp('2026 FIFA World Cup final')],
  fx: [{ zone: [40.8136, -74.0744, 0.35], c: 'green', label: 'MetLife Stadium' }, { rail: 2009, c: 'gold', label: 'The railway to the stadium, 2009' }] },

{ date: '2026-09-11', t: 'Twenty-five years on', k: 'people', at: [40.7117, -74.0136], wiki: 'National September 11 Memorial & Museum', span: 4,
  d: 'Families read the names of the dead of 2001 and 1993. For the first time a silence is also kept for those who have since died of related illnesses. The city has this year released files on the air at Ground Zero.',
  src: [['City marks 25 years — NY1', 'https://ny1.com/nyc/all-boroughs/news/2026/09/11/new-york-city-25-years-9-11-attacks'], YEAR26],
  fx: [{ zone: [40.7117, -74.0134, 0.15], c: 'white', label: 'The memorial' }] },

{ date: '2026-09-28', t: 'Boring under the Palisades', k: 'rail', at: [40.7716, -74.0422], wiki: 'Gateway Program (Northeast Corridor)', nophoto: 1, span: 9,
  d: 'At North Bergen officials launch the first of two machines that will bore 5,100 feet of rock for new rail tunnels to Manhattan, a $16 billion project. In February a federal funding freeze had stopped work and idled 1,000 people until a court intervened.',
  src: [['Tunnel boring set to begin — ABC7', 'https://abc7ny.com/post/tunnel-boring-set-begin-hudson-project/19883749/'], ['Construction to resume — NBC News', 'https://www.nbcnews.com/politics/trump-administration/new-york-gateway-hudson-tunnel-construction-trump-releases-funds-rcna259703'], TRANSIT26],
  fx: [{ path: [[40.7716, -74.0422], [40.7616, -74.0205]], c: 'gold', label: 'Palisades section (approx.)' }, { path: [[40.7616, -74.0205], [40.7533, -74.0001], [40.7506, -73.9939]], c: 'white', dash: 1, label: 'River section to come (approx.)' }] },

{ date: '2026-11-11', t: 'Building collapse in Flatbush', k: 'disaster', at: [40.6390, -73.9538], wiki: '2026 New York City building collapse', nophoto: 1, span: 4,
  d: 'At 4 pm a three-storey building at 1321 Flatbush Avenue falls into a construction pit next door. Eight people die, two of them children, and 18 are hurt. The cause is not settled; the district attorney investigates and the city inspects about 100 linked sites.',
  src: [['Focus shifts to investigation — amNewYork', 'https://www.amny.com/new-york/brooklyn/brooklyn-building-collapse-investigation-support-families-displaced/'], ['Flatbush collapse leaves 8 dead — 6sqft', 'https://www.6sqft.com/flatbush-brooklyn-building-collapse/'], ['Building collapse in Brooklyn — Al Jazeera', 'https://www.aljazeera.com/amp/news/2026/11/12/building-collapse-in-brooklyn-kills-two-injures-more-than-a-dozen'], YEAR26],
  fx: [{ zone: [40.6390, -73.9538, 0.12], c: 'red', label: '1321 Flatbush Avenue' }, { road: '^Flatbush Avenue$', c: 'white', label: 'Flatbush Avenue' }] },

{ date: '2026-11-19', t: 'An end to carriage horses', k: 'park', at: [40.7655, -73.9745], wiki: 'Central Park', nophoto: 1, span: 6,
  d: 'Mayor Mamdani signs a law ending horse-drawn carriage rides in Central Park by June 2028, after a tourist’s death in June and decades of campaigning. The drivers’ union sues in federal court. The rides have run for more than 150 years.',
  src: [['Drivers sue over the ban — NBC New York', 'https://nbcnewyork.com/news/local/nyc-officially-bans-horse-drawn-carriages-starting-in-june-2028/6574230/'], YEAR26, ['City to ban carriage rides — AP/KPTV', 'https://www.kptv.com/2026/10/14/new-york-ban-horse-drawn-carriage-rides-central-park/?outputType=amp']],
  fx: [{ poly: [[40.7681, -73.9819], [40.8005, -73.9581], [40.7969, -73.9494], [40.7645, -73.9730]], c: 'green', label: 'Central Park' }] },

{ date: '2026-11-20', t: 'A plan to close Rikers', k: 'civic', at: RIKERS, wiki: 'Rikers Island', span: 18,
  d: 'Mayor Mamdani proposes shutting the island jails by the end of 2032, five years past the legal deadline, if the City Council agrees. Borough jails would open in Brooklyn in 2029, the Bronx and Queens in 2031, Manhattan in 2032.',
  src: [['Plan seeks 2032 deadline — City & State', 'https://www.cityandstateny.com/policy/2026/11/mamdani-admin-seeks-2032-rikers-closure-deadline/417362/'], ['Sweeping plan to close Rikers — Anchorage Daily News', 'https://www.adn.com/nation-world/2026/11/20/mamdani-announces-sweeping-plan-to-close-nycs-notorious-rikers-island-jail-complex/'], wp('Rikers Island')],
  fx: [{ zone: [40.7911, -73.8828, 0.7], c: 'red', label: 'Rikers Island' }] },

{ date: '2026-12-03', t: 'A new terminal at Kennedy', k: 'air', at: [40.6480, -73.7800], wiki: 'John F. Kennedy International Airport', span: 7,
  d: 'The first five gates of Terminal 6 open and old Terminal 7 closes the same day. The $4.2 billion building is the first new terminal in a $19 billion renewal of the airport; the larger Terminal One is due early in 2027.',
  src: [['Terminal 6 opens — Aviation A2Z', 'https://aviationa2z.com/index.php/2026/12/04/new-york-jfk-terminal-6-opens-as-19-billion-airport-modernization-continues/'], ['First phase of Terminal 6 — ABC7', 'https://abc7ny.com/post/jfk-airport-terminal-6-completes-first-phase/20107933/']],
  fx: [{ zone: [40.6480, -73.7800, 0.3], c: 'gold', label: 'Terminal 6' }, { mark: JFK, label: 'Kennedy Airport' }] },

{ date: '2026-12-30', t: 'A railway round Manhattan', k: 'rail', at: [40.6791, -73.9039], wiki: 'Interborough Express', span: 22,
  d: 'The state publishes the draft environmental study for the Interborough Express: 14 miles of light rail and 18 stations along a freight line from Bay Ridge to Jackson Heights, joining Brooklyn and Queens without crossing Manhattan. At $5.5 billion, it could open in 2035.',
  src: [['Service could begin in 2035 — 6sqft', 'https://www.6sqft.com/interborough-express-service-could-begin-in-2035-mta-says/'], ['MTA advances the IBX — Construction Dive', 'https://www.constructiondive.com/news/queens-brooklyn-interborough-express-train-mta/830440/']],
  fx: [{ path: [[40.6402, -74.0259], [40.6351, -74.0125], [40.6261, -73.9960], [40.6254, -73.9913], [40.6279, -73.9725], [40.6315, -73.9400], [40.6388, -73.9250], [40.6457, -73.9160], [40.6521, -73.9061], [40.6588, -73.8996], [40.6861, -73.9057], [40.6921, -73.9012], [40.7028, -73.8924], [40.7051, -73.8910], [40.7178, -73.8862], [40.7289, -73.8858], [40.7464, -73.8943]], c: 'purple', dash: 1, label: 'Interborough Express, planned' }, { mark: [40.7466, -73.8913], label: 'Jackson Heights' }, { mark: [40.6791, -73.9039], label: 'Broadway Junction' }] }
];
})();
