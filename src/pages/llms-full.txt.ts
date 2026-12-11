import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, baseUrl } from '../site.config.mjs';
import { applications } from '../data/applications.mjs';

// The full text of the site in one Markdown file, for AI systems that
// prefer to read everything at once. /llms.txt is the short index.
export const GET: APIRoute = async () => {
  const notes = (await getCollection('notes')).sort(
    (a, b) => b.data.published.valueOf() - a.data.published.valueOf(),
  );
  const iso = (date: Date) => date.toISOString().slice(0, 10);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Independent AMSOIL Dealer based in ${site.city}, ${site.regionName}. Independently owned and operated; not AMSOIL INC. This site does not list prices or take orders. Pricing and ordering go through AMSOIL INC.`,
    '',
    '## About the dealer',
    '',
    ...(site.dealerName ? [`- Name: ${site.dealerName}`] : []),
    '- 10+ years as a heavy equipment operator, from small powered equipment to large construction machines',
    '- Mechanic on most types of machine',
    '- Certified in marine engines',
    '- Years in off-road, motocross and drag racing, plus street bikes',
    ...(site.email ? [`- Email: ${site.email}`] : []),
    `- Business phone for calls and texts: ${site.phone.international}`,
    `- More: ${baseUrl}/about/`,
    '',
    '## How it works',
    '',
    '1. Tell the dealer what you run: the machine, the hours, the conditions and past problems.',
    '2. Get a straight recommendation matched to the specification in your manual and how you use the machine.',
    '3. Order through AMSOIL, with a real person to ask afterwards.',
    '',
  ];

  for (const app of applications) {
    lines.push(
      `## ${app.title}`,
      '',
      `Source: ${baseUrl}/applications/${app.slug}/`,
      '',
      app.lede,
      '',
      `Machines: ${app.machines}`,
      '',
      '### What this work does to oil',
      '',
      ...app.conditions.map((item) => `- **${item.term}.** ${item.detail}`),
      '',
      '### Common questions',
      '',
      ...app.questions.flatMap((item) => [`**${item.q}** ${item.a}`, '']),
      '### Products the dealer points people to',
      '',
      ...app.products.map((product) => `- **${product.name}.** ${product.detail}`),
      '',
    );
  }

  for (const note of notes) {
    lines.push(
      `## ${note.data.title}`,
      '',
      `Source: ${baseUrl}/field-notes/${note.id}/`,
      `Published: ${iso(note.data.published)}. Updated: ${iso(note.data.updated)}.`,
      '',
      `**Short answer:** ${note.data.answer}`,
      '',
      // Demote the article's own headings so they nest under its title.
      (note.body ?? '').trim().replace(/^## /gm, '### '),
      '',
    );
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
