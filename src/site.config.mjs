const shortName = 'Terrain Tested';
const dealerZo = '31737731';
const officialHosts = new Set(['amsoil.com', 'www.amsoil.com', 'amsoil.ca', 'www.amsoil.ca']);

export function dealerUrl(destination) {
  const url = new URL(destination);
  if (url.protocol !== 'https:' || !officialHosts.has(url.host) || url.username || url.password) {
    throw new Error('Expected an official AMSOIL HTTPS destination');
  }
  for (const [key, value] of url.searchParams) {
    if (/redirect|return|next|url|destination|target|continue/i.test(key) || /^(?:[a-z]+:|[/\\]{2})/i.test(value.trim())) {
      throw new Error('Unexpected redirect in AMSOIL destination');
    }
  }
  url.searchParams.set('zo', dealerZo);
  return url.href;
}

export const site = {
  url: 'https://www.terraintested.com',
  name: 'Terrain Tested Synthetic Lubricants',
  shortName,
  dealerName: shortName,
  city: 'Eugene',
  region: 'OR',
  regionName: 'Oregon',
  country: 'US',
  description: 'Veteran-owned independent AMSOIL dealership based in Eugene, Oregon. Synthetic lubricants for motorsports, heavy equipment, small engines and marine applications.',
  email: 'contact@terraintested.com',
  phone: { display: '(458) 221-9677', international: '+14582219677' },
  dealerZo,
  marineUrl: dealerUrl('https://www.amsoil.com/c/marine/111/'),
  amsoilStoreUrl: dealerUrl('https://www.amsoil.com/'),
  dieselEngineOilUrl: dealerUrl('https://www.amsoil.com/c/diesel-engine-oil/5/'),
  oilAnalysisKitUrl: dealerUrl('https://www.amsoil.com/p/oai-all-in-one-sample-kit-non-postage-paid-kit18/'),
  oilAnalysisPumpUrl: dealerUrl('https://www.amsoil.com/p/oil-analysis-pump-g1206/'),
  preferredCustomerUrl: dealerUrl('https://www.amsoil.com/offers/pc/'),
  amsoilBadgeSrc: dealerUrl('https://www.amsoil.com/services/webcontent.ashx?type=badge'),
};

export const dealerIsPerson = false;
export const baseUrl = site.url;
export const isDraft = process.env.VERCEL_ENV !== 'production' || !site.url || !site.dealerName || !site.email;
export const mailHref = `mailto:${site.email}`;
export const phoneHref = `tel:${site.phone.international}`;
export const textHref = `sms:${site.phone.international}`;

export const fluidAnalysis = {
  href: '/fluid-analysis/',
  label: 'Fluid Analysis',
  draft: false,
};
export const showFluidAnalysis = !fluidAnalysis.draft || import.meta.env?.DEV;

export const nav = [
  { href: '/applications/', label: 'Applications' },
  ...(showFluidAnalysis ? [fluidAnalysis] : []),
  { href: '/field-notes/', label: 'Field Notes' },
  { href: '/ways-to-buy/', label: 'Ways to Buy' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const actions = {
  'Explore Fluid Analysis': fluidAnalysis.href,
  'Get Started With Fluid Analysis': '/contact/',
  'Shop Marine': site.marineUrl,
  'Shop AMSOIL': site.amsoilStoreUrl,
  'AMSOIL Membership': '/ways-to-buy/#preferred-customer',
  'Get Product Advice': '/contact/',
  'Contact Terrain Tested': '/contact/',
  'Explore Ways to Buy': '/ways-to-buy/',
  'Become a Preferred Customer': site.preferredCustomerUrl,
  'Commercial Inquiries': '/contact/',
  'Installer Inquiries': '/contact/',
  'Retail Inquiries': '/contact/',
  'Suggest a Topic': '/contact/',
  'Explore Field Notes': '/field-notes/',
  'Send a Text': textHref,
  'Send an Email': mailHref,
  'Back to Home': '/',
  'Explore Applications': '/applications/',
};

export const marineProducts = {
  ATO: dealerUrl('https://www.amsoil.com/p/amsoil-100-1-pre-mix-100-synthetic-2-stroke-outboard-oil-ato/'),
  WCM: dealerUrl('https://www.amsoil.com/p/amsoil-25w-40-synthetic-blend-marine-engine-oil-wcm/'),
  WCT: dealerUrl('https://www.amsoil.com/p/amsoil-10w-30-100-synthetic-marine-engine-oil-wct/'),
  WCF: dealerUrl('https://www.amsoil.com/p/amsoil-10w-40-100-synthetic-marine-engine-oil-wcf/'),
  AGM: dealerUrl('https://www.amsoil.com/p/amsoil-75w-90-100-synthetic-marine-gear-lube-agm/'),
  GWR: dealerUrl('https://www.amsoil.com/p/amsoil-synthetic-water-resistant-grease-gwr/'),
  AST: dealerUrl('https://www.amsoil.com/p/amsoil-gasoline-stabilizer-ast/'),
  AQS: dealerUrl('https://www.amsoil.com/p/amsoil-quickshot-gasoline-treatment-and-stabilizer-aqs/'),
  AME: dealerUrl('https://www.amsoil.com/p/amsoil-15w-40-heavy-duty-diesel-and-marine-oil-ame/'),
  HPM: dealerUrl('https://www.amsoil.com/p/amsoil-hp-marine-100-synthetic-2-stroke-oil-hpm/'),
};
