/* New York City: map settings and dating rules. History-derived features (eras, the old wall, lost ponds and shorelines) are in eras.js. */
window.CITY = {
  id: 'newyork', name: 'New York', sub: 'Chronicle of a City', title: 'New York — Chronicle of a City',
  legendMetro: 'subway',
  about: 'The small building marks that spread across the map are a model of growth, not surveyed buildings: each neighbourhood fills outward from its founding date. The coast is the present coast; ponds, creeks, marshes and shores that were later filled are drawn over it as approximate shapes from old maps and descriptions. The wall of New Amsterdam, army and fleet routes, and the demolished elevated railways are schematic. Roads and railway stretches without a documented opening date appear at an estimated date.',
  center: [40.7069, -74.0113],             // Wall Street and Broadway
  kx: 84.4, ky: 110.9,                     // km per degree lon / lat at 40.71°N
  bbox: [-74.27, 40.48, -73.68, 40.93],    // W, S, E, N
  now: 2026.99,
  edgeFill: 6,                             // the Nassau bays are closed beyond the east edge of the data
  farLand: [[[40.950, -73.760], [40.962, -73.700], [40.985, -73.655], [41.000, -73.600], [41.030, -73.530], [41.070, -73.400], [41.140, -73.220],
            [41.240, -72.920], [41.270, -72.500], [41.320, -72.000], [45, -72], [45, -73.760]]],   // the Connecticut shore, roughly

  // look: the year each palette is fully in; the map blends between them
  pal: [[1700, 'parchment'], [1790, 'colonial'], [1932, 'colonial'], [1950, 'midcent'], [1985, 'midcent'], [1995, 'modern']],
  darkFrom: 1991.5,

  // roads with a known date, by OSM name; everything else is estimated from distance to the centre.
  // One name has one date: a road built in stages takes the year its first long stretch in this map opened.
  roadRules: [
    // bridges and tunnels
    [/^Brooklyn Bridge$/i, 1883.39], [/^Brooklyn Bridge Boulevard$/i, 1883.39],   // 24 May 1883
    [/^Macombs Dam Bridge$/i, 1895.33], [/^Third Avenue Bridge$/i, 1898.58], [/^Willis Avenue Bridge$/i, 1901.64],   // 1 May 1895; 1 Aug 1898; 22 Aug 1901
    [/^Williamsburg Bridge$/i, 1903.97],                            // 19 Dec 1903
    [/^University Heights Bridge$/i, 1908.02],                      // 8 Jan 1908 on this site
    [/^(Queensboro Bridge|Bridge Plaza|Queensboro Plaza)/i, 1909.24],   // 30 Mar 1909
    [/^(Manhattan Bridge|Flatbush Avenue Extension)$/i, 1909.997],  // 31 Dec 1909
    [/^Holland Tunnel( Rotary)?$/i, 1927.87],                       // 13 Nov 1927
    [/^(12th Street Viaduct)$/i, 1927.5], [/^14th Street Viaduct$/i, 1951.12],   // Holland Tunnel approaches: 4 Jul 1927; 13 Feb 1951
    [/^(NJ 139|Conrail Viaduct)/i, 1928],                           // Route 1 Extension, first part
    [/^Outerbridge Crossing$/i, 1928.49], [/^Goethals Bridge$/i, 1928.49],   // 29 Jun 1928 (Goethals replaced 10 Jun 2017 and 21 May 2018)
    [/^George Washington Bridge Lower Level$/i, 1962.66],           // 29 Aug 1962
    [/^George Washington Bridge/i, 1931.81],                        // 25 Oct 1931
    [/^Bayonne Bridge$/i, 1931.87], [/^Pulaski Skyway$/i, 1932.9],  // 15 Nov 1931; 24 Nov 1932
    [/^Robert F\. Kennedy Bridge$/i, 1936.53],                      // Triborough Bridge, 11 Jul 1936
    [/^Marine Parkway.Gil Hodges/i, 1937.5],                        // 3 Jul 1937
    [/^Lincoln Tunnel$/i, 1937.97], [/^Lincoln Tunnel (Helix|Expressway)$/i, 1938.8],   // centre tube 22 Dec 1937 (others 1945, 1957); New Jersey approach Oct 1938
    [/^Bronx.Whitestone Bridge$/i, 1939.33],                        // 29 Apr 1939
    [/^Queens.Midtown (Tunnel|Expressway)$/i, 1940.87],             // 15 Nov 1940
    [/^Brooklyn.Battery Tunnel$/i, 1950.4],                         // 25 May 1950
    [/^1st Avenue Tunnel$/i, 1953.25], [/^Pulaski Bridge$/i, 1954.69],   // 3 Apr 1953; 10 Sep 1954
    [/^Throgs Neck (Bridge|Expressway)$/i, 1961.03],                // 11 Jan 1961
    [/^Alexander Hamilton Bridge$/i, 1963.04],                      // 15 Jan 1963
    [/^Verrazzano.Narrows Bridge$/i, 1964.89],                      // 21 Nov 1964 (lower level 28 Jun 1969)
    [/^Cross Bay Bridge$/i, 1970.4], [/^New Wittpenn Bridge$/i, 2021.75],   // present spans: 28 May 1970 (first bridge 1925); 2 Oct 2021 (first bridge 1930)
    // parkways and expressways
    [/^Eastern Parkway$/i, 1874], [/^Ocean Parkway$/i, 1876],       // Olmsted and Vaux: built 1870–74; 1874–76
    [/^Riverside Drive$/i, 1880], [/^Grand Concourse$/i, 1909.88],  // 1880, 72nd Street to Grant's Tomb; Nov 1909
    [/^Pelham Parkway$/i, 1912], [/^Mosholu Parkway$/i, 1937],      // first road 1912 (rebuilt 1935–37); Mosholu rebuilt 1935–37, park strip from the 1880s
    [/^Bronx River Parkway/i, 1925], [/^Southern State Parkway$/i, 1927], [/^Hutchinson River Parkway$/i, 1927.95],
    [/^West Side Highway$/i, 1930.87],                              // elevated highway, Canal–22nd Street, 13 Nov 1930; closed 1973, street-level road finished Aug 2001
    [/^Cross County Parkway/i, 1931],                               // building began in 1929, finished 1947 (estimate for the first stretch)
    [/^(Grand Central|Northern State) Parkway$/i, 1933.54],         // Kew Gardens to Roslyn Heights, 15 Jul 1933 (Grand Central on to the Triborough Bridge 1936)
    [/^Jackie Robinson Parkway$/i, 1935.54],                        // Interboro Parkway, Jul 1935
    [/^FDR Drive$/i, 1936.53],                                      // East River Drive, 92nd–125th Streets, 1936; joined up May 1942
    [/^Henry Hudson Parkway$/i, 1936.95],                           // north of Dyckman Street 12 Dec 1936; the rest 10 Oct 1937
    [/^Whitestone Expressway$/i, 1939.33],                          // as a parkway, 29 Apr 1939; expressway 1963
    [/^(Belt|Cross Island|Shore) Parkway/i, 1940.49],               // Belt Parkway system, 29 Jun 1940
    [/^(North|South) Conduit (Avenue|Boulevard)$/i, 1940.5],        // rebuilt with the Belt Parkway
    [/^Hutchinson River Expressway$/i, 1941.78],                    // as a parkway, 11 Oct 1941
    [/^Rockaway Freeway$/i, 1942],
    [/^Brooklyn.Queens Expressway (East|West)$/i, 1964.98],         // 23 Dec 1964
    [/^Brooklyn.Queens Expressway$/i, 1950.4],                      // Kosciuszko–Williamsburg Bridges 25 May 1950; Brooklyn Heights 1954; whole road 23 Dec 1964 (Kosciuszko Bridge 1939)
    [/^Gowanus Expressway$/i, 1941],                                // as Gowanus Parkway, 1941; expressway from May 1950, widened 1964
    [/^Van Wyck Expressway/i, 1950.79],                             // 14 Oct 1950; to Grand Central Parkway 13 Nov 1953
    [/^Harlem River Drive$/i, 1951],                                // in stages 1951–62 (Harlem River Speedway for carriages, Jul 1898)
    [/^New Jersey Turnpike Newark Bay Extension$/i, 1956.26],       // 4 Apr 1956
    [/^New Jersey Turnpike Western Spur$/i, 1970],
    [/^New Jersey Turnpike( Eastern Spur)?$/i, 1951.97],            // to Newark 20 Dec 1951; on to Ridgefield Park Jan 1952
    [/^New Jersey Turnpike (Express|Local) Roadway$/i, 1964],       // extension toward the George Washington Bridge (estimate)
    [/^Garden State Parkway/i, 1954.5],                             // through Essex and Passaic, sections of 1954–55
    [/^Saw Mill River Parkway$/i, 1930],                            // built from 1926, open to Elmsford by 1930; whole road 1955
    [/^(Long Island Expressway|Horace Harding Expressway)$/i, 1955.84],   // to Queens Boulevard 5 Nov 1955; across eastern Queens by 1960
    [/^Cross Bronx Expressway/i, 1955.84],                          // Bronx River Parkway–Bruckner 5 Nov 1955; whole road 1963
    [/^Major Deegan Expressway$/i, 1956], [/^New York State Thruway$/i, 1956],   // first stretch Apr 1939, extension 1956
    [/^Palisades Interstate Parkway$/i, 1957],                      // New Jersey part complete 1957
    [/^New England Thruway$/i, 1958.79], [/^Trans-Manhattan Expressway$/i, 1960],   // Oct 1958; 1960
    [/^Clearview Expressway$/i, 1961.03],                           // north of 73rd Avenue 11 Jan 1961; to Hillside Avenue 12 Aug 1963
    [/^Bruckner Expressway$/i, 1962],                               // 1961–62; interchange 1972
    [/^Prospect Expressway$/i, 1964],                               // whole road complete
    [/^Sheridan (Boulevard|Expressway)$/i, 1963.1],                 // expressway 6 Feb 1963; a boulevard since 11 Dec 2019
    [/^Staten Island Expressway$/i, 1964.04],                       // first link Jan 1964, to the new bridge that November
    [/^(HOV Lane|Narrows Road (North|South)|(North|South) Gannon Avenue)$/i, 1964.89],
    [/^Christopher Columbus Highway$/i, 1966],                      // Interstate 80, Paterson to I-95, by 1966
    [/^Dr\. Martin Luther King Jr\. Expressway$/i, 1965],           // Willowbrook Expressway, by 1965
    [/^Nassau Expressway$/i, 1967], [/^JFK Expressway$/i, 1991.95], // 1967 in Queens (Nassau County part 1990); Dec 1991
    [/^Korean War Veterans Parkway$|^Drumgoole/i, 1972.9],          // Richmond Parkway, late 1972
    [/^Essex Freeway$/i, 1973], [/^West Shore Expressway$/i, 1976], // Interstate 280 west of Newark; first part 1973, finished 1976
    // boulevards and highways of the motor age
    [/^(John F\.? Kennedy Boulevard|Boulevard East)$/i, 1896],      // Hudson Boulevard, first parts opened 1896, finished by 1913
    [/^Lincoln Highway$/i, 1913.83], [/^Queens Boulevard$/i, 1913], // dedicated 31 Oct 1913; Queens Boulevard laid out over Thomson Avenue and Hoffman Boulevard, trolley line 1913
    [/^Cross Bay (Boulevard|Parkway)$/i, 1925], [/^Woodhaven Boulevard$/i, 1925],   // across Jamaica Bay 1925 (Woodhaven follows a lane of 1668)
    [/^(East |West )?Sunrise Highway$/i, 1930],                     // Route 27 moved to it by 1931 (estimate)
    [/^Linden Boulevard$/i, 1932], [/^Raymond Boulevard$/i, 1935],  // 1932; over the drained Morris Canal (estimate)
    [/^(McCarter Highway)$/i, 1935], [/^McLean Boulevard$/i, 1930], // Route 21 in Newark 1934–36; Paterson, by the 1930s
    [/^(NJ 4|Mackay Highway)$/i, 1932.57],                          // Route 4 to the George Washington Bridge, 28 Jul 1932
    [/^US Highway 46$/i, 1937.95], [/^State Route 3$/i, 1942], [/^Francis Lewis Boulevard$/i, 1939.88],   // Dec 1937; first freeway part 1942; 16 Nov 1939
    [/^US 1-9|^East Edgar Road$/i, 1930],                           // New Jersey's Route 1/25 (estimate)
    [/^McGuinness Boulevard/i, 1954.69],                            // widened with the Pulaski Bridge
    [/^$/, 1950],                                                   // unnamed pieces: New Jersey state highways and interstates, built 1928–1989 (estimate)
    // town streets and country roads of the 17th and 18th centuries
    [/^(Pearl Street|Whitehall Street)$/i, 1633],                   // Pearl Street laid out 1633
    [/^(Broadway|Bowery|Chatham Square)$/i, 1654],                  // the Wickquasgeck path and Bouwerie lane, settled by 1654; Bloomingdale Road north of 23rd Street 1703
    [/^Broad Street$/i, 1676], [/^(Flatbush Avenue|Jamaica Avenue)$/i, 1660],   // canal filled 1676; Dutch ferry roads on older native paths (estimate)
    [/^Boston (Post )?Road$/i, 1673.01],                            // first post rider, 1 Jan 1673
    [/^Kings Highway$/i, 1704], [/^South Street$/i, 1798],          // 1704; graded from 1798
    [/^Allen Street$/i, 1799],                                      // laid out before 1799
    // turnpikes and plank roads
    [/^Bergen Turnpike$/i, 1804], [/^(Bloomfield Avenue|Pompton Avenue|Newark - Pompton Turnpike)$/i, 1806.15],   // chartered 30 Nov 1802 (opening estimated); 24 Feb 1806
    [/^Belleville Turnpike$/i, 1808], [/^Victory Boulevard$/i, 1816],   // Richmond Turnpike, 1816
    [/^Astoria Boulevard/i, 1840], [/^(Newark Turnpike|Newark-Jersey City Turnpike)$/i, 1849.15],   // Newark Plank Road, 24 Feb 1849
    [/^Paterson Plank Road$/i, 1851.2], [/^Greenpoint Avenue$/i, 1853],
    // Manhattan's grid (plan of 22 Mar 1811), opened piece by piece as the town moved north
    [/^(1st|2nd|3rd) Avenue$/i, 1816],                              // lower ends opened in the 1810s (estimate)
    [/^Canal Street$/i, 1820], [/^Lafayette Street$/i, 1826],       // over the covered canal, 1820; Lafayette Place, after 1825
    [/^((East|West) Houston Street|6th Avenue|Adam Clayton Powell)/i, 1828],   // estimate
    [/^14th Street$|^Union Square/i, 1832],                         // estimate
    [/^Lexington Avenue$/i, 1836], [/^((East|West) (34th|42nd) Street)$/i, 1837],   // 1836; streets ordered open to 42nd Street in 1835
    [/^(9th|10th|11th) Avenue$/i, 1840], [/^(East|West) 57th Street$/i, 1857],     // estimate; 1857
    [/^(Park Avenue South|Park Avenue Tunnel)$/i, 1834],            // Murray Hill cut of the New York & Harlem Railroad, 1834
    [/^(Amsterdam|Columbus) Avenue$/i, 1870],                       // estimate
    [/^(East|West) (125th|155th) Street$/i, 1870],                  // estimate
    [/^12th Avenue$/i, 1930.87], [/^4th Avenue$/i, 1895],           // along the West Side Highway; Fourth Avenue, Brooklyn, paved in the 1890s
    [/^Webster Avenue$/i, 1879],
    [/^Hylan Boulevard$/i, 1923], [/^Bay Parkway$/i, 1895]          // named 1923; planned as a parkway from 1892 (estimate)
  ],
  roadRings: [[1.5, 1700], [3, 1810], [5, 1840], [8, 1865], [12, 1890], [18, 1910], [26, 1925], [Infinity, 1930]],
  dashedRoadsBefore: 1811,

  // opening year of the railway at a point (x = lon, y = lat). Diagrams refer to these exact years.
  // A line rebuilt on its old course keeps the first date; minor freight tracks take the date of their parent line.
  railYear(x, y, name) {
    const is = re => re.test(name);
    // Manhattan and the Bronx
    if (is(/^Oak Point Link/)) return 1998;                            // freight line on the Harlem River shore, 12 Oct 1998
    if (is(/^Grand Central Terminal$/)) return y > 40.7585 ? 1871 : 1913;   // depot throat Oct 1871; terminal and its two levels 1913
    if (is(/^Grand Central Branch$/)) return 2023;                     // LIRR to Grand Central Madison, 25 Jan 2023
    if (is(/^Hud.?s?on Line$/)) {
      if (x < -74.05) return 1834;                                     // a stray name on the old main line at Kearny
      if (y < 40.812 && x > -73.97 && (x > -73.96 || y < 40.79)) return 1837;   // New York & Harlem: Fourth Avenue to Harlem, 26 Oct 1837
      if (y < 40.7595 && x < -73.99) return 1991;                      // Empire Connection into Penn Station, Apr 1991
      if (x < -73.9425 && y < 40.86 || x < -73.924 && y > 40.858) return 1849;   // Hudson River Railroad, West Side line, 29 Sep 1849
      if (y > 40.8778) return 1849;                                    // Spuyten Duyvil and Riverdale
      if (y < 40.8198 && x > -73.93) return 1841;                      // Mott Haven, on the Harlem Railroad
      if (y > 40.8725) return 1906;                                    // moved to the north bank of the Ship Canal at Marble Hill, 1905–06
      return 1871;                                                     // Spuyten Duyvil & Port Morris, along the Harlem River
    }
    if (is(/^Harlem Line$/)) return y < 40.8625 ? 1841 : y < 40.8785 ? 1842 : 1844;   // to Fordham 1 Mar 1841, Williams Bridge 3 Sep 1842, Tuckahoe summer 1844
    if (is(/^New Haven Line$/)) return 1849;                           // New York & New Haven, Jan 1849
    if (is(/^New York Terminal District$/)) return 1910;               // Penn Station, East River tunnels, Sunnyside: 8 Sep and 27 Nov 1910
    if (is(/^Fremont/)) return 1917;                                   // New York Connecting Railroad, freight tracks
    // New Jersey and across the Hudson
    if (is(/^Northeast Corridor$/)) {
      if (x > -73.93) return y < 40.752 ? 1910 : y < 40.7995 ? 1917 : 1873;   // Sunnyside; Hell Gate Bridge 1917; Harlem River & Port Chester 1873
      if (x > -74.122) return 1910;                                    // North River tunnels and the meadows line, 27 Nov 1910
      return y > 40.7325 ? 1834 : y > 40.667 ? 1835 : 1836;            // New Jersey Rail Road: Newark 15 Sep 1834, Elizabeth 1835, Rahway 1836
    }
    if (is(/^Portal North Bridge$/)) return 2026;                      // first track 16 Mar 2026, second Nov 2026
    if (is(/^Kearny Connection$/)) return 1996;                        // Midtown Direct, 10 Jun 1996
    if (is(/^Montclair-Boonton Line$/)) return 2002;                   // Montclair Connection, 30 Sep 2002
    if (is(/^(Sports Line|PB Connection Track)$/)) return 2009;        // Meadowlands, 20 Jul 2009
    if (is(/^(Morristown Line|Morris & Essex Lines|West End Wye)$/)) return x > -74.1725 ? 1862 : x > -74.236 ? 1836 : 1838;   // Hoboken 14 Nov 1862; Newark–Orange 19 Nov 1836; on to Morristown 1 Jan 1838
    if (is(/^Montclair Line$/)) return y < 40.8135 ? 1856 : 1872;      // Newark & Bloomfield, Jun 1856; Montclair Railway (Greenwood Lake line), 1872
    if (is(/^Pompton/)) return 1872;
    if (is(/^Totowa/)) return 1870;                                    // left over from the Boonton Branch
    if (is(/^Harrison/)) return 1925;                                  // Lackawanna cut-off, Kingsland–Kearny, 1920s (estimate)
    if (is(/^Newark Industrial/)) return 1870;                         // Paterson & Newark (Erie)
    if (is(/^Passaic Spur$/)) return 1885;                             // parent line uncertain
    if (is(/^Bergen County Line$/)) return y < 40.83 ? 1833 : 1881;    // Paterson & Hudson River; Bergen County Railroad
    if (is(/^Pascack/)) return y < 40.897 ? 1861 : 1870;               // Hackensack & New York; to Hillsdale 4 Mar 1870
    if (is(/^Southern Division/)) return 1872;                         // New Jersey Midland (Susquehanna), 11 Mar 1872
    if (is(/^(Northern (Branch|Running Track)|Lower Drill)/)) return 1859;   // Northern Railroad of New Jersey, 28 May 1859
    if (is(/^River Subdivision$/)) return y > 40.8285 ? 1873 : 1883;   // Jersey City & Albany, 30 Jul 1873; West Shore to Weehawken 1883
    if (is(/^National Docks/)) return y < 40.7025 || x < -74.09 ? 1892 : y < 40.7285 ? 1883 : 1897;   // Lehigh Valley; National Docks Railway; its Waldo tunnel
    if (is(/^Philip Street/)) return 1883;
    if (is(/^Greenville Running/)) return 1892;                        // Lehigh Valley bridge over Newark Bay
    if (is(/^Irvington/)) return 1905;
    if (is(/^(Lehigh|Northern Connection)/)) return x > -74.165 && !is(/Connecting/) ? 1892 : 1891;   // Newark & Roselle 1891; Oak Island and Newark Bay 1892
    if (is(/^(Lane|Stock) /)) return 1891;                             // Pennsylvania's Waverly yards
    if (is(/^Passaic and Harsimus/)) return x < -74.1215 ? 1891 : 1834;   // freight cut-off south of Newark, early 1890s; old main line
    if (is(/^(Waldo|Center Street)/)) return 1834;                     // the New Jersey Rail Road's first course
    if (is(/^(Avenue A|Constable|Ingham|Bayonne)/)) return 1864;       // Central Railroad of New Jersey through Bayonne
    if (is(/^North Jersey Coast/)) return y > 40.52 ? 1864 : 1875;     // Perth Amboy & Woodbridge 11 Oct 1864; Raritan Bay bridge 1875
    if (is(/^Garden State Secondary$/)) return y > 40.65 ? 1872 : 1875;   // Newark–Elizabethport 1872; Perth Amboy & Elizabethport, in through use 1875
    if (is(/^(Perth Amboy|Carteret|Bayway|Sound Shore|Third|Linden|Reformatory)/)) return 1875;   // sidings off the same line
    if (is(/^Port Reading/)) return 1892;
    // Staten Island
    if (is(/^Travis Industrial/)) return y < 40.6 ? 1958 : 1928;       // to Gulfport 1928, Travis power station 1958
    if (is(/^(Travis|Staten Island Railroad)/)) return 1890;           // Arlington yard and the Arthur Kill bridge
    // Brooklyn, Queens and Nassau
    if (is(/^South Brooklyn/)) return 1892;
    if (is(/^Bay Ridge Branch$/)) return x < -73.995 ? 1876 : y < 40.679 ? 1877 : y < 40.6865 ? 1878 : 1883;   // Bay Ridge–New Utrecht; East New York; Cooper Avenue; Fresh Pond
    if (is(/^Atlantic Branch$/)) return x < -73.8055 ? 1836 : 1867;    // Brooklyn & Jamaica 18 Apr 1836; South Side Railroad 28 Oct 1867
    if (is(/^Montauk Branch$/)) return x < -73.7852 ? 1837 : y > 40.6681 ? 1871 : 1867;   // Hillside–Springfield Gardens 21 Jun 1871; the rest South Side Railroad
    if (is(/^(NYAR )?Secondary |^C Secondary$|^10 EXENSION$/)) return x < -73.9075 ? 1870 : 1868;   // Lower Montauk: Jamaica–Fresh Pond 18 Jul 1868; to Long Island City 1870 (or 1872)
    if (is(/^Port Washington/)) return x < -73.8285 ? 1854 : x < -73.7265 ? 1866 : 1898;   // Flushing; Great Neck; Port Washington 23 Jun 1898
    if (is(/^(Far Rockaway)/)) return 1869;                            // 29 Jul 1869
    if (is(/^Long Beach/)) return 1867;                                // here it shares the South Side Railroad's course (Long Beach itself 1880)
    if (is(/^Hempstead/)) return 1873; if (is(/^West Hempstead/)) return 1893;
    if (is(/^Belmont/)) return 1905;                                   // 4 May 1905
    if (is(/^LIRR Main Line$|^Main Line$/) && x > -73.96) return x > -73.8055 ? 1837 : 1861;   // Jamaica–Hicksville 1 Mar 1837; Hunters Point–Jamaica 9 May 1861
    if (is(/^Main Line$/)) return y < 40.777 ? 1833 : y < 40.8728 ? 1870 : y < 40.919 ? 1833 : 1849;   // Paterson & Hudson River 1833; Boonton Branch 1870 (joined 1963); Paterson & Ramapo 1849
    // unnamed pieces, by position
    if (x > -73.98 && y > 40.75 && x < -73.96) return 1871;            // Grand Central's yard
    if (x > -73.928 && x < -73.92 && y > 40.745) return 2023;          // Sunnyside, for Grand Central Madison
    if (x > -73.99 && y > 40.69) return x > -73.79 ? 1837 : 1913;      // Hollis; Jamaica station, rebuilt 1913
    if (x > -73.99) return 1877;                                       // Bay Ridge Branch siding
    if (x > -74) return 1910;                                          // Penn Station
    if (y > 40.9) return y > 40.92 ? 1849 : 1833;                      // Paterson
    if (y < 40.65 && x < -74.2) return 1890;                           // Arthur Kill bridge approach
    if (y < 40.67) return 1864;                                        // Bayonne
    if (y < 40.69) return 1962;                                        // Port Elizabeth (estimate)
    if (y < 40.712) return 1864;                                       // Jersey Central terminal
    if (y < 40.72) return 1891;                                        // Newark, Lehigh Valley
    if (x < -74.078 && y > 40.765) return 2003;                        // Secaucus Junction, Dec 2003
    if (y > 40.765) return 1859;                                       // Northern Railroad
    if (x < -74.11 && x > -74.13) return 1996;                         // Kearny Connection
    if (x < -74.055 && x > -74.07) return 1834;                        // Bergen Hill
    if (x < -74.0365) return 1862;                                     // Morris & Essex: Newark, Bergen tunnels
    return 1907;                                                       // Hoboken Terminal's tracks
  },

  // metro: re = OSM name, from = construction starts, open = year or (lon, lat) => year; 9999 = not open.
  // Colours are today's trunk colours, lightened for the dark map. `from` is the start of the oldest stage, so later stages show as planned until they open.
  metro: [
    // IRT
    { re: /^IRT Broadway/, line: 'Broadway–Seventh Avenue', c: '#ff4b44', from: 1900.23, open: (x, y) =>
        y < 40.7023 && x < -74.0125 ? 2009.21 :    // new South Ferry terminal, 16 Mar 2009
        y > 40.8795 ? 1908.58 :                    // to 242nd Street, 1 Aug 1908
        y > 40.8725 ? 1907.04 :                    // Marble Hill (225th Street), 14 Jan 1907
        y > 40.8335 || (y > 40.803 && y < 40.8033) ? 1906.2 :   // 157th–221st Streets, 12 Mar 1906 (second test: the vertex from which the straight run north is drawn)
        y > 40.759 ? 1904.82 :                     // the first subway, 27 Oct 1904 (145th–157th Streets 12 Nov)
        x > -74.0099 && y < 40.7055 ? 1919.29 :    // Clark Street tunnel to Brooklyn, 15 Apr 1919
        1918.5 },                                  // to South Ferry and Wall Street, 1 Jul 1918 (a shuttle ran Times Square–Penn Station from 3 Jun 1917)
    { re: /South Ferry Loop|South Ferry shuttle/, line: 'Lexington Avenue', c: '#22b35a', from: 1903.17, open: 1905.52 },   // South Ferry loop, 10 Jul 1905 (public use ended 2009, and again 2017)
    { re: /^IRT Lexington/, line: 'Lexington Avenue', c: '#22b35a', from: 1900.23, open: (x, y) =>
        y > 40.7514 ? 1918.54 :                    // Grand Central–149th Street, 17 Jul 1918
        y > 40.7114 ? 1904.82 :                    // City Hall–42nd Street, 27 Oct 1904
        y > 40.7085 ? 1905.04 :                    // Fulton Street, 16 Jan 1905 (Wall Street 12 Jun)
        x < -74.0095 ? 1905.52 :                   // Bowling Green and South Ferry, 10 Jul 1905
        1908.02 },                                 // Joralemon Street tunnel to Borough Hall, 9 Jan 1908
    { re: /^IRT 42nd Street/, line: '42nd Street Shuttle', c: '#9a9ca0', from: 1900.23, open: 1904.82 },   // part of the first subway; a shuttle since 1 Aug 1918
    { re: /^IRT Lenox/, line: 'Lenox Avenue', c: '#ff4b44', from: 1900.23, open: (x, y) => y > 40.8226 ? 1968.36 : 1904.9 },   // to 145th Street 23 Nov 1904; Harlem–148th Street 13 May 1968
    { re: /^IRT White Plains/, line: 'White Plains Road', c: '#ff4b44', from: 1900.23, open: (x, y) =>
        y > 40.8995 ? 1920.95 :                    // Wakefield–241st Street, 13 Dec 1920
        y > 40.8842 ? 1917.25 :                    // to 238th Street, 31 Mar 1917
        x > -73.8785 ? 1917.17 :                   // 177th–219th Streets, 3 Mar 1917
        x > -73.9095 ? 1904.9 :                    // Jackson Avenue–180th Street, 26 Nov 1904, first served by the Third Avenue elevated
        1905.53 },                                 // Harlem River tunnel and 149th Street, 10 Jul 1905
    { re: /^IRT Eastern Parkway/, line: 'Eastern Parkway', c: '#ff4b44', from: 1903.17, open: (x, y) => y > 40.6905 ? 1908.33 : 1920.65 },   // Borough Hall–Atlantic Avenue 1 May 1908; to Utica Avenue 23 Aug 1920 (the split falls at Nevins Street, the nearest vertex)
    { re: /^IRT Nostrand/, line: 'Nostrand Avenue', c: '#ff4b44', from: 1914.39, open: 1920.65 },   // 23 Aug 1920
    { re: /^IRT New Lots/, line: 'New Lots', c: '#ff4b44', from: 1916.42, open: x => x > -73.8925 ? 1922.79 : 1920.89 },   // Utica–Junius 22 Nov 1920; Pennsylvania Avenue 24 Dec 1920; New Lots Avenue 16 Oct 1922
    { re: /^IRT Jerome/, line: 'Jerome Avenue', c: '#22b35a', from: 1913.21, open: (x, y) =>
        y > 40.8685 ? 1918.29 : y > 40.8178 ? 1917.42 : 1918.54 },   // 149th Street–Kingsbridge Road 2 Jun 1917; Woodlawn 15 Apr 1918; joined to Lexington Avenue 17 Jul 1918
    { re: /^IRT Pelham/, line: 'Pelham', c: '#22b35a', from: 1913.21, open: x =>
        x < -73.9255 ? 1918.58 :                   // to Third Avenue–138th Street, 1 Aug 1918
        x < -73.8905 ? 1919.02 :                   // Hunts Point Avenue, 7 Jan 1919
        x < -73.8605 ? 1920.41 :                   // East 177th Street (Parkchester), 30 May 1920
        x < -73.8415 ? 1920.81 : 1920.97 },        // Westchester Square 24 Oct 1920; Pelham Bay Park 20 Dec 1920
    { re: /^IRT Dyre/, line: 'Dyre Avenue', c: '#22b35a', from: 1940.3, open: x => x < -73.8695 ? 1957.35 : 1941.37 },   // subway shuttle on the old New York, Westchester & Boston (1912), 15 May 1941; joined to White Plains Road 6 May 1957
    { re: /^IRT Flushing Line \(ext/, line: 'Flushing', c: '#c955bd', from: 2007.9, open: 2015.7 },   // 34th Street–Hudson Yards, 13 Sep 2015
    { re: /^IRT Flushing/, line: 'Flushing', c: '#c955bd', from: 1913.21, open: (x, y) =>
        x < -73.9845 ? 1927.2 :                    // Times Square, 14 Mar 1927
        x < -73.9775 ? 1926.22 :                   // Fifth Avenue, 22 Mar 1926
        x < -73.951 ? 1915.47 :                    // Steinway tunnel, Grand Central–Vernon-Jackson, 22 Jun 1915
        x < -73.9462 && y < 40.7436 ? 1916.12 :    // Hunters Point Avenue, 15 Feb 1916
        x < -73.9395 ? 1916.84 :                   // Queensboro Plaza, 5 Nov 1916
        x < -73.8615 ? 1917.3 :                    // Alburtis Avenue (103rd Street), 21 Apr 1917
        x < -73.8445 ? 1927.35 : 1928.05 },        // Willets Point 7 May 1927; Main Street, Flushing, 21 Jan 1928
    // BMT: the elevated railways, the steam lines to Coney Island, and the Dual Contracts
    { re: /^BMT Jamaica/, line: 'Jamaica', c: '#b5804a', from: 1888, open: (x, y) =>
        x < -73.9585 ? 1908.71 :                   // Williamsburg Bridge to Essex Street, 16 Sep 1908
        x < -73.8995 ? 1888.48 :                   // Broadway elevated, 25 Jun 1888. Gates Avenue–East New York ran from May–Jun 1885 (Van Siclen Avenue 3 Dec 1885), but the map draws Broadway as one straight piece
        y < 40.6893 && x < -73.8715 ? 1893.41 :    // Cypress Hills, 30 May 1893
        x < -73.8365 ? 1917.4 :                    // to 111th Street, 28 May 1917
        x < -73.8245 ? 1918.5 :                    // 121st Street, 3 Jul 1918
        1988.94 },                                 // ramp to Archer Avenue, 11 Dec 1988
    { re: /^BMT Myrtle/, line: 'Myrtle Avenue', c: '#ff7a33', from: 1888.27, open: x =>
        x < -73.9335 ? 1914.58 :                   // link to the Broadway elevated, 29 Jul 1914
        x < -73.9105 ? 1889.55 :                   // Myrtle Avenue elevated to Wyckoff Avenue, 20 Jul 1889
        1906.75 },                                 // elevated trains on to Metropolitan Avenue, 1 Oct 1906 (steam dummy 3 Sep 1881)
    { re: /^BMT Canarsie/, line: 'Canarsie', c: '#a7a9ac', from: 1905.9, open: (x, y) =>
        x < -73.9995 ? 1931.41 :                   // Eighth Avenue, 30 May 1931
        x < -73.9385 && y > 40.7 ? 1924.5 :        // Sixth Avenue–Montrose Avenue, 30 Jun 1924
        y > 40.6795 ? 1928.54 :                    // Montrose Avenue–Broadway Junction, 14 Jul 1928
        1906.57 },                                 // electric elevated trains to Canarsie, 28 Jul 1906 (steam railroad 21 Oct 1865)
    { re: /^BMT Franklin/, line: 'Franklin Avenue Shuttle', c: '#9a9ca0', from: 1896.1, open: 1896.62 },   // elevated trains from Fulton Street, 15 Aug 1896 (steam railroad 1878)
    { re: /^BMT Brighton/, line: 'Brighton', c: '#fccc0a', from: 1896.1, open: (x, y) =>
        x < -73.9955 ? 1917.67 :                   // Manhattan Bridge to Canal Street, 4 Sep 1917
        x < -73.9833 && y > 40.6905 ? 1915.47 :    // Manhattan Bridge, first trains 22 Jun 1915
        y > 40.6605 ? 1920.58 :                    // DeKalb Avenue–Prospect Park, 1 Aug 1920
        y < 40.5785 && x < -73.9605 ? 1919.41 :    // Brighton Beach–Coney Island elevated, May 1919 (surface line 1903)
        1896.62 },                                 // elevated trains to Brighton Beach, 1896 (steam railroad 2 Jul 1878)
    { re: /^BMT West End/, line: 'West End', c: '#ff7a33', from: 1913.21, open: (x, y) =>
        y > 40.6078 ? 1916.48 :                    // 36th–62nd Streets 24 Jun 1916 (18th Avenue 8 Jul)
        y > 40.5975 ? 1916.58 :                    // 25th Avenue, 29 Jul 1916
        1917.55 },                                 // Coney Island, 21 Jul 1917: the elevated line (steam railroad below it 1864)
    { re: /^BMT Sea Beach/, line: 'Sea Beach', c: '#fccc0a', from: 1913.21, open: 1915.47 },   // rebuilt in a cut as a subway line, 22 Jun 1915 (steam railroad 18 Jul 1877)
    { re: /^BMT Fourth/, line: 'Fourth Avenue', c: '#fccc0a', from: 1909.87, open: (x, y) =>
        y > 40.6385 ? 1915.47 : y > 40.6205 ? 1916.04 : 1925.83 },   // to 59th Street 22 Jun 1915; 86th Street 15 Jan 1916; 95th Street 31 Oct 1925
    { re: /^BMT Broadway/, line: 'Broadway', c: '#fccc0a', from: 1913.21, open: (x, y) =>
        y < 40.7035 && x > -74.0128 ? 1920.58 :    // Montague Street tunnel, 1 Aug 1920
        y < 40.7068 ? 1918.72 :                    // Whitehall Street, 20 Sep 1918
        y > 40.7575 ? 1919.52 :                    // 57th Street, 10 Jul 1919
        y > 40.7345 || x < -74.003 ? 1918.01 :     // Union Square–Times Square and Canal–Rector Streets, 5 Jan 1918
        1917.67 },                                 // Canal Street–Union Square, 4 Sep 1917
    { re: /^BMT Astoria/, line: 'Astoria', c: '#fccc0a', from: 1913.21, open: x =>
        x < -73.9665 ? 1919.67 : x < -73.9385 ? 1920.58 : 1917.08 },   // Queensboro Plaza–Ditmars 1 Feb 1917; Lexington Avenue 1 Sep 1919; 60th Street tunnel 1 Aug 1920
    { re: /^BMT Nassau/, line: 'Nassau Street', c: '#b5804a', from: 1907.3, open: (x, y) => y > 40.7128 ? 1913.59 : 1931.41 },   // Centre Street loop to Chambers Street 4 Aug 1913; Broad Street 30 May 1931
    // Independent system
    { re: /^IND Eighth/, line: 'Eighth Avenue', c: '#4b83ee', from: 1925.2, open: (x, y) => y < 40.7115 ? 1933.09 : 1932.69 },   // 207th–Chambers Streets 10 Sep 1932; Cranberry Street tunnel 1 Feb 1933
    { re: /^IND Concourse/, line: 'Concourse', c: '#ff7a33', from: 1928.5, open: 1933.5 },   // 1 Jul 1933
    { re: /^IND Queens/, line: 'Queens Boulevard', c: '#4b83ee', from: 1927.3, open: x =>
        x < -73.8905 ? 1933.63 :                   // 50th Street–Roosevelt Avenue, 19 Aug 1933
        x < -73.8305 ? 1936.998 :                  // Union Turnpike, 31 Dec 1936
        x < -73.7932 ? 1937.31 : 1950.94 },        // 169th Street 24 Apr 1937; 179th Street 11 Dec 1950
    { re: /^IND Crosstown/, line: 'Crosstown', c: '#6cbe45', from: 1928.5, open: (x, y) => y > 40.7245 ? 1933.63 : 1937.5 },   // Queens–Nassau Avenue 19 Aug 1933; Hoyt-Schermerhorn 1 Jul 1937
    { re: /^IND Culver/, line: 'Culver', c: '#ff7a33', from: 1915.52, open: (x, y) =>
        y > 40.7005 ? 1936.27 :                    // Rutgers Street tunnel, 9 Apr 1936
        y > 40.6855 ? 1933.21 :                    // Jay–Bergen Streets, 20 Mar 1933
        y > 40.6435 ? 1933.76 :                    // Church Avenue, 7 Oct 1933 (joined to the old elevated by a ramp on 30 Oct 1954)
        y > 40.6028 ? 1919.2 :                     // Culver elevated to Kings Highway, 16 Mar 1919 (steam railroad 25 Jun 1875)
        y > 40.5892 ? 1919.35 : 1920.33 },         // Avenue X 10 May 1919; Coney Island 1 May 1920
    { re: /^IND Fulton/, line: 'Fulton Street', c: '#4b83ee', from: 1914, open: (x, y) =>
        y > 40.6915 ? 1933.09 :                    // Jay Street, 1 Feb 1933
        x < -73.9095 ? 1936.27 :                   // Rockaway Avenue, 9 Apr 1936
        x < -73.9025 ? 1946.996 :                  // Broadway-East New York, 30 Dec 1946
        x < -73.8695 ? 1948.91 :                   // Euclid Avenue, 28 Nov 1948
        x < -73.8612 ? 1956.33 :                   // Grant Avenue and the ramp, 29 Apr 1956
        1915.73 },                                 // Liberty Avenue elevated to Lefferts Boulevard, 25 Sep 1915
    { re: /^IND Sixth/, line: 'Sixth Avenue', c: '#ff7a33', from: 1929.05, open: (x, y) =>
        y < 40.7135 && x > -73.991 ? 1936.27 :     // Rutgers Street tunnel, 9 Apr 1936
        y < 40.7295 ? 1936.0 : 1940.96 },          // Houston and Essex Streets 1 Jan 1936; Sixth Avenue 15 Dec 1940
    { re: /^IND Rockaway/, line: 'Rockaway', c: '#4b83ee', from: 1952.9, open: x => x > -73.7605 ? 1958.04 : 1956.49 },   // subway trains 28 Jun 1956; Mott Avenue 16 Jan 1958 (steam railroads 1880 and 1869)
    // links and lines since the 1950s
    { re: /^60th Street/, line: 'Broadway', c: '#fccc0a', from: 1953, open: 1955.92 },   // 1 Dec 1955
    { re: /^Chrystie/, line: 'Sixth Avenue', c: '#ff7a33', from: 1957.9, open: (x, y) =>
        x > -73.9932 && y < 40.7222 ? 1968.5 : 1967.9 },   // Manhattan Bridge link 26 Nov 1967; Williamsburg Bridge link 1 Jul 1968
    { re: /^IND 63rd/, line: '63rd Street', c: '#ff7a33', from: 1965, open: (x, y) =>
        x < -73.9748 ? 1968.5 :                    // 57th Street, 1 Jul 1968
        x < -73.9425 ? 1989.83 : 2001.96 },        // to 21st Street–Queensbridge 29 Oct 1989; Queens Boulevard 16 Dec 2001
    { re: /^BMT 63rd/, line: 'Second Avenue', c: '#fccc0a', from: 1969.9, open: 2017.0 },   // finished 1989 but in regular use only from 1 Jan 2017
    { re: /^IND Second/, line: 'Second Avenue', c: '#fccc0a', from: 2007.28, open: 2017.0 },   // 63rd–96th Streets, 1 Jan 2017
    { re: /^BMT Archer/, line: 'Archer Avenue', c: '#b5804a', from: 1972.62, open: 1988.94 },   // 11 Dec 1988
    { re: /^IND Archer/, line: 'Archer Avenue', c: '#4b83ee', from: 1972.62, open: 1988.94 },
    // Staten Island and the Hudson tubes
    { re: /^Staten Island Railway|^WYE/, line: 'Staten Island Railway', c: '#3d8bd9', from: 1860, open: (x, y) =>
        y > 40.6378 ? 1886.18 :                    // St. George, 7 Mar 1886
        y > 40.622 ? 1884.58 :                     // Clifton–Tompkinsville, 31 Jul 1884
        y > 40.5404 ? 1860.31 : 1860.42 },         // Clifton–Annadale 23 Apr 1860; Tottenville 2 Jun 1860
    { re: /^Newark - World/, line: 'PATH', c: '#e0554f', from: 1905, open: x =>
        x > -74.0144 ? 1971.51 :                   // World Trade Center terminal, 1971
        x > -74.0425 ? 1909.55 :                   // downtown tubes, 19 Jul 1909
        x > -74.152 ? 1911.75 : 1937.47 },         // Manhattan Transfer 1 Oct 1911; Newark Penn Station 20 Jun 1937
    { re: /^Hoboken - World/, line: 'PATH', c: '#5aa7e8', from: 1966, open: 1971.51 },
    { re: /^PATH$/, line: 'PATH', c: '#5aa7e8', from: 1902, open: (x, y) =>
        x < -74.0525 ? 1911.75 :                   // toward Journal Square
        y > 40.7435 ? 1910.86 :                    // 33rd Street, 10 Nov 1910
        y > 40.7303 ? 1908.15 :                    // uptown tubes, Hoboken–19th Street, 25 Feb 1908
        x < -74.0374 && y < 40.721 ? 1910.68 :     // Grove Street, 6 Sep 1910
        y > 40.719 ? 1909.59 : 1909.55 },          // Hoboken–Exchange Place 2 Aug 1909; downtown tubes 19 Jul 1909
    { re: /^$/, line: 'PATH and links', c: '#5aa7e8', from: 1902, open: (x, y) =>   // unnamed pieces, dated with the line they serve
        x < -74.152 ? 1937.47 : x < -74.07 && y < 40.65 ? 1886.18 : x < -74.043 ? 1911.75 :
        x < -74.0115 && x > -74.0145 && y < 40.715 ? 1971.51 : x < -74 ? 1908.15 :
        y < 40.579 && x < -73.95 ? 1919.41 : y < 40.6 ? 1956.49 :
        x < -73.96 ? 1989.83 : x < -73.94 ? 1916.84 : 1917.08 }
  ],

  // when the surveyed outlines may be drawn: the five boroughs were joined on 1 January 1898
  boundaries: { city: { from: 1898 }, near: { from: 1898, label: true, suffix: '' } },

  // background growth: [km from growthCenter, year built up]
  growthCenter: [40.7069, -74.0113],
  growthNear: true,
  rad: [[0, 1630], [1, 1770], [2.5, 1815], [5, 1850], [9, 1885], [14, 1912], [20, 1935], [28, 1962], [36, 1985], [48, 2034]],

  // runways (x, y = first point): the date of the field or of the present runway
  runwayYear: (x, y) =>
    x > -73.8 ? (                                  // Kennedy (Idlewild)
      x > -73.7625 && y > 40.64 ? 1948.5 :         // 13L/31R, with the opening, 1 Jul 1948
      y > 40.65 ? 1949.45 :                        // 4L/22R, Jun 1949
      y < 40.63 ? 1959 : 1948.5) :                 // 4R/22L, 1959
    x > -73.82 ? 1948.6 :                          // Kennedy 13R/31L, soon after the opening
    x > -73.9 ? 1939.92 :                          // LaGuardia, 2 Dec 1939 (both lengthened 1965–66)
    x > -74.04 ? 1950 :                            // Ridgefield Park seaplane base (estimate)
    x > -74.1 ? 1919 :                             // Teterboro: first flight 1919
    x < -74.2 ? 1942.8 :                           // Linden, Oct 1942
    y > 40.7008 && x > -74.158 ? 1928.75 :         // Newark: the field opened 1 Oct 1928; 11/29 stands for its early runways (present one built in the Second World War)
    x > -74.1616 || x < -74.17 && y < 40.6808 && x > -74.1745 ? 1952.88 :   // Newark 4R/22L, Nov 1952
    1970,                                          // Newark 4L/22R, 1970

  // timeline scale: [year, position 0..1] between the first junction and now
  tb: [[1500, .03], [1609, .045], [1664, .07], [1776, .15], [1800, .20], [1900, .48], [1950, .64], [2000, .82]],
  yearLabels: [250, 1609, 1664, 1700, 1740, 1776, 1800, 1820, 1840, 1860, 1880, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2005, 2010, 2015, 2020, 2025]
};
