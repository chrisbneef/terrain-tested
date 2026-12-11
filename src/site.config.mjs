// Single source of truth for business details. Every page, the footer,
// robots.txt, llms.txt and the structured data read from here.
//
// Fields left as null are hidden on the site. Only Vercel production builds
// with all required fields present allow search engine indexing.

export const site = {
  // REQUIRED before launch -------------------------------------------------
  url: 'https://www.terraintested.com',
  dealerName: 'Terrain Tested', // shown as the dealer; a person's name also adds Person schema
  email: 'contact@terraintested.com',

  // Fixed facts --------------------------------------------------------------
  name: 'Terrain Tested Synthetic Lubricants',
  shortName: 'Terrain Tested',
  city: 'Eugene',
  region: 'OR',
  regionName: 'Oregon',
  country: 'US',
  description:
    'Independent AMSOIL Dealer in Eugene, Oregon. Straight synthetic lubricant advice for powersports, heavy equipment and small engine shops from an operator, mechanic and racer.',

  // AMSOIL dealer number (ZO). Every link to AMSOIL must carry it so orders
  // and sign-ups are credited to this dealership.
  dealerZo: '31737731',

  // Optional -----------------------------------------------------------------
  phone: {
    display: '(458) 221-9677',
    international: '+14582219677',
  },
  // Dealer-number link to the AMSOIL online store. All pricing and ordering
  // happens there; this site never shows prices.
  amsoilStoreUrl: null,
  // Profiles that belong to this dealership (Google Business Profile,
  // Facebook, Instagram, YouTube). Used for schema sameAs and the footer.
  profiles: [],
  // Standardized dealer badge from the AMSOIL Dealer Zone. AMSOIL requires it
  // at the top of every page; the layout loads this script there.
  amsoilBadgeSrc: 'https://www.amsoil.com/services/webcontent.ashx?type=badge&zo=31737731',
  // AMSOIL Preferred Customer sign-up, tagged with the dealer number. Used by
  // the floating tab, the footer and the contact page.
  preferredCustomerUrl: 'https://www.amsoil.com/offers/pc/?zo=31737731',
  // Hours the dealer answers enquiries. `label` is shown on the contact page and
  // `schema` uses schema.org openingHours syntax, e.g.
  // { label: 'Monday to Friday, 8 am to 6 pm', schema: ['Mo-Fr 08:00-18:00'] }
  hours: null,
};

export const missing = ['url', 'dealerName', 'email'].filter((key) => !site[key]);
export const isDraft = process.env.VERCEL_ENV !== 'production' || missing.length > 0;

// Until the real domain is set, canonical URLs and the sitemap use the
// address the site is deployed at (Vercel sets this variable during builds).
const deployHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const baseUrl = site.url ?? (deployHost ? `https://${deployHost}` : 'https://example.com');

export const mailHref = site.email ? `mailto:${site.email}` : null;

// The dealer name is the business name for now. Person schema and personal
// bylines only apply once a person's name is set.
export const dealerIsPerson = Boolean(
  site.dealerName && ![site.name, site.shortName].includes(site.dealerName),
);
export const dealerLabel = dealerIsPerson ? site.dealerName : `The dealer behind ${site.shortName}`;

export const nav = [
  { href: '/applications/', label: 'Applications' },
  { href: '/field-notes/', label: 'Field Notes' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
