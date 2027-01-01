import type { CollectionEntry } from 'astro:content';

export function visibleNote({ data }: CollectionEntry<'notes'>) {
  return !data.draft || (import.meta.env.DEV && data.review);
}
