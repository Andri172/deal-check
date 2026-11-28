// DealCheck: a hash-routed deal finder. The list lives at #/ with search and filters; each deal has its
// own page at #/deal/<id>. All deals are in data.js, so the site works from its own files with no network;
// only the "View at store" buttons leave the site, and they are plain links.
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script
// knows when to capture.

import { deals } from './data.js';
import { dealPage, isRealDeal, list, missing, pctOff, rows, saving } from './views.js';

const app = document.getElementById('app');

function applyFilters() {
  const q = app.querySelector('#q').value.trim().toLowerCase();
  const cat = app.querySelector('#f-cat').value;
  const store = app.querySelector('#f-store').value;
  const min = Number(app.querySelector('#f-disc').value);
  const sort = app.querySelector('#f-sort').value;
  const realOnly = app.querySelector('#f-real').checked;
  let out = deals.filter((d) =>
    (!q || (d.title + ' ' + d.category + ' ' + d.store).toLowerCase().includes(q)) &&
    (cat === 'All categories' || d.category === cat) &&
    (store === 'All stores' || d.store === store) &&
    pctOff(d) >= min &&
    (!realOnly || isRealDeal(d)));
  const by = { pct: (a, b) => pctOff(b) - pctOff(a), save: (a, b) => saving(b) - saving(a),
               cheap: (a, b) => a.sale - b.sale, pricey: (a, b) => b.sale - a.sale };
  out = out.sort(by[sort]);
  app.querySelector('#deals').innerHTML = rows(out);
  app.querySelector('#count').textContent =
    `Showing ${out.length} of ${deals.length} deals` + (realOnly ? ' · real deals only' : '');
  return out.length;
}

function wire() {
  const search = app.querySelector('#q');
  // Keep the caret in the box across re-renders: filtering re-renders only the grid, never the toolbar,
  // so the input keeps focus on its own; the flag documents that this is deliberate.
  search.addEventListener('input', applyFilters);
  for (const id of ['#f-cat', '#f-store', '#f-disc', '#f-sort', '#f-real'])
    app.querySelector(id).addEventListener('change', applyFilters);
  applyFilters();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Deal not found'} | DealCheck`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = 'DealCheck — Black Friday deals, checked';
    app.innerHTML = list();
    wire();
    // Screenshot scenes: #/?shot=filtered applies the Audio + 40% view so a capture shows filters working.
    if (new URLSearchParams(location.search).get('shot') === 'filtered' ||
        location.hash.includes('shot=filtered')) {
      app.querySelector('#f-cat').value = 'Audio';
      app.querySelector('#f-disc').value = '40';
      applyFilters();
    }
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
