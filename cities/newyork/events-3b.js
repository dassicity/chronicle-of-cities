/* New York City junctions, 1930 – 1989. Coordinates are [lat, lon]. */
(() => {
const W = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_'));
const WS = t => [t + ' — Wikipedia', W(t)];
const FISCAL = WS('1975 New York City fiscal crisis');
const STONE = WS('Stonewall riots');
const NEWARK = WS('1967 Newark riots');
const LILLEY = ['Report for Action, 1968 (Lilley Commission) — US Office of Justice Programs', 'https://www.ojp.gov/pdffiles1/Digitization/69748NCJRS.pdf'];
const H43 = WS('Harlem riot of 1943');
const H64 = WS('Harlem riot of 1964');
const DARK = WS('New York City blackout of 1977');
const MOSES = WS('Robert Moses');
const HARLEM = 'Harlem, 1935 and 1943';
const WAR = 'The port at war';
const SUMMER64 = 'Harlem and Brooklyn, 1964';
const NEWARK67 = 'Newark, July 1967';
const STONEWALL = 'Stonewall';
const CRISIS = 'The fiscal crisis';
const BLACKOUT = 'The 1977 blackout';
const AIDS = 'The AIDS years';
// Sites, from Wikipedia or OpenStreetMap (Nominatim): Empire State Building 40.7483, -73.9856; City Hall 40.7127, -74.0059;
// George Washington Bridge 40.8517, -73.9527; Kress store site, 256 West 125th Street 40.8096, -73.9502; Stonewall Inn 40.7338, -74.0021;
// Audubon Ballroom 40.8392, -73.9406; Shea Stadium (beside Citi Field) 40.7555, -73.8481; Ebbets Field 40.6650, -73.9581;
// Polo Grounds 40.8317, -73.9372; third Madison Square Garden 40.7622, -73.9872; Pier 88 40.7665, -73.9999; Caven Point 40.7042, -74.0492;
// Seventh Avenue and Sterling Place 40.6771, -73.9737; Miller Field 40.5642, -74.0956; Charlotte Street 40.8346, -73.8926;
// JHS 271 40.6782, -73.9158; First Spanish Methodist Church 40.7954, -73.9434; New Park Pizza 40.6627, -73.8404.

window.EVENTS4 = [
/* ───────────── 1930s ───────────── */
{ date: '1930-05-27', t: 'The Chrysler Building', k: 'civic', at: [40.7517, -73.9753], lm: 'Chrysler Building', wiki: 'Chrysler Building', span: 4,
  d: 'At 1,046 feet the Chrysler Building, at 42nd Street and Lexington Avenue, beats 40 Wall Street in a race to be the world’s tallest building. It is the first “supertall” skyscraper and keeps the title for eleven months.',
  src: [WS('Chrysler Building')],
  fx: [{ mark: [40.7517, -73.9753], label: 'Chrysler Building, 1,046 ft' }, { mark: [40.7070, -74.0097], label: '40 Wall Street' }, { mark: [40.7483, -73.9856], label: 'Empire State Building: under construction' }] },

{ date: '1931-05-01', t: 'The Empire State Building', k: 'civic', major: 1, at: [40.7483, -73.9856], lm: 'Empire State Building', wiki: 'Empire State Building', span: 4,
  d: 'Thirteen and a half months after work began, the 1,250-foot tower opens as the tallest building in the world, a title it holds until 1970. In the Depression it cannot find tenants, and New Yorkers call it the “Empty State Building”.',
  src: [WS('Empire State Building')],
  fx: [{ zone: [40.7483, -73.9856, 0.25], c: 'gold', label: 'Empire State Building, 1,250 ft' }, { mark: [40.7517, -73.9753], label: 'Chrysler Building' }] },

{ date: '1931-10-25', t: 'A bridge over the Hudson', k: 'road', at: [40.8517, -73.9527], lm: 'George Washington Bridge', wiki: 'George Washington Bridge', span: 6,
  d: 'The George Washington Bridge opens to traffic a day after its dedication, eight months early. Its main span, nearly double the previous record, is the longest in the world until 1937. A lower deck is added in 1962.',
  src: [WS('George Washington Bridge')],
  fx: [{ road: 'George Washington Bridge', c: 'gold', label: 'George Washington Bridge' }, { mark: [40.8517, -73.9527], label: 'Main span over the Hudson' }] },

{ y: 1931.95, disp: 'Winter 1931 – 1932', t: 'Hooverville in Central Park', k: 'people', at: [40.7796, -73.9679], wiki: 'Hooverville', nophoto: 1, span: 4,
  d: 'Homeless men build shacks on the bed of Central Park’s drained reservoir, now the Great Lawn. By September 1932 there are 17 along “Depression Street”. The camp goes before April 1933; another stands by the Hudson at 72nd Street.',
  src: [WS('Hooverville'), ['The history of Central Park’s Hooverville — 6sqft', 'https://www.6sqft.com/the-history-of-central-parks-hooverville-the-great-depression-pop-up-shanty-town/']],
  fx: [{ zone: [40.7806, -73.9667, 0.25], c: 'orange', label: 'Drained reservoir: the shacks' }, { mark: [40.7799, -73.9870], label: 'Riverside Park camp, at 72nd Street' }] },

{ date: '1932-09-10', t: 'The city’s own subway', k: 'metro', major: 1, at: [40.7573, -73.9897], wiki: 'IND Eighth Avenue Line', span: 18,
  d: 'Just after midnight the Eighth Avenue Line opens from 207th Street to Chambers Street: the first part of the Independent Subway System, built and run by the city to compete with the private IRT and BMT. It reaches Brooklyn in February 1933.',
  src: [WS('IND Eighth Avenue Line'), WS('Independent Subway System')],
  fx: [{ metro: 'IND Eighth Avenue Line', where: ([lon, lat]) => lat > 40.7115, c: 'blue', label: 'Eighth Avenue Line' }, { mark: [40.8644, -73.9190], label: '207th Street' }, { mark: [40.7149, -74.0080], label: 'Chambers Street' }] },

{ date: '1932-12-27', t: 'Radio City opens', k: 'civic', at: [40.7587, -73.9787], lm: 'Rockefeller Center', wiki: 'Radio City Music Hall', span: 4,
  d: 'Radio City Music Hall, the world’s largest auditorium, opens in the first stage of Rockefeller Center. John D. Rockefeller Jr.’s complex replaces 228 buildings and 4,000 tenants; he drives the last rivet on 1 November 1939.',
  src: [WS('Radio City Music Hall'), WS('Rockefeller Center')],
  fx: [{ zone: [40.7587, -73.9787, 0.3], c: 'gold', label: 'Rockefeller Center' }, { mark: [40.7597, -73.9792], label: 'Radio City Music Hall' }, { mark: [40.7589, -73.9792], label: 'RCA Building, 1933' }] },

{ date: '1934-01-01', t: 'La Guardia takes office', k: 'crown', major: 1, at: [40.7127, -74.0059], wiki: 'Fiorello La Guardia', span: 5,
  d: 'Fiorello La Guardia, a Republican elected on a Fusion ticket, becomes mayor and curbs the Tammany Hall machine. He stays twelve years. On 19 January his parks commissioner, Robert Moses, takes office; Moses keeps the post until 1960.',
  src: [WS('Fiorello La Guardia'), MOSES],
  fx: [{ zone: [40.7127, -74.0059, 0.3], c: 'gold', label: 'City Hall' }] },

{ date: '1935-03-19', t: 'A rumour on 125th Street', k: 'people', war: 1, g: HARLEM, at: [40.8096, -73.9502], wiki: 'Harlem riot of 1935', nophoto: 1, span: 5,
  d: 'A 16-year-old caught taking a penknife at the Kress store is let go, but a rumour spreads that he has been beaten to death. Crowds smash shops along 125th Street. Three people die; damage is put at $2 million.',
  src: [WS('Harlem riot of 1935')],
  fx: [{ zone: [40.8096, -73.9502, 0.15], c: 'red', label: 'Kress store, 256 West 125th Street' }, { path: [[40.8103, -73.9519], [40.8078, -73.9455], [40.8060, -73.9415]], c: 'red', label: '125th Street, Eighth to Fifth Avenue' }] },

{ date: '1935-12-03', t: 'First Houses', k: 'civic', at: [40.7236, -73.9858], lm: 'First Houses', wiki: 'First Houses', span: 3,
  d: 'Tenants move into First Houses on East 3rd Street, the first project of the new Housing Authority and among the first public housing in the country. More than 4,000 families apply for its 122 apartments, built where tenements stood.',
  src: [WS('First Houses')],
  fx: [{ zone: [40.7236, -73.9858, 0.15], c: 'gold', label: 'First Houses' }] },

{ date: '1936-07-11', t: 'The Triborough Bridge', k: 'road', at: [40.7875, -73.9253], lm: 'Triborough Bridge', wiki: 'Triborough Bridge', nophoto: 1, span: 7,
  d: 'Begun the day after Black Thursday in 1929 and stalled by the Depression, the Triborough opens: three bridges and a viaduct joining Manhattan, the Bronx and Queens across Randalls and Wards islands. Its authority becomes the base of Robert Moses’s power.',
  src: [WS('Triborough Bridge'), MOSES],
  fx: [{ road: '^Robert F. Kennedy Bridge$', c: 'gold', label: 'Triborough Bridge' }, { mark: [40.7875, -73.9253], label: 'Randalls and Wards islands' }] },

{ y: 1936.6, disp: 'Summer 1936', t: 'Eleven swimming pools', k: 'park', at: [40.7794, -73.9219], lm: 'Astoria Pool', wiki: 'Astoria Park', nophoto: 1, whole: 1,
  d: 'Eleven great public pools, paid for by the federal Works Progress Administration, open through the summer, at a rate of about one a week. Astoria’s, the largest, holds the United States Olympic swimming trials.',
  src: [MOSES, WS('Astoria Park'), WS('McCarren Park')],
  fx: [{ mark: [40.7794, -73.9219], label: 'Astoria' }, { mark: [40.7210, -73.9520], label: 'McCarren' }, { mark: [40.6728, -74.0039], label: 'Red Hook' }, { mark: [40.6481, -74.0036], label: 'Sunset Park' },
       { mark: [40.6633, -73.9125], label: 'Betsy Head' }, { mark: [40.7197, -73.9808], label: 'Hamilton Fish' }, { mark: [40.7933, -73.9353], label: 'Thomas Jefferson' }, { mark: [40.8267, -73.9411], label: 'Jackie Robinson Park' },
       { mark: [40.8469, -73.9300], label: 'Highbridge' }, { mark: [40.8375, -73.8950], label: 'Crotona' }, { mark: [40.6372, -74.0742], label: 'Lyons Pool, Tompkinsville' }] },

{ date: '1937-12-22', t: 'The Lincoln Tunnel', k: 'road', at: [40.7620, -74.0090], lm: 'Lincoln Tunnel', wiki: 'Lincoln Tunnel', span: 5,
  d: 'The first tube of the Lincoln Tunnel opens between Weehawken and midtown Manhattan. Six sandhogs died in the first years of digging. A second tube follows in 1945 and a third in 1957.',
  src: [WS('Lincoln Tunnel')],
  fx: [{ road: '^Lincoln Tunnel$', c: 'gold', label: 'Lincoln Tunnel' }] },

{ date: '1939-02-20', t: 'The Bund at the Garden', k: 'people', at: [40.7622, -73.9872], wiki: '1939 Nazi rally at Madison Square Garden', nophoto: 1, span: 4,
  d: 'More than 20,000 people attend a rally of the pro-Nazi German American Bund at Madison Square Garden, then on Eighth Avenue at 50th Street. Some 1,700 uniformed police hold back a crowd of protesters put at up to 100,000.',
  src: [WS('1939 Nazi rally at Madison Square Garden')],
  fx: [{ zone: [40.7622, -73.9872, 0.12], c: 'red', label: 'Madison Square Garden (1925–68)' }, { zone: [40.7622, -73.9872, 0.4], c: 'white', label: 'Protesters and police lines (approximate)' }] },

{ date: '1939-04-30', t: 'The World of Tomorrow', k: 'people', major: 1, at: [40.7458, -73.8447], lm: 'World’s Fair grounds', wiki: '1939 New York World\'s Fair', span: 9,
  d: 'A World’s Fair opens at Flushing Meadows, an ash dump turned into a park. Over two seasons 45 million people come, yet it recovers only 32% of its cost. The Bronx–Whitestone Bridge, rushed to serve it, opened the day before.',
  src: [WS('1939 New York World\'s Fair'), WS('Bronx–Whitestone Bridge')],
  fx: [{ zone: [40.7458, -73.8447, 1.0], c: 'gold', label: 'World’s Fair, 1939–40' }, { road: '^Bronx–Whitestone Bridge$', c: 'white', label: 'Bronx–Whitestone Bridge' }] },

{ date: '1939-12-02', t: 'An airport on Flushing Bay', k: 'air', at: [40.7750, -73.8750], lm: 'LaGuardia Airport', wiki: 'LaGuardia Airport', nophoto: 1, span: 7,
  d: 'New York Municipal Airport, dedicated on 15 October and soon named for La Guardia, opens for business at North Beach on rubbish carted from Rikers Island. The mayor had once refused to accept Newark as the stop for a ticket reading “New York”.',
  src: [WS('LaGuardia Airport')],
  fx: [{ zone: [40.7750, -73.8750, 1.1], c: 'blue', label: 'New York Municipal Airport' }, { arrow: [[40.7911, -73.8828], [40.7850, -73.8800], [40.7780, -73.8760]], c: 'orange', label: 'Fill from Rikers Island' }] },

/* ───────────── 1940s ───────────── */
{ date: '1940-06-01', t: 'One subway system', k: 'metro', major: 1, at: [40.7127, -74.0059], wiki: 'New York City Board of Transportation', nophoto: 1, whole: 1,
  d: 'On 1 June the city takes over the privately run BMT and on 12 June the IRT, joining them to its own Independent lines under the Board of Transportation. That month the Second Avenue elevated is shut north of 59th Street.',
  src: [WS('New York City Board of Transportation'), WS('Brooklyn–Manhattan Transit Corporation'), WS('Interborough Rapid Transit Company'), WS('IRT Second Avenue Line')],
  fx: [{ metro: '^IRT (?!Dyre|Flushing Line .ext)', c: 'red', label: 'IRT' }, { metro: '^BMT (Broadway|Fourth|Sea|West|Brighton|Jamaica|Nassau|Canarsie|Myrtle|Franklin|Astoria)', c: 'yellow', label: 'BMT' }, { metro: '^IND (Eighth|Queens|Concourse|Crosstown)', where: ([lon]) => lon < -73.7932, c: 'blue', label: 'Independent lines' }, { metro: '^IND Fulton', where: ([lon]) => lon < -73.93, c: 'blue' }, { metro: '^IND Culver', where: ([lon, lat]) => lat > 40.6435, c: 'blue' }] },

{ date: '1940-12-15', t: 'The Sixth Avenue subway', k: 'metro', at: [40.7587, -73.9813], wiki: 'IND Sixth Avenue Line', span: 7,
  d: 'Trains run under Sixth Avenue from West 4th Street to Rockefeller Center, two years after the elevated line above was closed. The costliest subway in the city, it completes the original Independent system in Manhattan.',
  src: [WS('IND Sixth Avenue Line'), WS('New York City Board of Transportation')],
  fx: [{ metro: 'IND Sixth Avenue Line', where: ([lon, lat]) => lat > 40.7295, c: 'orange', label: 'Sixth Avenue Line' }, { mark: [40.7587, -73.9813], label: '47th–50th Streets–Rockefeller Center' }] },

{ date: '1942-02-09', t: 'The Normandie burns', k: 'disaster', g: WAR, at: [40.7665, -73.9999], wiki: 'SS Normandie', span: 4,
  d: 'Sparks from a welding torch light a pile of kapok life vests on the French liner Normandie, being refitted as a troopship at Pier 88. One man dies. Loaded with water from the hoses, she rolls over early next morning.',
  src: [WS('SS Normandie')],
  fx: [{ zone: [40.7665, -73.9999, 0.25], c: 'red', label: 'Pier 88: USS Lafayette, ex-Normandie' }] },

{ date: '1943-04-24', t: 'A burning ammunition ship', k: 'disaster', g: WAR, at: [40.6574, -74.0654], wiki: 'SS El Estero', span: 9,
  d: 'Fire breaks out on El Estero, loaded with 1,365 tons of munitions at Caven Point, Jersey City, beside other ammunition ships. Coast Guardsmen, tugs and two city fireboats tow her down the bay and sink her near Robbins Reef.',
  src: [WS('SS El Estero')],
  fx: [{ mark: [40.7042, -74.0492], label: 'Caven Point: the fire' }, { arrow: [[40.6930, -74.0500], [40.6760, -74.0530], [40.6574, -74.0640]], c: 'red', label: 'Towed out burning (schematic)' }, { zone: [40.6574, -74.0654, 0.3], c: 'blue', label: 'Sunk near Robbins Reef Light' }] },

{ date: '1943-08-01', t: 'A shot at the Braddock Hotel', k: 'people', war: 1, g: HARLEM, at: [40.8111, -73.9515], wiki: 'Harlem riot of 1943', nophoto: 1, span: 4,
  d: 'A policeman arresting a woman at Harlem’s Braddock Hotel shoots and wounds a Black soldier, Robert Bandy, who intervenes. Word spreads that the soldier is dead. By nine in the evening 3,000 people have gathered.',
  src: [H43],
  fx: [{ mark: [40.8111, -73.9515], label: 'Braddock Hotel, West 126th Street and Eighth Avenue' }, { mark: [40.8099, -73.9536], label: 'Sydenham Hospital: Bandy treated' }] },

{ date: '1943-08-02', t: 'Harlem’s windows broken', k: 'people', war: 1, g: HARLEM, at: [40.8110, -73.9455], wiki: 'Harlem riot of 1943', nophoto: 1, span: 6,
  d: 'Crowds break 4,495 windows and loot 1,485 stores. La Guardia tours the streets and broadcasts for calm; 6,000 city and military police and 1,500 volunteers patrol. Five or six people die and 400 to 700 are hurt, depending on the count.',
  src: [H43, ['Harlem riot, 1943 — Baruch College', 'https://www.baruch.cuny.edu/nycdata/disasters/riots-harlem_1943.html']],
  fx: [{ zone: [40.8110, -73.9455, 1.2], c: 'red', label: 'Central Harlem (approximate)' }, { path: [[40.8103, -73.9519], [40.8078, -73.9455], [40.8043, -73.9374]], c: 'red', label: '125th Street' }] },

{ date: '1944-01-29', t: 'The Missouri is launched', k: 'industry', g: WAR, at: [40.7019, -73.9689], lm: 'Brooklyn Navy Yard', wiki: 'Brooklyn Navy Yard', nophoto: 1, span: 5,
  d: 'Some 20,000 to 30,000 people watch the battleship Missouri launched at the Brooklyn Navy Yard, which employs 70,000 to 75,000 at its wartime peak, women among them for the first time. Japan surrenders on her deck in 1945. The yard closes in 1966.',
  src: [WS('Brooklyn Navy Yard'), WS('USS Missouri (BB-63)'), ['History of the Yard — Brooklyn Navy Yard', 'https://www.brooklynnavyyard.org/?p=117']],
  fx: [{ zone: [40.7019, -73.9689, 0.7], c: 'blue', label: 'Brooklyn Navy Yard' }] },

{ date: '1945-07-28', t: 'A bomber hits the tower', k: 'disaster', at: [40.7483, -73.9856], wiki: '1945 Empire State Building B-25 crash', span: 4,
  d: 'Lost in thick fog, an army B-25 flies into the north side of the Empire State Building between the 78th and 80th floors. Fourteen people die. An elevator operator, Betty Lou Oliver, survives a fall of 75 storeys in her car.',
  src: [WS('1945 Empire State Building B-25 crash')],
  fx: [{ arrow: [[40.7680, -73.9760], [40.7590, -73.9800], [40.7488, -73.9853]], c: 'red', label: 'The B-25, from the north (schematic)' }, { zone: [40.7483, -73.9856, 0.15], c: 'red', label: 'Empire State Building' }] },

{ date: '1947-04-15', t: 'Jackie Robinson plays', k: 'sport', major: 1, at: [40.6650, -73.9581], lm: 'Ebbets Field', until: 1960, wiki: 'Jackie Robinson', span: 5,
  d: 'Jackie Robinson starts at first base for the Brooklyn Dodgers at Ebbets Field and breaks the colour line of major league baseball. More than 14,000 of the 26,623 spectators are Black. He is Rookie of the Year.',
  src: [WS('Jackie Robinson')],
  fx: [{ zone: [40.6650, -73.9581, 0.2], c: 'gold', label: 'Ebbets Field' }] },

{ y: 1947.3, disp: 'April 1947', t: 'A city vaccinated', k: 'disaster', at: [40.7294, -73.9731], wiki: '1947 New York City smallpox outbreak', whole: 1,
  d: 'A traveller back from Mexico dies of smallpox, recognised only weeks later. The city vaccinates, officially, more than 6.3 million people within three weeks; a tally of press reports gives nearer 2.5 million. The outbreak stops at twelve cases and two deaths.',
  src: [WS('1947 New York City smallpox outbreak'), ['The 1947 smallpox vaccination campaign, revisited — Emerging Infectious Diseases', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3323221/']],
  fx: [{ zone: [40.7294, -73.9731, 0.3], c: 'red', label: 'Willard Parker Hospital: the first cases' }, { mark: [40.7393, -73.9753], label: 'Bellevue Hospital' }] },

{ date: '1947-08-01', t: 'Stuyvesant Town', k: 'civic', at: [40.7320, -73.9780], lm: 'Stuyvesant Town', wiki: 'Stuyvesant Town–Peter Cooper Village', span: 4,
  d: 'War veterans are the first tenants of Metropolitan Life’s Stuyvesant Town, built where 11,000 people of the Gas House District were moved out. The company refuses Black tenants, and in July a court upholds its right to do so.',
  src: [WS('Stuyvesant Town–Peter Cooper Village')],
  fx: [{ zone: [40.7320, -73.9780, 0.45], c: 'gold', label: 'Stuyvesant Town and Peter Cooper Village' }] },

{ date: '1948-04', t: 'A dump at Fresh Kills', k: 'industry', at: [40.5767, -74.1873], lm: 'Fresh Kills landfill', wiki: 'Fresh Kills Landfill', span: 12,
  d: 'The first scow of rubbish reaches the Staten Island marshes, bought by the city for a dump meant to last three years. By 1955 Fresh Kills is the largest landfill in the world. It closes in 2001.',
  src: [WS('Fresh Kills Landfill')],
  fx: [{ zone: [40.5767, -74.1873, 1.7], c: 'orange', label: 'Fresh Kills' }, { arrow: [[40.6500, -74.0850], [40.6480, -74.1100], [40.6430, -74.1500], [40.6440, -74.1880], [40.6320, -74.2020], [40.6140, -74.2020], [40.5900, -74.2060], [40.5750, -74.2090], [40.5720, -74.1960]], c: 'white', label: 'Garbage scows (route schematic)' }] },

{ date: '1948-07-01', t: 'Idlewild, and the ten-cent ride', k: 'air', at: [40.6397, -73.7789], lm: 'Idlewild Airport', until: 1963, wiki: 'John F. Kennedy International Airport', nophoto: 1, span: 10,
  d: 'The first flight leaves New York International Airport, built on the marshes of Jamaica Bay and always called Idlewild after the golf course it covered. The same day the subway fare rises to ten cents, after 44 years at five.',
  src: [WS('John F. Kennedy International Airport'), WS('New York City transit fares')],
  fx: [{ zone: [40.6397, -73.7789, 2.4], c: 'blue', label: 'Idlewild' }] },

/* ───────────── 1950s ───────────── */
{ date: '1950-05-25', t: 'The Brooklyn–Battery Tunnel', k: 'road', at: [40.6930, -74.0135], lm: 'Brooklyn–Battery Tunnel', wiki: 'Brooklyn–Battery Tunnel', span: 6,
  d: 'The longest underwater road tunnel in the country, begun in 1940 and delayed by the war, opens between the Battery and Red Hook. Robert Moses had wanted a bridge; the Army engineers rejected it as a danger to shipping.',
  src: [WS('Brooklyn–Battery Tunnel')],
  fx: [{ road: '^Brooklyn–Battery Tunnel$', c: 'gold', label: 'Brooklyn–Battery Tunnel' }] },

{ date: '1952-10-09', t: 'The United Nations moves in', k: 'crown', major: 1, at: [40.7494, -73.9681], lm: 'United Nations', wiki: 'Headquarters of the United Nations', span: 4,
  d: 'The headquarters of the United Nations is completed on the East River, where slaughterhouses stood. John D. Rockefeller Jr. gave $8.5 million for the land in 1946. The Assembly had been meeting in the old World’s Fair building in Flushing.',
  src: [WS('Headquarters of the United Nations'), WS('United Nations Secretariat Building')],
  fx: [{ zone: [40.7494, -73.9681, 0.3], c: 'blue', label: 'UN headquarters' }, { mark: [40.7458, -73.8467], label: 'Flushing Meadows: Assembly, 1946–50' }] },

{ date: '1953-07-25', t: 'The subway token', k: 'metro', at: [40.6910, -73.9900], wiki: 'New York City Transit Authority', nophoto: 1, whole: 1,
  d: 'The new Transit Authority, which took over the subways and buses on 15 June, raises the fare from ten cents to fifteen and introduces a token to pay it. Tokens, in several designs, stay in use until 2003.',
  src: [WS('New York City Transit Authority'), WS('New York City transit fares')],
  fx: [{ metro: '^(IRT|BMT|IND) (?!Archer|Second|63rd|Flushing Line .ext|Rockaway)', c: 'gold', label: 'The system on tokens' }] },

{ date: '1954-11-12', t: 'Ellis Island closes', k: 'people', at: [40.6994, -74.0397], lm: 'Ellis Island', wiki: 'Ellis Island', span: 5,
  d: 'The last detainee, a Norwegian seaman, leaves Ellis Island and the station shuts. About 12 million immigrants passed through it after 1892. It becomes part of the Statue of Liberty National Monument in 1965.',
  src: [WS('Ellis Island')],
  fx: [{ zone: [40.6994, -74.0397, 0.3], c: 'gold', label: 'Ellis Island' }, { mark: [40.6892, -74.0444], label: 'Statue of Liberty' }] },

{ date: '1955-05-12', t: 'The last Manhattan El', k: 'rail', at: [40.7332, -73.9868], wiki: 'IRT Third Avenue Line', span: 11,
  d: 'The Third Avenue Elevated closes between Chatham Square and 149th Street, ending elevated service in Manhattan. The whole East Side is left with one subway, under Lexington Avenue. The Bronx section runs until 1973.',
  src: [WS('IRT Third Avenue Line')],
  fx: [{ path: [[40.7140, -73.9976], [40.7271, -73.9916], [40.7332, -73.9868], [40.7464, -73.9790], [40.7627, -73.9660], [40.7780, -73.9545], [40.7948, -73.9425], [40.8043, -73.9355], [40.8104, -73.9261], [40.8161, -73.9177]], c: 'red', dash: 1, label: 'Third Avenue El (schematic)' }] },

{ date: '1955-11-05', t: 'The Cross Bronx Expressway', k: 'road', at: [40.8370, -73.8700], wiki: 'Cross Bronx Expressway', nophoto: 1, span: 11,
  d: 'The section east of the Bronx River Parkway opens on an expressway Robert Moses is cutting through the Bronx. The stretch through Tremont follows in 1961, the last link to Manhattan in 1963. City Hall now says about 40,000 people lost their homes.',
  src: [WS('Cross Bronx Expressway'), ['Reimagine the Cross Bronx study, 2022 — City of New York', 'https://www.nyc.gov/mayors-office/news/2022/12/mayor-adams-kicks-off-landmark-study-reimagine-cross-bronx-expressway']],
  fx: [{ road: '^Cross Bronx Expressway$', c: 'red', label: 'Cross Bronx Expressway' }, { zone: [40.8469, -73.8998, 0.6], c: 'orange', label: 'Tremont' }] },

{ date: '1956-04-26', t: 'The first container ship', k: 'industry', at: [40.6943, -74.1324], lm: 'Port Newark', wiki: 'SS Ideal X', nophoto: 1, span: 12,
  d: 'The converted tanker Ideal X leaves Port Newark for Houston with 58 truck-sized containers on deck. A container terminal built next door at Elizabeth takes the port’s trade from the piers of Manhattan and Brooklyn.',
  src: [WS('SS Ideal X'), WS('Port Newark–Elizabeth Marine Terminal')],
  fx: [{ zone: [40.6943, -74.1324, 0.8], c: 'blue', label: 'Port Newark' }, { path: [[40.6900, -74.1200], [40.6550, -74.1450], [40.6435, -74.1400], [40.6480, -74.1000], [40.6400, -74.0600], [40.6070, -74.0450], [40.5400, -74.0300]], c: 'blue', label: 'Out to sea (schematic)' }] },

{ date: '1956-06-28', t: 'The subway to the Rockaways', k: 'metro', at: [40.6080, -73.8158], wiki: 'IND Rockaway Line', span: 14,
  d: 'Subway trains cross Jamaica Bay to the ocean beaches. The Long Island Rail Road gave up the line when fire destroyed its wooden trestle in May 1950; the city bought and rebuilt it.',
  src: [WS('IND Rockaway Line'), ['IND Rockaway Line — nycsubway.org', 'https://www.nycsubway.org/wiki/IND_Rockaway_Line']],
  fx: [{ metro: 'IND Rockaway Line', where: ([lon]) => lon < -73.7605, c: 'blue', label: 'Rockaway Line' }, { mark: [40.6754, -73.8719], label: 'Euclid Avenue' }, { mark: [40.5808, -73.8361], label: 'Rockaway Park' }] },

{ date: '1957-09-24', t: 'The Dodgers and Giants go', k: 'sport', major: 1, at: [40.6650, -73.9581], wiki: 'Ebbets Field', nophoto: 1, whole: 1,
  d: 'Only 6,702 people see the Dodgers’ last game at Ebbets Field. Their owner, Walter O’Malley, could not agree on a new stadium site with Robert Moses; they go to Los Angeles and the Giants, five days later, leave for San Francisco.',
  src: [['Ebbets Field: last game — Retrosheet', 'https://www.retrosheet.org/ballparks/ebbets_field_last.htm'], ['Dodgers win final game at Ebbets Field — SABR', 'https://sabr.org/gamesproj/game/september-24-1957-dodgers-win-final-game-at-ebbets-field/'], WS('Ebbets Field'), WS('1957 Major League Baseball season')],
  fx: [{ zone: [40.6650, -73.9581, 0.4], c: 'red', label: 'Ebbets Field: demolished 1960' }, { zone: [40.8317, -73.9372, 0.4], c: 'red', label: 'Polo Grounds: demolished 1964' }] },

{ date: '1958-05-22', t: 'The Seagram Building', k: 'civic', at: [40.7586, -73.9722], lm: 'Seagram Building', wiki: 'Seagram Building', span: 3,
  d: 'Mies van der Rohe’s bronze and glass tower, designed with Philip Johnson, stands back from Park Avenue behind an open granite plaza. The city’s zoning rules of 1961 reward other builders with extra floors for doing the same.',
  src: [WS('Seagram Building'), WS('1961 Zoning Resolution')],
  fx: [{ zone: [40.7586, -73.9722, 0.12], c: 'gold', label: 'Seagram Building and plaza' }, { mark: [40.7597, -73.9728], label: 'Lever House' }] },

{ y: 1958.85, disp: 'Autumn 1958', t: 'Cars out of Washington Square', k: 'park', at: [40.7308, -73.9973], wiki: 'Washington Square Park', nophoto: 1, span: 3,
  d: 'Greenwich Village residents led by Shirley Hayes, with Jane Jacobs among them, defeat Robert Moses’s plan to drive Fifth Avenue through Washington Square. A trial closing in 1958 becomes permanent in August 1959.',
  src: [WS('Washington Square Park')],
  fx: [{ zone: [40.7308, -73.9973, 0.2], c: 'green', label: 'Washington Square Park' }, { path: [[40.7326, -73.9962], [40.7308, -73.9973], [40.7290, -73.9984]], c: 'red', dash: 1, label: 'Planned roadway (schematic)' }] },

{ date: '1959-05-14', t: 'Ground broken at Lincoln Square', k: 'civic', at: [40.7725, -73.9839], lm: 'Lincoln Center', wiki: 'Lincoln Center', span: 4,
  d: 'President Eisenhower breaks ground for Lincoln Center, a campus for opera, music and dance. To clear the land some 7,000 families and 800 businesses of San Juan Hill are moved out.',
  src: [WS('Lincoln Center'), ['Legacies of San Juan Hill — Lincoln Center', 'https://lincolncenter.org/feature/legacies-of-san-juan-hill/a/about'], WS('San Juan Hill, Manhattan')],
  fx: [{ zone: [40.7725, -73.9839, 0.3], c: 'gold', label: 'Lincoln Center' }, { zone: [40.7725, -73.9860, 0.55], c: 'orange', label: 'San Juan Hill (approximate)' }] },

{ date: '1959-10-21', t: 'The Guggenheim', k: 'edu', at: [40.7831, -73.9589], lm: 'Guggenheim Museum', wiki: 'Solomon R. Guggenheim Museum', span: 3,
  d: 'The Guggenheim Museum opens in Frank Lloyd Wright’s spiral of concrete on Fifth Avenue, sixteen years after he was asked to design it and six months after his death.',
  src: [WS('Solomon R. Guggenheim Museum'), ['Guggenheim Museum opens in New York City — History', 'https://www.history.com/this-day-in-history/october-21/guggenheim-museum-opens-in-new-york-city']],
  fx: [{ zone: [40.7831, -73.9589, 0.15], c: 'gold', label: 'Guggenheim Museum' }] },

/* ───────────── 1960s ───────────── */
{ date: '1960-12-16', t: 'Two airliners collide', k: 'disaster', at: [40.6771, -73.9737], wiki: '1960 New York mid-air collision', nophoto: 1, span: 20,
  d: 'A United DC-8 bound for Idlewild strikes a TWA Constellation bound for LaGuardia. One falls on Miller Field, Staten Island, the other on Seventh Avenue and Sterling Place in Park Slope. All 128 aboard and six people on the ground die.',
  src: [WS('1960 New York mid-air collision')],
  fx: [{ zone: [40.5642, -74.0956, 0.5], c: 'red', label: 'Miller Field: TWA 266' }, { zone: [40.6771, -73.9737, 0.4], c: 'red', label: 'Park Slope: United 826' }, { arrow: [[40.5642, -74.0956], [40.6200, -74.0350], [40.6750, -73.9765]], c: 'orange', label: 'The DC-8 after the collision (schematic)' }] },

{ date: '1962-12-11', t: 'An expressway is stopped', k: 'road', at: [40.7205, -73.9990], wiki: 'Lower Manhattan Expressway', nophoto: 1, span: 4,
  d: 'The Board of Estimate votes unanimously to block the Lower Manhattan Expressway, which would have evicted some 2,000 families. Jane Jacobs led the opposition. The road is revived several times and finally cancelled in 1971.',
  src: [['NYC authorities jettison plans for expressway — History', 'https://web.archive.org/web/2015/http://www.history.com/this-day-in-history/nyc-authorities-jettison-plans-for-expressway-across-lower-manhattan'], WS('Lower Manhattan Expressway'), WS('Jane Jacobs')],
  fx: [{ path: [[40.7255, -74.0085], [40.7225, -74.0025], [40.7205, -73.9965], [40.7185, -73.9880], [40.7160, -73.9800]], c: 'red', dash: 1, label: 'Planned route to the Williamsburg Bridge (schematic)' }, { path: [[40.7205, -73.9965], [40.7160, -73.9945]], c: 'red', dash: 1, label: 'Branch to the Manhattan Bridge (schematic)' }] },

{ date: '1963-10-28', t: 'Pennsylvania Station comes down', k: 'rail', major: 1, at: [40.7506, -73.9936], wiki: 'Pennsylvania Station (1910–1963)', span: 4,
  d: 'Wreckers start on the great station of 1910. The railroad has sold the air above it for a new Madison Square Garden, opened in 1968, and the trains stay in the basement. The loss gives birth to the city’s preservation movement.',
  src: [WS('Pennsylvania Station (1910–1963)'), WS('Madison Square Garden')],
  fx: [{ zone: [40.7506, -73.9936, 0.15], c: 'red', label: 'Pennsylvania Station' }] },

{ date: '1964-02-03', t: 'The school boycott', k: 'edu', at: [40.6910, -73.9900], wiki: 'New York City school boycott', whole: 1,
  d: 'About 460,000 pupils stay away for a day to protest against segregation in the city’s schools: more people than joined the March on Washington. Bayard Rustin directs it. Marchers go to the Board of Education in Brooklyn.',
  src: [WS('New York City school boycott'), ['The school boycott of 1964 — WNYC', 'https://www.wnyc.org/story/school-boycott-1964/']],
  fx: [{ zone: [40.6910, -73.9900, 0.4], c: 'gold', label: 'Board of Education, 110 Livingston Street' }, { mark: [40.7127, -74.0059], label: 'City Hall' }] },

{ date: '1964-04-22', t: 'A fair and a ballpark', k: 'people', at: [40.7464, -73.8450], lm: 'Unisphere', wiki: '1964 New York World\'s Fair', span: 6,
  d: 'A second World’s Fair opens at Flushing Meadows around the steel Unisphere. Over 51 million people come in two seasons, against 70 million forecast. Five days earlier the Mets played their first game at Shea Stadium next door.',
  src: [WS('1964 New York World\'s Fair'), WS('Shea Stadium')],
  fx: [{ zone: [40.7464, -73.8450, 1.0], c: 'gold', label: 'World’s Fair, 1964–65' }, { zone: [40.7555, -73.8481, 0.3], c: 'blue', label: 'Shea Stadium' }] },

{ date: '1964-07-16', t: 'A boy shot in Yorkville', k: 'people', g: SUMMER64, at: [40.7722, -73.9578], wiki: 'Harlem riot of 1964', nophoto: 1, span: 5,
  d: 'An off-duty police lieutenant shoots dead James Powell, 15, opposite his summer school on East 76th Street. The officer says the boy had a knife; witnesses dispute it. Hundreds of his fellow pupils protest.',
  src: [H64],
  fx: [{ zone: [40.7722, -73.9578, 0.2], c: 'red', label: 'East 76th Street' }] },

{ date: '1964-07-18', t: 'Harlem in revolt', k: 'people', war: 1, g: SUMMER64, at: [40.8086, -73.9494], wiki: 'Harlem riot of 1964', nophoto: 1, span: 6,
  d: 'On a day of 92-degree heat, after Powell’s funeral, a march on a Harlem police station turns into fighting. Bottles and bricks are thrown, and a petrol bomb hits a police car near the Hotel Theresa; police draw their guns and some fire.',
  src: [H64],
  fx: [{ zone: [40.8086, -73.9494, 0.8], c: 'red', label: 'Central Harlem (approximate)' }, { mark: [40.8086, -73.9494], label: 'Hotel Theresa' }] },

{ date: '1964-07-21', t: 'Bedford-Stuyvesant', k: 'people', war: 1, g: SUMMER64, at: [40.6804, -73.9502], wiki: 'Harlem riot of 1964', nophoto: 1, span: 6,
  d: 'The unrest crosses to Brooklyn, where crowds and police clash around Fulton Street and Nostrand Avenue. When it ends on 22 July one person is dead, 118 are injured and 465 have been arrested.',
  src: [H64],
  fx: [{ zone: [40.6804, -73.9502, 0.8], c: 'red', label: 'Fulton Street and Nostrand Avenue' }] },

{ date: '1964-11-21', t: 'The Verrazzano Bridge', k: 'road', major: 1, at: [40.6064, -74.0456], lm: 'Verrazzano-Narrows Bridge', wiki: 'Verrazzano-Narrows Bridge', span: 9,
  d: 'Othmar Ammann’s bridge over the Narrows, with the longest span in the world until 1981, joins Staten Island to Brooklyn. People in Bay Ridge had long fought the loss of homes to its approaches. A lower deck opens in 1969.',
  src: [WS('Verrazzano-Narrows Bridge')],
  fx: [{ road: '^Verrazzano–Narrows Bridge$', c: 'gold', label: 'Verrazzano-Narrows Bridge' }, { mark: [40.6061, -74.0308], label: 'Fort Hamilton' }, { mark: [40.6050, -74.0567], label: 'Fort Wadsworth' }] },

{ date: '1965-02-21', t: 'Malcolm X is killed', k: 'people', major: 1, at: [40.8392, -73.9406], lm: 'Audubon Ballroom', wiki: 'Assassination of Malcolm X', nophoto: 1, span: 4,
  d: 'Malcolm X, 39, is shot as he begins to speak to 400 people at the Audubon Ballroom in Washington Heights. Three members of the Nation of Islam are convicted; two of them are cleared in 2021.',
  src: [WS('Assassination of Malcolm X')],
  fx: [{ zone: [40.8392, -73.9406, 0.2], c: 'red', label: 'Audubon Ballroom' }] },

{ date: '1965-04-19', t: 'The Landmarks Law', k: 'civic', at: [40.7127, -74.0059], wiki: 'New York City Landmarks Preservation Commission', nophoto: 1, whole: 1,
  d: 'Mayor Wagner signs a law giving the Landmarks Preservation Commission power to protect buildings, eighteen months after demolition began at Penn Station.',
  src: [['The Landmarks Law: saving the past for half a century — WNYC', 'https://wnyc.org/story/new-york-city-landmarks-law-saving-past-half-century'], WS('New York City Landmarks Preservation Commission')],
  fx: [{ mark: [40.7127, -74.0059], label: 'City Hall: the signing' }, { mark: [40.7506, -73.9936], label: 'Penn Station: lost' }, { mark: [40.7528, -73.9772], label: 'Grand Central: protected 1967' }] },

{ date: '1965-11-09', t: 'The lights go out', k: 'tech', at: [40.7575, -73.9858], wiki: 'Northeast blackout of 1965', nophoto: 1, whole: 1,
  d: 'At 5:27 pm, in the evening rush, a relay tripped near Niagara Falls puts out most of the city; Staten Island and parts of Brooklyn are spared. More than 800,000 people are trapped in the subway. A full moon helps the rest home.',
  src: [WS('Northeast blackout of 1965')],
  fx: [{ zone: [40.7700, -73.9300, 13], c: 'purple', label: 'Without power' }, { zone: [40.5800, -74.1500, 6], c: 'yellow', label: 'Staten Island: lights stay on' }] },

{ date: '1966-01-01', t: 'Twelve days without subways', k: 'metro', at: [40.7127, -74.0059], wiki: '1966 New York City transit strike', whole: 1,
  d: 'On John Lindsay’s first day as mayor 33,000 transit workers strike and stop the subways and buses until 13 January. Their leader, Mike Quill, is jailed for defying the courts, and dies weeks after winning.',
  src: [WS('1966 New York City transit strike')],
  fx: [{ metro: '^(IRT|BMT|IND) (?!Archer|Second|63rd|Flushing Line .ext)', c: 'red', label: 'Shut, 1–13 January' }] },

{ date: '1967-07-12', t: 'An arrest in Newark', k: 'people', war: 1, g: NEWARK67, at: [40.7304, -74.1907], wiki: '1967 Newark riots', nophoto: 1, span: 6,
  d: 'Two white policemen arrest a Black cab driver, John William Smith. He says they beat him; they say he attacked them. People of the Hayes Homes see him dragged into the Fourth Precinct station, and a crowd gathers outside.',
  src: [NEWARK, LILLEY],
  fx: [{ zone: [40.7304, -74.1907, 0.3], c: 'red', label: 'Fourth Precinct, 17th Avenue, and Hayes Homes' }] },

{ date: '1967-07-13', t: 'Springfield Avenue burns', k: 'people', war: 1, g: NEWARK67, at: [40.7347, -74.1880], wiki: '1967 Newark riots', nophoto: 1, span: 6,
  d: 'After a rally at the station its windows are broken, and looting and fire spread down Springfield Avenue, the Central Ward’s shopping street. Early on the 14th the police are told to fire if necessary, and the mayor calls the governor.',
  src: [NEWARK, LILLEY],
  fx: [{ path: [[40.7369, -74.1766], [40.7362, -74.1806], [40.7347, -74.1880], [40.7335, -74.1945], [40.7317, -74.2040]], c: 'red', label: 'Springfield Avenue' }, { zone: [40.7330, -74.1880, 0.9], c: 'orange', label: 'Central Ward' }] },

{ date: '1967-07-14', t: 'The Guard in Newark', k: 'battle', war: 1, g: NEWARK67, at: [40.7317, -74.1742], wiki: '1967 Newark riots', nophoto: 1, span: 9,
  d: 'Nearly 3,500 National Guardsmen, 5,367 by Monday, occupy Newark with armoured vehicles and open fire on a high-rise in search of snipers. By 17 July at least 26 people are dead, a police officer and a firefighter among them, and over 700 are injured.',
  src: [NEWARK, LILLEY],
  fx: [{ zone: [40.7320, -74.1880, 1.8], c: 'red', label: 'Newark under the National Guard (approximate)' }, { mark: [40.7317, -74.1742], label: 'City Hall' }] },

{ date: '1968-04-23', t: 'Columbia is occupied', k: 'edu', at: [40.8068, -73.9617], wiki: 'Columbia University protests of 1968', span: 4,
  d: 'Students protest against war research and a gymnasium planned in Morningside Park, with separate levels for the university and Harlem, and seize Hamilton Hall. Police clear the campus on 30 April, arresting over 700. The gym is abandoned.',
  src: [WS('Columbia University protests of 1968')],
  fx: [{ zone: [40.8075, -73.9620, 0.3], c: 'red', label: 'Columbia: occupied buildings' }, { zone: [40.8065, -73.9582, 0.2], c: 'green', label: 'Morningside Park: the gym site' }] },

{ date: '1968-09-09', t: 'The teachers’ strike', k: 'edu', at: [40.6782, -73.9158], wiki: 'New York City teachers\' strike of 1968', nophoto: 1, span: 12,
  d: 'When a community board in mostly Black Ocean Hill–Brownsville removes teachers, nearly all Jewish, the union strikes across the city. Over a million pupils lose 36 school days before the state takes over the district on 17 November.',
  src: [WS('New York City teachers\' strike of 1968')],
  fx: [{ zone: [40.6730, -73.9110, 1.2], c: 'orange', label: 'Ocean Hill–Brownsville district (approximate)' }, { mark: [40.6782, -73.9158], label: 'Junior High School 271' }] },

{ date: '1969-06-28', t: 'The raid on the Stonewall', k: 'people', major: 1, war: 1, g: STONEWALL, at: [40.7338, -74.0021], lm: 'Stonewall Inn', wiki: 'Stonewall riots', nophoto: 1, span: 3,
  d: 'At 1:20 am police raid the Stonewall Inn, a Mafia-run gay bar on Christopher Street with some 200 people inside. The crowd outside does not go home. It fights back, and the police barricade themselves in the bar.',
  src: [STONE],
  fx: [{ zone: [40.7338, -74.0021, 0.12], c: 'red', label: 'Stonewall Inn' }, { mark: [40.7339, -74.0022], label: 'Christopher Park' }] },

{ date: '1969-06-29', t: 'Six days on Christopher Street', k: 'people', war: 1, g: STONEWALL, at: [40.7339, -74.0022], wiki: 'Stonewall riots', nophoto: 1, span: 3,
  d: 'Crowds return the next night and fight the riot police through the Village. Trouble flares again on Wednesday. Within months activists have founded the Gay Liberation Front and other groups; in 2016 the site becomes a national monument.',
  src: [STONE],
  fx: [{ zone: [40.7339, -74.0022, 0.4], c: 'red', label: 'Streets around Christopher Park' }] },

{ date: '1969-10-16', t: 'The Miracle Mets', k: 'sport', at: [40.7555, -73.8481], lm: 'Shea Stadium', until: 2009, wiki: '1969 World Series', span: 5,
  d: 'The Mets, founded in 1962 to fill the gap left by the Dodgers and Giants, beat the Baltimore Orioles 5–3 at Shea Stadium. They are the first expansion team to win the World Series.',
  src: [WS('1969 World Series'), WS('Shea Stadium')],
  fx: [{ zone: [40.7555, -73.8481, 0.3], c: 'gold', label: 'Shea Stadium' }] },

/* ───────────── 1970s ───────────── */
{ date: '1970-05-08', t: 'The Hard Hat Riot', k: 'people', war: 1, at: [40.7072, -74.0103], wiki: 'Hard Hat Riot', nophoto: 1, span: 4,
  d: 'Some 400 construction workers, many from the World Trade Center site, attack students mourning four dead at Kent State. They go on to besiege City Hall, where the flag flies at half-staff. Between 70 and 100 people are injured.',
  src: [WS('Hard Hat Riot'), ['Hard Hat Riots — NYC Municipal Archives', 'https://www.archives.nyc/blog/tag/Hard+Hat+Riots']],
  fx: [{ zone: [40.7072, -74.0103, 0.15], c: 'red', label: 'Federal Hall' }, { arrow: [[40.7072, -74.0103], [40.7095, -74.0098], [40.7127, -74.0063]], c: 'red', label: 'To City Hall (schematic)' }, { mark: [40.7114, -74.0050], label: 'Pace University' }] },

{ date: '1970-06-28', t: 'The first Pride march', k: 'people', g: STONEWALL, at: [40.7719, -73.9750], wiki: 'NYC Pride March', nophoto: 1, span: 8,
  d: 'A year after Stonewall, Christopher Street Liberation Day is marked by a march of 51 blocks from Sheridan Square to the Sheep Meadow in Central Park. It becomes the city’s annual Pride march.',
  src: [WS('NYC Pride March')],
  fx: [{ arrow: [[40.7338, -74.0021], [40.7375, -73.9971], [40.7497, -73.9878], [40.7640, -73.9775], [40.7719, -73.9750]], c: 'pink', label: 'Christopher Street to Central Park (schematic)' }] },

{ date: '1971-10-18', t: 'The Knapp Commission', k: 'civic', at: [40.7127, -74.0059], wiki: 'Knapp Commission', nophoto: 1, span: 5,
  d: 'Public hearings open on police corruption, exposed by the officers Frank Serpico and David Durk. The commission, named by Mayor Lindsay after a newspaper investigation, reports in December 1972 that graft is widespread in the department.',
  src: [WS('Knapp Commission')],
  fx: [{ mark: [40.7127, -74.0059], label: 'City Hall' }] },

{ date: '1972-10-27', t: 'Digging under Second Avenue', k: 'metro', at: [40.7884, -73.9437], wiki: 'Second Avenue Subway', nophoto: 1, span: 9,
  d: 'Governor Rockefeller and Mayor Lindsay break ground at 103rd Street for the subway promised since the elevated lines came down. Only a few short tunnels are dug before money runs out in 1975. Trains do not run until 2017.',
  src: [WS('Second Avenue Subway'), ['Second Avenue Subway: timeline — nycsubway.org', 'https://nycsubway.org/wiki/Second_Avenue_Subway:_Timeline'], ['A brief history of the Second Avenue line — WNYC', 'https://www.wnyc.org/story/brief-history-2nd-avenue-subway-line/']],
  fx: [{ zone: [40.7884, -73.9437, 0.25], c: 'gold', label: 'Groundbreaking, 103rd Street' }, { path: [[40.8043, -73.9355], [40.7884, -73.9437], [40.7688, -73.9584], [40.7440, -73.9765], [40.7234, -73.9899], [40.7140, -73.9976]], c: 'white', dash: 1, label: 'Planned line (schematic)' }] },

{ date: '1973-04-04', t: 'The Twin Towers', k: 'civic', major: 1, at: [40.7117, -74.0125], lm: 'World Trade Center', until: 2001, wiki: 'World Trade Center (1973–2001)', span: 4,
  d: 'The Port Authority dedicates the World Trade Center, two 110-storey towers by Minoru Yamasaki where the electronics shops of Radio Row stood. The north tower, 1,368 feet, overtook the Empire State Building in 1970.',
  src: [WS('World Trade Center (1973–2001)'), WS('Empire State Building')],
  fx: [{ zone: [40.7117, -74.0125, 0.25], c: 'gold', label: 'World Trade Center' }] },

{ date: '1973-08-11', t: 'A party on Sedgwick Avenue', k: 'people', at: [40.8472, -73.9244], lm: 'Birthplace of hip-hop', wiki: '1520 Sedgwick Avenue', span: 4,
  d: 'Cindy Campbell hires the recreation room of 1520 Sedgwick Avenue in the Bronx for a back-to-school party; girls pay 25 cents, boys 50. Her brother Clive, DJ Kool Herc, plays the records. Hip-hop counts its birthday from that night.',
  src: [WS('1520 Sedgwick Avenue')],
  fx: [{ zone: [40.8472, -73.9244, 0.15], c: 'pink', label: '1520 Sedgwick Avenue' }, { road: '^Cross Bronx Expressway$', c: 'white', label: 'Cross Bronx Expressway' }] },

{ date: '1973-12-15', t: 'The West Side Highway collapses', k: 'road', at: [40.7415, -74.0088], wiki: 'West Side Elevated Highway', nophoto: 1, span: 9,
  d: 'Part of the elevated highway near Gansevoort Street collapses under a loaded dump truck, and the road is closed. Joggers and cyclists take it over while the city argues for years about Westway, a buried interstate on new land in the Hudson.',
  src: [WS('West Side Elevated Highway')],
  fx: [{ zone: [40.7415, -74.0088, 0.2], c: 'red', label: 'The collapse' }, { path: [[40.7055, -74.0170], [40.7180, -74.0130], [40.7330, -74.0103], [40.7415, -74.0088], [40.7570, -74.0045], [40.7715, -73.9945]], c: 'orange', dash: 1, label: 'Elevated highway (schematic)' }] },

{ date: '1975-06-10', t: 'The city runs out of money', k: 'crown', major: 1, g: CRISIS, at: [40.7127, -74.0059], wiki: '1975 New York City fiscal crisis', whole: 1,
  d: 'With $14 billion of debt and no bank willing to lend, New York cannot pay its bills. The state creates the Municipal Assistance Corporation to borrow in its place; in September a control board takes charge of the city’s budget.',
  src: [FISCAL],
  fx: [{ zone: [40.7127, -74.0059, 0.5], c: 'red', label: 'City Hall' }, { mark: [40.7069, -74.0111], label: 'Wall Street: no buyers for city bonds' }] },

{ date: '1975-10-30', t: 'Ford to City: Drop Dead', k: 'crown', g: CRISIS, at: [40.7497, -73.9731], wiki: 'Ford to City: Drop Dead', nophoto: 1, span: 6,
  d: 'On 29 October President Ford says he will veto any federal rescue. Next day’s Daily News headline puts it in words he never spoke. After a backlash he signs a law lending the city $2.3 billion, repaid with interest.',
  src: [WS('Ford to City: Drop Dead'), FISCAL],
  fx: [{ mark: [40.7497, -73.9731], label: 'Daily News Building, East 42nd Street' }, { mark: [40.7127, -74.0059], label: 'City Hall' }] },

{ y: 1976.68, disp: 'Autumn 1976', t: 'Free college ends', k: 'edu', g: CRISIS, at: [40.8198, -73.9500], wiki: 'City University of New York', nophoto: 1, whole: 1,
  d: 'The price of the rescue includes the city’s free colleges: the City University charges tuition for the first time. City jobs and services have been cut, salaries frozen, some hospitals and fire stations closed and the subway fare raised.',
  src: [WS('City University of New York'), FISCAL],
  fx: [{ mark: [40.8198, -73.9500], label: 'City College' }, { mark: [40.7685, -73.9648], label: 'Hunter College' }, { mark: [40.6310, -73.9525], label: 'Brooklyn College' }, { mark: [40.7366, -73.8203], label: 'Queens College' }] },

{ date: '1977-07-13', t: 'The night the power failed', k: 'tech', major: 1, war: 1, g: BLACKOUT, at: [40.7575, -73.9858], wiki: 'New York City blackout of 1977', whole: 1,
  d: 'Lightning strikes lines north of the city from 8:34 pm, and by 9:37 the whole Con Edison system is down. In a heat wave, in a city short of money and police, looting and fires begin.',
  src: [DARK],
  fx: [{ arrow: [[40.9700, -73.8900], [40.9000, -73.8900], [40.8200, -73.9300]], c: 'yellow', label: 'Power lines from the north' }, { zone: [40.7200, -73.9400, 15], c: 'purple', label: 'Without power' }] },

{ date: '1977-07-14', t: 'Broadway, Bushwick, on fire', k: 'disaster', war: 1, g: BLACKOUT, at: [40.6896, -73.9222], wiki: 'New York City blackout of 1977', nophoto: 1, span: 8,
  d: 'Along Broadway, between Bushwick and Bedford-Stuyvesant, 134 stores are looted and 45 of them burned. In Crown Heights 75 more are hit. Some 25 fires are still burning in Bushwick next morning.',
  src: [DARK],
  fx: [{ path: [[40.6970, -73.9353], [40.6934, -73.9290], [40.6896, -73.9222], [40.6863, -73.9165], [40.6829, -73.9105], [40.6792, -73.9034]], c: 'red', label: 'Broadway, Brooklyn' }, { zone: [40.6970, -73.9170, 0.9], c: 'orange', label: 'Bushwick' }, { zone: [40.6694, -73.9422, 0.6], c: 'orange', label: 'Crown Heights' }] },

{ y: 1977.5383, disp: '14 July 1977', t: 'Counting the damage', k: 'civic', g: BLACKOUT, at: [40.7127, -74.0059], wiki: 'New York City blackout of 1977', nophoto: 1, whole: 1,
  d: 'Power is not fully back until late in the day. Police have made the largest mass arrest in the city’s history: 3,776 people by one count, 4,500 by another. Some 1,616 stores are damaged, 1,037 fires fought and 550 officers hurt.',
  src: [DARK],
  fx: [{ zone: [40.6970, -73.9170, 1.2], c: 'red', label: 'Bushwick' }, { zone: [40.6694, -73.9422, 1.0], c: 'red', label: 'Crown Heights' }, { mark: [40.7127, -74.0059], label: 'City Hall' }] },

{ date: '1977-10-05', t: 'The president on Charlotte Street', k: 'people', at: [40.8346, -73.8926], lm: 'Charlotte Street', wiki: 'South Bronx', nophoto: 1, span: 6,
  d: 'Jimmy Carter walks among the rubble of Charlotte Street. Arson and abandonment emptied the South Bronx in the 1970s: seven census tracts lost more than 97% of their buildings. By 1985 suburban-style houses stand on the street.',
  src: [WS('South Bronx'), WS('The Bronx'), ['Exchange with reporters following a tour of the South Bronx — American Presidency Project', 'https://www.presidency.ucsb.edu/documents/new-york-city-exchange-with-reporters-following-tour-the-south-bronx'], ['South Bronx renewal, 1985 — Christian Science Monitor', 'https://www.csmonitor.com/1985/0507/zbronx.html']],
  fx: [{ zone: [40.8346, -73.8926, 0.25], c: 'red', label: 'Charlotte Street' }, { zone: [40.8260, -73.9020, 1.8], c: 'orange', label: 'South Bronx: arson and abandonment (approximate)' }] },

{ date: '1977-11-08', t: 'Koch is elected', k: 'crown', at: [40.7127, -74.0059], wiki: 'Ed Koch', span: 6,
  d: 'Congressman Ed Koch of Greenwich Village, who beat Mayor Beame and Mario Cuomo in the Democratic primary, beats Cuomo again in the general election. He takes office in January 1978 and serves three terms.',
  src: [WS('1977 New York City mayoral election'), WS('Ed Koch')],
  fx: [{ zone: [40.7127, -74.0059, 0.3], c: 'gold', label: 'City Hall' }] },

{ date: '1978-06-26', t: 'Grand Central is saved', k: 'rail', at: [40.7528, -73.9772], lm: 'Grand Central Terminal', wiki: 'Penn Central Transportation Co. v. New York City', nophoto: 1, span: 3,
  d: 'The Supreme Court upholds the Landmarks Law and the city’s refusal to let Penn Central build a tower of over 50 storeys on Grand Central Terminal. Jacqueline Kennedy Onassis was among those who campaigned for it.',
  src: [WS('Penn Central Transportation Co. v. New York City'), WS('Grand Central Terminal')],
  fx: [{ zone: [40.7528, -73.9772, 0.2], c: 'gold', label: 'Grand Central Terminal' }] },

/* ───────────── 1980s ───────────── */
{ date: '1980-04-01', t: 'Walking over the bridge', k: 'metro', at: [40.7057, -73.9964], wiki: '1980 New York City transit strike', whole: 1,
  d: 'Some 33,000 transit workers strike for eleven days. Mayor Koch stands at the Brooklyn Bridge cheering on commuters who walk to work. The union wins raises of 9 and 8 per cent and is fined $1 million.',
  src: [WS('1980 New York City transit strike')],
  fx: [{ road: '^Brooklyn Bridge$', c: 'gold', label: 'Brooklyn Bridge: walkers' }, { metro: '^(IRT|BMT|IND) (?!Archer|Second|63rd|Flushing Line .ext)', c: 'red', label: 'Shut, 1–11 April' }] },

{ date: '1980-12-08', t: 'John Lennon is shot', k: 'people', at: [40.7767, -73.9764], lm: 'The Dakota', wiki: 'Murder of John Lennon', span: 4,
  d: 'A man who had waited outside the Dakota shoots John Lennon as he comes home at about 10:50 pm. He is dead on arrival at Roosevelt Hospital. On 14 December more than 100,000 people fall silent in Central Park.',
  src: [WS('Murder of John Lennon')],
  fx: [{ zone: [40.7767, -73.9764, 0.12], c: 'red', label: 'The Dakota' }, { mark: [40.7727, -73.9710], label: 'Naumburg Bandshell: the vigil' }, { mark: [40.7756, -73.9750], label: 'Strawberry Fields, the later memorial' }] },

{ y: 1982.03, disp: 'January 1982', t: 'Gay Men’s Health Crisis', k: 'people', g: AIDS, at: [40.7338, -74.0021], wiki: 'HIV/AIDS in New York City', span: 6,
  d: 'Months after doctors report a rare cancer among gay men, the writer Larry Kramer and friends found Gay Men’s Health Crisis to care for the sick. No American city is hit harder by AIDS than New York.',
  src: [WS('HIV/AIDS in New York City'), WS('Gay Men\'s Health Crisis')],
  fx: [{ zone: [40.7338, -74.0021, 0.8], c: 'pink', label: 'Greenwich Village' }] },

{ y: 1982.5, disp: '1982', t: 'Rebuilding the subway', k: 'metro', at: [40.7547, -73.9867], wiki: 'Metropolitan Transportation Authority', nophoto: 1, whole: 1,
  d: 'In early 1981 a quarter of the trains were out of service. The MTA’s chairman, Richard Ravitch, secures money for its first five-year capital programme. It is approved at $7.2 billion; another account puts it at $8.1 billion.',
  src: [['The New York Transit Authority in the 1980s — nycsubway.org', 'https://www.nycsubway.org/articles/history-nycta1980s.html'], ['The Capital Program — PCAC', 'https://pcac.org/the-capital-program/'], ['Remembering Robert Kiley — Mass Transit', 'https://masstransitmag.com/management/blog/21276828/remembering-former-ny-mta-chairman-robert-kiley-on-his-birthday']],
  fx: [{ metro: '^(IRT|BMT|IND) (?!Archer|Second|63rd|Flushing Line .ext)', c: 'gold', label: 'The system to be rebuilt' }] },

{ date: '1983-07-28', t: 'South Street Seaport', k: 'civic', at: [40.7061, -74.0033], lm: 'South Street Seaport', wiki: 'South Street Seaport', nophoto: 1, span: 3,
  d: 'The first phase of a “festival marketplace” opens among the old counting houses of the East River port, run by the Rouse Company with the Seaport Museum. A mall on Pier 17 follows in September 1985.',
  src: [WS('South Street Seaport')],
  fx: [{ zone: [40.7061, -74.0033, 0.25], c: 'gold', label: 'South Street Seaport' }, { mark: [40.7055, -74.0016], label: 'Pier 17, 1985' }] },

{ date: '1984-12-22', t: 'Shots on a downtown train', k: 'metro', at: [40.7180, -74.0080], wiki: '1984 New York City Subway shooting', nophoto: 1, span: 5,
  d: 'A passenger shoots four Black teenagers on a downtown express, saying they meant to rob him; one is paralysed. The case divides a city frightened of crime. In 1987 a jury convicts him only of carrying an illegal weapon.',
  src: [WS('1984 New York City Subway shooting')],
  fx: [{ path: [[40.7379, -74.0002], [40.7330, -74.0040], [40.7260, -74.0055], [40.7155, -74.0092]], c: 'red', label: 'From 14th Street towards Chambers Street' }] },

{ date: '1985-09-30', t: 'Westway is abandoned', k: 'road', at: [40.7330, -74.0110], wiki: 'Westway (New York)', nophoto: 1, span: 9,
  d: 'The city gives up its buried highway after a federal judge finds that officials gave tainted evidence on harm to the Hudson’s striped bass. Sixty per cent of the federal road money goes to mass transit instead.',
  src: [WS('Westway (New York)')],
  fx: [{ path: [[40.7050, -74.0185], [40.7180, -74.0165], [40.7330, -74.0130], [40.7420, -74.0110], [40.7530, -74.0085]], c: 'red', dash: 1, label: 'Westway (schematic)' }] },

{ date: '1986-12-20', t: 'Howard Beach', k: 'people', at: [40.6627, -73.8404], wiki: 'Howard Beach racial incident', nophoto: 1, span: 6,
  d: 'White youths attack three Black men whose car has broken down, outside a pizzeria in Howard Beach. Michael Griffith, 23, runs onto the Belt Parkway and is killed by a car. Three teenagers are convicted of manslaughter.',
  src: [WS('Howard Beach racial incident')],
  fx: [{ zone: [40.6627, -73.8404, 0.3], c: 'red', label: 'Cross Bay Boulevard at 157th Avenue' }, { road: '^Belt Parkway$', c: 'white', label: 'Belt Parkway' }] },

{ date: '1987-03-24', t: 'ACT UP on Wall Street', k: 'people', g: AIDS, at: [40.7079, -74.0115], wiki: 'ACT UP', nophoto: 1, span: 4,
  d: 'Twelve days after it was founded at the Lesbian and Gay Community Services Center, the AIDS Coalition to Unleash Power brings 250 people to Wall Street and Broadway to demand access to experimental drugs and a national policy.',
  src: [WS('ACT UP')],
  fx: [{ zone: [40.7079, -74.0115, 0.2], c: 'pink', label: 'Wall Street and Broadway' }, { mark: [40.7380, -74.0010], label: 'Community Services Center, West 13th Street' }] },

{ date: '1987-10-19', t: 'Black Monday', k: 'industry', major: 1, at: [40.7069, -74.0111], lm: 'New York Stock Exchange', wiki: 'Black Monday (1987)', nophoto: 1, span: 4,
  d: 'The Dow Jones average falls 508 points, or 22.6 per cent, on a single Monday: still its largest one-day percentage loss. Futures and options markets crash with it.',
  src: [WS('Black Monday (1987)'), ['Stock market crash of 1987 — Federal Reserve History', 'https://www.federalreservehistory.org/essays/stock-market-crash-of-1987']],
  fx: [{ zone: [40.7069, -74.0111, 0.15], c: 'red', label: 'New York Stock Exchange' }] },

{ date: '1988-08-06', t: 'Tompkins Square', k: 'people', war: 1, at: [40.7264, -73.9817], lm: 'Tompkins Square Park', wiki: 'Tompkins Square Park riot (1988)', nophoto: 1, span: 4,
  d: 'Police charge a crowd protesting against a 1 am curfew in Tompkins Square Park, a refuge for homeless people in the gentrifying East Village. Bystanders and reporters are hurt too. Mayor Koch suspends the curfew.',
  src: [WS('Tompkins Square Park riot (1988)')],
  fx: [{ zone: [40.7264, -73.9817, 0.25], c: 'red', label: 'Tompkins Square Park' }] },

{ y: 1988.8, disp: '1988', t: 'A new quarter on landfill', k: 'civic', at: [40.7131, -74.0153], lm: 'Battery Park City', wiki: 'Brookfield Place (New York City)', span: 4,
  d: 'César Pelli’s World Financial Center, occupied from 1985, is finished with its glass Winter Garden. It is the commercial heart of Battery Park City, 92 acres made partly from earth dug out for the World Trade Center.',
  src: [WS('Brookfield Place (New York City)'), WS('Battery Park City'), ['Some milestones in Battery Park City history — amNewYork', 'https://www.amny.com/news/some-milestones-in-b-p-c-history']],
  fx: [{ poly: [[40.7175, -74.0135], [40.7180, -74.0165], [40.7110, -74.0185], [40.7055, -74.0193], [40.7052, -74.0172], [40.7110, -74.0150]], c: 'gold', label: 'Battery Park City (approximate)' }, { mark: [40.7131, -74.0153], label: 'Winter Garden' }] },

{ date: '1988-12-11', t: 'The Archer Avenue subway', k: 'metro', at: [40.7022, -73.8008], lm: 'Jamaica Center', wiki: 'Archer Avenue lines', nophoto: 1, span: 6,
  d: 'Two miles of subway open under Archer Avenue to Jamaica Center, eight years late and nearly five times over budget. The plan of the 1960s had been cut short by the fiscal crisis.',
  src: [WS('Archer Avenue lines')],
  fx: [{ metro: '^(IND|BMT) Archer Avenue Line', c: 'blue', label: 'Archer Avenue lines' }, { mark: [40.7022, -73.8008], label: 'Jamaica Center' }] },

{ date: '1989-05-12', t: 'The last graffiti train', k: 'metro', at: [40.6754, -73.8719], wiki: 'Graffiti in New York City', whole: 1,
  d: 'The Transit Authority declares victory over train graffiti: every subway car is now new or rebuilt, and painted ones are kept out of service. The five-year Clean Train campaign began in 1984 under David Gunn.',
  src: [WS('Graffiti in New York City'), ['Clean Trains — 99% Invisible', 'https://99percentinvisible.org/episode/clean-trains/'], ['For the MTA, a graffiti-free 25 years — Second Avenue Sagas', 'https://secondavenuesagas.com/2014/06/06/for-the-mta-a-graffiti-free-25-years/']],
  fx: [{ metro: '^(IRT|BMT|IND) (?!Second|63rd|Flushing Line .ext)', c: 'gold', label: 'The graffiti-free system' }] },

{ date: '1989-08-23', t: 'Yusuf Hawkins', k: 'people', at: [40.6144, -73.9881], wiki: 'Murder of Yusef Hawkins', nophoto: 1, span: 6,
  d: 'Yusuf Hawkins, a Black 16-year-old from East New York, comes to Bensonhurst with friends to see a used car. A crowd of white youths surrounds them and he is shot dead. Protest marches follow. In 1990 the gunman is convicted of murder.',
  src: [WS('Murder of Yusef Hawkins')],
  fx: [{ zone: [40.6144, -73.9881, 0.3], c: 'red', label: 'Bensonhurst: 20th Avenue and Bay Ridge Avenue' }] },

{ date: '1989-09-14', t: 'Chained to the Exchange', k: 'people', g: AIDS, at: [40.7069, -74.0111], wiki: 'ACT UP', nophoto: 1, span: 4,
  d: 'Seven members of ACT UP slip into the New York Stock Exchange. Five chain themselves to its VIP balcony and disrupt the opening bell, in protest at the price of AZT, the only approved AIDS drug.',
  src: [WS('ACT UP'), ['ACT UP at the New York Stock Exchange — NYC LGBT Historic Sites Project', 'https://www.nyclgbtsites.org/site/act-up-demonstration-at-the-new-york-stock-exchange/']],
  fx: [{ zone: [40.7069, -74.0111, 0.15], c: 'pink', label: 'New York Stock Exchange' }] },

{ date: '1989-11-07', t: 'Mayor Dinkins', k: 'crown', major: 1, at: [40.7127, -74.0059], wiki: 'David Dinkins', span: 5,
  d: 'David Dinkins, Manhattan’s borough president, is elected the city’s first Black mayor. He ended Ed Koch’s hopes of a fourth term in the primary and beats Rudolph Giuliani by 50.4 to 47.8 per cent.',
  src: [WS('David Dinkins'), WS('1989 New York City mayoral election')],
  fx: [{ zone: [40.7127, -74.0059, 0.3], c: 'gold', label: 'City Hall' }] }
];
})();
