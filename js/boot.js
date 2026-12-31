/* Finds which city to show, checks it against the registry, and loads that city's data files followed by the engine.
   A city page (<id>/index.html, built by tools/pages.js) sets window.CITY_ID and window.ROOT = '../'.
   The old address atlas.html?city=<id> forwards to the city's own page, keeping the year in the #hash.
   document.write keeps the scripts in order and works from file:// as well as a server. */
(() => {
  const root = window.ROOT || '';
  if (!window.CITY_ID) {
    const old = window.CITIES.find(c => c.id === new URLSearchParams(location.search).get('city'));
    location.replace(old ? old.id + '/' + location.hash : 'index.html');
    return;
  }
  const city = window.CITIES.find(c => c.id === window.CITY_ID);
  if (!city) { location.replace(root || 'index.html'); return; }
  const v = '?v=22';
  document.write(city.files.map(f => `<script src="${root}cities/${city.id}/${f}.js${v}"><\/script>`).join('') + `<script src="${root}js/app.js${v}"><\/script><script src="${root}js/analytics.js${v}"><\/script>`);
})();
