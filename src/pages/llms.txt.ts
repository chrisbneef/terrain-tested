import type { APIRoute } from 'astro';
import { site, baseUrl, nav } from '../site.config.mjs';
import { applications } from '../data/applications.mjs';

export const GET: APIRoute = () => {
  const links = [
    { href: '/', label: 'Home' },
    ...nav,
    ...applications.map((app) => ({ href: `/applications/${app.slug}/`, label: app.name })),
    { href: '/privacy/', label: 'Privacy Policy' },
    { href: '/llms-full.txt', label: 'Extended overview' },
  ];
  return new Response([
    `# ${site.name}`, '', `> ${site.description}`, '',
    'Independent AMSOIL Dealer. Helping customers locally and nationwide.',
    'Product pricing and online ordering are handled through AMSOIL.', '',
    ...links.map(({ href, label }) => `- [${label}](${baseUrl}${href})`), '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
