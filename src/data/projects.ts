import { getCollection } from 'astro:content';

export async function getPublishedProjects() {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}
