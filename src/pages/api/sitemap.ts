import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/integrations/supabase/client';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const baseUrl = 'https://bid-clone-exact-bo7bydv74-athenacomms-projects.vercel.app';
  
  // Static pages - lower priority since frameworks are the main focus
  const staticPages = [
    { url: `${baseUrl}/`, priority: 0.8, changefreq: 'daily' },
    { url: `${baseUrl}/search`, priority: 0.9, changefreq: 'daily' },
    { url: `${baseUrl}/about`, priority: 0.6, changefreq: 'monthly' },
    { url: `${baseUrl}/contact`, priority: 0.6, changefreq: 'monthly' },
    { url: `${baseUrl}/featured-suppliers`, priority: 0.5, changefreq: 'weekly' },
    { url: `${baseUrl}/featured-buyers`, priority: 0.5, changefreq: 'weekly' },
    { url: `${baseUrl}/see-featured-suppliers`, priority: 0.4, changefreq: 'weekly' },
    { url: `${baseUrl}/see-featured-buyers`, priority: 0.4, changefreq: 'weekly' },
    { url: `${baseUrl}/blogs`, priority: 0.5, changefreq: 'weekly' },
    { url: `${baseUrl}/sign-in`, priority: 0.3, changefreq: 'monthly' },
    { url: `${baseUrl}/sign-up`, priority: 0.3, changefreq: 'monthly' },
  ];

  // Get all categories
  const { data: categories } = await supabase
    .from('biddable')
    .select('Category')
    .not('Category', 'is', null)
    .not('Category', 'eq', '');

  const uniqueCategories = [...new Set(categories?.map(c => c.Category).filter(Boolean))];
  
  // Category pages - medium priority
  const categoryPages = uniqueCategories.map(category => ({
    url: `${baseUrl}/search?category=${encodeURIComponent(category)}`,
    priority: 0.7,
    changefreq: 'weekly'
  }));

  // Get ALL frameworks (not just those with slugs) - these are the most important
  const { data: frameworks } = await supabase
    .from('biddable')
    .select('ID, "Slug", "Framework Name", Category, "SEOTitle", "SEODescription"')
    .not('Framework Name', 'is', null)
    .not('Framework Name', 'eq', '');

  // Framework detail pages - HIGHEST priority for SEO ranking
  const frameworkPages = frameworks?.map(framework => {
    // Use slug if available, otherwise use ID
    const urlPath = framework['Slug'] || framework.ID;
    return {
      url: `${baseUrl}/frameworks/${urlPath}`,
      priority: 1.0, // Highest priority for framework pages
      changefreq: 'weekly' // More frequent updates for framework pages
    };
  }) || [];

  // Get all blogs
  const { data: blogs } = await supabase
    .from('blogs' as any)
    .select('"SEO:Slug"')
    .not('SEO:Slug', 'is', null)
    .not('SEO:Slug', 'eq', '');

  // Blog detail pages - lower priority than frameworks
  const blogPages = blogs?.map(blog => ({
    url: `${baseUrl}/blogs/${blog['SEO:Slug']}`,
    priority: 0.4,
    changefreq: 'monthly'
  })) || [];

  // Combine all URLs - frameworks first for priority
  const allUrls = [...frameworkPages, ...staticPages, ...categoryPages, ...blogPages];

  // Generate XML sitemap
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(url => `  <url>
    <loc>${url.url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
  res.status(200).send(xml);
} 