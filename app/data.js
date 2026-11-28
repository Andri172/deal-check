// DealCheck's deal data: every deal below was found and checked by the agent that built this site on
// Saturday 28 November 2026, reading the stores' own Black Friday sale lists and the deals roundups that
// name each store (The Shortcut's store-by-store Black Friday list, Best Buy's official sale announcement,
// 9to5Toys' Best Buy sale roundup and Benzinga's retailer roundup). Prices are the sale price and the
// usual (comparison) price those sources showed on Black Friday, Friday 27 November 2026. Prices move and
// doorbusters sell out; each deal says where its price was read.
//
// Fields: id, title, category, store, sale, usual (USD), ends (when the store's sale ends), note (the
// evidence behind the verdict), source (where the price was read).
// The verdict itself is computed in views.js from the discount, so the math on every card always adds up.

export const CHECKED = 'Sat 28 Nov 2026';

export const STORES = ['Amazon', 'Best Buy', 'Target', 'Walmart'];

export const CATEGORIES = ['TVs', 'Audio', 'Laptops', 'Phones', 'Gaming', 'Home', 'Tablets & Wearables'];

// Each store's own search page: the link on a deal takes the shopper to that product at that store.
export function storeLink(store, title) {
  const q = encodeURIComponent(title);
  switch (store) {
    case 'Amazon': return `https://www.amazon.com/s?k=${q}`;
    case 'Best Buy': return `https://www.bestbuy.com/site/searchpage.jsp?st=${q}`;
    case 'Target': return `https://www.target.com/s?searchTerm=${q}`;
    case 'Walmart': return `https://www.walmart.com/search?q=${q}`;
    default: return '#';
  }
}

export const deals = [
  { id: 'hisense-98-qd5', title: 'Hisense 98-inch QD5 4K TV', category: 'TVs', store: 'Best Buy',
    sale: 799.99, usual: 2499.99, ends: 'Sat Nov 28',
    note: 'Doorbuster: $1,700 off the comparison price, the biggest dollar saving of the weekend. Best Buy doorbusters end Saturday and quantities are limited.',
    source: "Best Buy's official sale list; The Shortcut roundup" },
  { id: 'dyson-360-vis-nav', title: 'Dyson 360 Vis Nav Robot Vacuum', category: 'Home', store: 'Amazon',
    sale: 280, usual: 1000, ends: 'Mon Nov 30',
    note: '72% under its usual price as reported Friday; a flagship robot vacuum at a budget-model price. Single-roundup sighting, so check the live price before you travel.',
    source: 'PEOPLE deal spotting via Lady and the Blog roundup' },
  { id: 'fire-tv-stick-4k', title: 'Amazon Fire TV Stick 4K', category: 'Home', store: 'Amazon',
    sale: 19.99, usual: 59.99, ends: 'Mon Nov 30',
    note: 'Two-thirds off and under $20: the cheapest way to make a dumb TV smart, at its usual Black Friday floor.',
    source: 'The Shortcut roundup' },
  { id: 'beats-studio-pro-wm', title: 'Beats Studio Pro Wireless Headphones', category: 'Audio', store: 'Walmart',
    sale: 99, usual: 299, ends: 'Sun Nov 29',
    note: 'Under $100 for a $299 headphone: the deepest audio cut at Walmart this year, reported by two roundups at the same price.',
    source: 'The Shortcut roundup; Benzinga retailer roundup' },
  { id: 'beats-solo-4', title: 'Beats Solo 4 Wireless Headphones', category: 'Audio', store: 'Target',
    sale: 79.99, usual: 199.99, ends: 'Sun Nov 29',
    note: '60% off in the Warm White and Bright Pink colours; other colours may cost more, so check the colour before you check out.',
    source: 'The Shortcut roundup; Lady and the Blog roundup' },
  { id: 'sony-xm5', title: 'Sony WH-1000XM5 Noise Cancelling Headphones', category: 'Audio', store: 'Best Buy',
    sale: 169.99, usual: 398, ends: 'Sat Nov 28',
    note: 'Less than half price on one of the best-reviewed noise cancellers made; Best Buy lists a $229 saving against its usual price.',
    source: "Best Buy's official sale list; The Shortcut roundup" },
  { id: 'dyson-v9', title: 'Dyson V9 Motorbar Cordless Vacuum', category: 'Home', store: 'Target',
    sale: 269.99, usual: 599.99, ends: 'Sun Nov 29',
    note: '$330 off, the largest vacuum saving at Target; up to 40 minutes of runtime per Target\u2019s listing.',
    source: 'FINCHANNEL retailer roundup (target.com)' },
  { id: 'tcl-65-s4cf', title: 'TCL 65-inch S4CF 4K Fire TV', category: 'TVs', store: 'Best Buy',
    sale: 229.99, usual: 469.99, ends: 'Sat Nov 28',
    note: 'A 65-inch 4K set with Dolby Vision for the price of a 43-inch: $240 below Best Buy\u2019s stated comparable value.',
    source: "Best Buy's official sale list; FINCHANNEL roundup" },
  { id: 'lg-c6-65', title: 'LG 65-inch C6 OLED TV', category: 'TVs', store: 'Best Buy',
    sale: 1399.99, usual: 2699.99, ends: 'Sat Nov 28',
    note: '$1,300 off a current-year OLED flagship. A genuinely strong price, though OLEDs do see deep cuts most Black Fridays.',
    source: 'The Shortcut roundup; 9to5Toys sale roundup' },
  { id: 'hp-omnibook-5', title: 'HP OmniBook 5 14-inch 2K OLED Touch Laptop', category: 'Laptops', store: 'Best Buy',
    sale: 449.99, usual: 799.99, ends: 'Sat Nov 28',
    note: 'Doorbuster: $350 off an OLED touchscreen laptop. Under $450 with this screen is the laptop deal of the weekend.',
    source: "Best Buy's official sale list" },
  { id: 'hisense-65-h5r1', title: 'Hisense 65-inch H5R1 4K Roku TV', category: 'TVs', store: 'Walmart',
    sale: 228, usual: 398, ends: 'Sun Nov 29',
    note: 'Within $2 of the Best Buy TCL deal for the same size and class; pick whichever store is nearer.',
    source: 'Benzinga retailer roundup' },
  { id: 'airpods-pro-3', title: 'Apple AirPods Pro 3', category: 'Audio', store: 'Amazon',
    sale: 149, usual: 249, ends: 'Mon Nov 30',
    note: 'The same $149 at Amazon, Walmart and Best Buy this weekend \u2014 reported as their lowest price yet. No store beats another here.',
    source: 'The Shortcut roundup; Lady and the Blog roundup' },
  { id: 'kindle-paperwhite', title: 'Amazon Kindle Paperwhite', category: 'Tablets & Wearables', store: 'Amazon',
    sale: 129.99, usual: 199.99, ends: 'Mon Nov 30',
    note: '$70 off the current Paperwhite; Target matches the price, so this is the going rate rather than an Amazon exclusive.',
    source: 'Benzinga retailer roundup; FINCHANNEL roundup' },
  { id: 'galaxy-s26-ultra', title: 'Samsung Galaxy S26 Ultra 256GB', category: 'Phones', store: 'Amazon',
    sale: 949.99, usual: 1399.99, ends: 'Mon Nov 30',
    note: '$450 off the flagship. Best Buy lists the same phone at $950, so the price is real and matched across stores.',
    source: 'The Shortcut roundup; 9to5Toys sale roundup' },
  { id: 'galaxy-s26-fe', title: 'Samsung Galaxy S26 FE', category: 'Phones', store: 'Best Buy',
    sale: 499.99, usual: 699.99, ends: 'Sat Nov 28',
    note: '$200 off the fan-edition phone: a decent cut, in line with what this model usually does on sale.',
    source: "Best Buy's official sale list" },
  { id: 'apple-watch-12', title: 'Apple Watch Series 12', category: 'Tablets & Wearables', store: 'Target',
    sale: 299.99, usual: 399.99, ends: 'Sun Nov 29',
    note: '$100 off the current watch. A fair Black Friday price, not a standout one.',
    source: 'The Shortcut roundup' },
  { id: 'macbook-air-m5', title: 'Apple MacBook Air 13-inch (M5)', category: 'Laptops', store: 'Best Buy',
    sale: 1049, usual: 1299, ends: 'Sat Nov 28',
    note: '$250 off is real money, but it is under 20%: Apple laptops rarely go deeper, so take it if you were buying anyway, not as a steal.',
    source: "Best Buy's official sale list; 9to5Toys sale roundup" },
  { id: 'ipad-a16', title: 'Apple iPad (A16)', category: 'Tablets & Wearables', store: 'Target',
    sale: 379.99, usual: 449.99, ends: 'Sun Nov 29',
    note: 'A modest $70 off the entry iPad. Fine if you need one now; this model is discounted almost as often as it is not.',
    source: 'The Shortcut roundup' },
  { id: 'quest-3s', title: 'Meta Quest 3S 128GB', category: 'Gaming', store: 'Walmart',
    sale: 297, usual: 349.99, ends: 'Sun Nov 29',
    note: 'Only 15% off the headset itself. The better Quest deal this weekend is the 256GB with a gift card at Best Buy; this one is routine.',
    source: 'The Shortcut roundup' },
  { id: 'dualsense-edge', title: 'PlayStation DualSense Edge Controller', category: 'Gaming', store: 'Amazon',
    sale: 169, usual: 199.99, ends: 'Mon Nov 30',
    note: 'The pro controller rarely drops below list at all, so $31 off is worth having \u2014 but it is a small cut, not a doorbuster.',
    source: 'The Shortcut roundup' },
  { id: 'switch-2-bundle', title: 'Nintendo Switch 2 + Mario Kart World Bundle', category: 'Gaming', store: 'Walmart',
    sale: 499, usual: 549.99, ends: 'Sun Nov 29',
    note: 'Only $50 off \u2014 barely a discount. Its real value is that the bundle is in stock at list-minus-a-little while the console alone keeps selling out.',
    source: 'The Shortcut roundup; Benzinga retailer roundup' },
];
