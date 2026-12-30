/* Reads ?city=<id>, checks it against the registry, and loads that city's data files followed by the engine.
   document.write keeps the scripts in order and works from file:// as well as a server. */
(() => {
  const want = new URLSearchParams(location.search).get('city');
  const city = window.CITIES.find(c => c.id === want);
  if (!city) { location.replace('index.html'); return; }
  const v = '?v=17';
  document.write(city.files.map(f => `<script src="cities/${city.id}/${f}.js${v}"><\/script>`).join('') + `<script src="js/app.js${v}"><\/script><script src="js/analytics.js${v}"><\/script>`);
})();
