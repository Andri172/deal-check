// DealCheck's rendering: the list (stats, search, filters, deal cards) and one deal's page.
// Every number on a card is computed here from the deal's sale and usual price, so the discount and the
// saving always agree with the prices shown. The verdict band comes from the discount alone; the deal's
// note carries the evidence for it.

import { CATEGORIES, CHECKED, STORES, deals, storeLink } from './data.js';

export const money = (n) => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const pctOff = (d) => Math.round((1 - d.sale / d.usual) * 100);
export const saving = (d) => d.usual - d.sale;

// The honest signal: how good is this price, really?
export function verdict(d) {
  const p = pctOff(d);
  if (p >= 55) return { band: 'new-low', label: 'New low', blurb: 'As deep as this gets' };
  if (p >= 40) return { band: 'strong', label: 'Strong price', blurb: 'Well worth it' };
  if (p >= 25) return { band: 'decent', label: 'Decent deal', blurb: 'A fair cut' };
  return { band: 'modest', label: 'Modest cut', blurb: 'Routine sale price' };
}

export const isRealDeal = (d) => pctOff(d) >= 40;

function card(d) {
  const v = verdict(d);
  return `<article class="card">
    <div class="card-top">
      <span class="cat">${d.category}</span>
      <span class="off">−${pctOff(d)}%</span>
    </div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <p class="store">at <strong>${d.store}</strong> · sale ends ${d.ends}</p>
    <p class="price"><span class="sale">${money(d.sale)}</span> <span class="usual">${money(d.usual)}</span></p>
    <p class="save">You save ${money(saving(d))}</p>
    <p class="verdict v-${v.band}">${v.label} · <span>${v.blurb}</span></p>
    <p class="checked">Price checked ${CHECKED} · ${d.source}</p>
    <p class="actions"><a class="btn" href="${storeLink(d.store, d.title)}" target="_blank" rel="noopener">View at ${d.store}</a>
    <a class="more" href="#/deal/${d.id}">Why this verdict →</a></p>
  </article>`;
}

export function rows(list) {
  if (!list.length) return '<p class="empty">No deals match that search and those filters. Loosen a filter and the deals come back.</p>';
  return list.map(card).join('');
}

function stats(list) {
  const best = list.reduce((a, d) => (saving(d) > saving(a) ? d : a), list[0]);
  const avg = Math.round(list.reduce((s, d) => s + pctOff(d), 0) / list.length);
  const real = list.filter(isRealDeal).length;
  return `<section class="stats">
    <div><strong>${list.length}</strong><span>deals checked</span></div>
    <div><strong>${STORES.length}</strong><span>stores</span></div>
    <div><strong>${money(saving(best))}</strong><span>biggest saving (${best.title.split(' ').slice(0, 3).join(' ')}…)</span></div>
    <div><strong>${avg}%</strong><span>average discount</span></div>
    <div><strong>${real}</strong><span>rated strong or better</span></div>
  </section>`;
}

export function list() {
  const catOpts = ['All categories', ...CATEGORIES].map((c) => `<option>${c}</option>`).join('');
  const storeOpts = ['All stores', ...STORES].map((s) => `<option>${s}</option>`).join('');
  return `<header class="hero">
      <p class="brand">DealCheck</p>
      <h1>Black Friday deals, checked one by one.</h1>
      <p class="lede">Every deal below was read at its store or in a roundup that names the store on
      ${CHECKED}. Each card shows the sale price, the usual price, the discount and an honest verdict —
      including the deals that are barely deals at all.</p>
    </header>
    ${stats(deals)}
    <section class="toolbar" aria-label="Search and filters">
      <input id="q" type="search" placeholder="Search deals — try “OLED”, “Dyson”, “headphones”…" aria-label="Search deals">
      <select id="f-cat" aria-label="Category">${catOpts}</select>
      <select id="f-store" aria-label="Store">${storeOpts}</select>
      <select id="f-disc" aria-label="Minimum discount">
        <option value="0">Any discount</option><option value="25">25% off or more</option>
        <option value="40">40% off or more</option><option value="55">55% off or more</option>
      </select>
      <select id="f-sort" aria-label="Sort">
        <option value="pct">Biggest discount</option><option value="save">Biggest saving ($)</option>
        <option value="cheap">Lowest price</option><option value="pricey">Highest price</option>
      </select>
      <label class="real"><input id="f-real" type="checkbox"> Real deals only (40%+)</label>
    </section>
    <p class="count" id="count"></p>
    <section class="deals" id="deals">${rows([...deals].sort((a, b) => pctOff(b) - pctOff(a)))}</section>
    <section class="how">
      <h2>How the verdict works</h2>
      <p><strong>New low</strong> (55%+ off), <strong>Strong price</strong> (40–54%), <strong>Decent deal</strong>
      (25–39%) and <strong>Modest cut</strong> (under 25%) are set by the discount against the usual price —
      and each deal's note gives the evidence: whether other stores match it, whether it is a doorbuster with
      an end date, and whether the “sale” price is one the product sits at half the year. A finder that only
      lists bargains is an advert; this one also tells you which sales to skip.</p>
    </section>`;
}

export function dealPage(d) {
  const v = verdict(d);
  return `<p class="back"><a href="#/">← All deals</a></p>
    <article class="detail">
      <p class="cat">${d.category} · ${d.store}</p>
      <h1>${d.title}</h1>
      <p class="price big"><span class="sale">${money(d.sale)}</span> <span class="usual">${money(d.usual)}</span>
      <span class="off">−${pctOff(d)}%</span></p>
      <p class="save">You save ${money(saving(d))} against the usual price.</p>
      <p class="verdict v-${v.band}">${v.label} · <span>${v.blurb}</span></p>
      <h2>Why this verdict</h2>
      <p>${d.note}</p>
      <h2>The check</h2>
      <p>Price read on ${CHECKED} from: ${d.source}. The store's Black Friday sale for this deal ends
      ${d.ends}; prices and stock can change before then, and doorbusters are limited. The button below
      opens this product in ${d.store}'s own search.</p>
      <p class="actions"><a class="btn" href="${storeLink(d.store, d.title)}" target="_blank" rel="noopener">View at ${d.store}</a></p>
    </article>`;
}

export function missing() {
  return `<p class="back"><a href="#/">← All deals</a></p><article class="detail"><h1>That deal is gone</h1>
  <p>It may have sold out — Black Friday doorbusters do. The list still holds every other checked deal.</p></article>`;
}
