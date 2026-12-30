/* Google Analytics 4 for the whole site. Paste the property's Measurement ID below; while it is empty, or on localhost
   and file://, nothing is loaded and track() does nothing.
   Visitors are counted by default. In Europe (EU/EEA, UK, Switzerland: judged by the device's time zone, which errs on
   the side of asking) they are asked once first: until they accept, Google's consent mode keeps analytics cookies off
   and only cookieless pings are sent; "No thanks" keeps it that way. The choice is remembered in localStorage. */
(() => {
  const GA_ID = 'G-4GFZRSTPV2';                       // property "Chronicle of Cities", stream chronicleofcities.com

  const local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const debug = new URLSearchParams(location.search).has('ga_debug');
  const live = !!GA_ID && !local;
  const KEY = 'coc-analytics';
  let choice = null; try { choice = localStorage.getItem(KEY); } catch (e) {}

  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  const mustAsk = !tz || /^Europe\/|^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$|^Asia\/(Nicosia|Famagusta)$|^Arctic\/Longyearbyen$|^Indian\/(Reunion|Mayotte)$|^America\/(Guadeloupe|Martinique|Cayenne|Marigot|St_Barthelemy)$/.test(tz);
  const granted = choice === 'yes' || (!mustAsk && choice !== 'no');

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }

  /* track('event_view', { city: 'mumbai', ... }) from anywhere on the site */
  window.track = (name, params) => {
    if (debug) console.log('[analytics]', name, params || {});
    if (live) gtag('event', name, params || {});
  };
  if (!live) return;

  gtag('consent', 'default', { analytics_storage: granted ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  const city = new URLSearchParams(location.search).get('city');
  gtag('config', GA_ID, city ? { city } : {});          // page views, sources, countries and time on page come from this
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);

  if (choice || !mustAsk) return;
  const bar = document.createElement('div');
  bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Analytics cookies');
  bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:1000;max-width:560px;margin:0 auto;padding:12px 14px;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;background:#1d140c;color:#f1e6c8;border:1px solid #8f7333;box-shadow:0 0 0 1px #000,0 12px 34px rgba(0,0,0,.7);font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
  const btn = 'font:inherit;padding:7px 14px;cursor:pointer;border:1px solid #8f7333;';
  bar.innerHTML = '<span style="flex:1 1 240px">This site uses Google Analytics cookies to see which cities and pages are read. No ads.</span>' +
    `<button type="button" data-a="no" style="${btn}background:none;color:#b9a981">No thanks</button>` +
    `<button type="button" data-a="yes" style="${btn}background:#d9b45a;color:#1d140c;font-weight:600">OK</button>`;
  bar.addEventListener('click', e => {
    const a = e.target.dataset && e.target.dataset.a; if (!a) return;
    try { localStorage.setItem(KEY, a); } catch (err) {}
    if (a === 'yes') gtag('consent', 'update', { analytics_storage: 'granted' });
    bar.remove();
  });
  const add = () => document.body.appendChild(bar);
  document.body ? add() : addEventListener('DOMContentLoaded', add);
})();
