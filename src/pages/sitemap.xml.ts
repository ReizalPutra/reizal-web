import type { APIRoute } from 'astro';
import { getPublishedProjects } from '../data/projects';

export const GET: APIRoute = async ({ site }) => {
  const projects = await getPublishedProjects();
  const paths = ['/', ...projects.map(entry => `/work/${entry.id}/`)];
  const urls = paths.map(path => {
    const location = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${location}</loc></url>`;
  });
  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>'].join('\n'),
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
