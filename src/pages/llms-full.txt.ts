import type { APIRoute } from 'astro';
import { site, baseUrl } from '../site.config.mjs';
import { applications } from '../data/applications.mjs';
import { categories, topics } from '../data/field-notes.mjs';
import { options } from '../data/purchasing.mjs';

export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`, '', site.description, '',
    'Independent AMSOIL Dealer. Veteran-Owned Business. Helping customers locally and nationwide.',
    `${site.name} is an independently owned and operated AMSOIL dealership and is not AMSOIL INC.`,
    `About: ${baseUrl}/about/`, '',
    `## Applications — ${baseUrl}/applications/`, '',
  ];
  for (const app of applications) {
    lines.push(`### ${app.name}`, `${baseUrl}/applications/${app.slug}/`, '',
      app.summary, app.machines, '', ...app.intro, '',
      ...app.uses.map(([label, text]) => `- ${label} — ${text}`), '', ...app.story, ...app.details, '');
  }
  lines.push(
    `## Ways to Buy — ${baseUrl}/ways-to-buy/`, '',
    'Product pricing and online ordering are handled through AMSOIL. Contact Terrain Tested for product recommendations and purchasing assistance.', '',
    ...options.flatMap(({ name, tagline, body }) => [`### ${name}`, tagline, ...body, '']),
    `## Field Notes — ${baseUrl}/field-notes/`, '',
    ...categories.map(([name, text]) => `- ${name} — ${text}`), '',
    '### In the works', ...topics.map((topic) => `- ${topic}`), '',
    `## Contact — ${baseUrl}/contact/`, `Call or text ${site.phone.display}. Email ${site.email}.`,
    `Privacy: ${baseUrl}/privacy/`, '',
  );
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
