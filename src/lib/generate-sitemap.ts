import { supabaseServer } from '@/integrations/supabase/server-client';

interface SitemapUrl {
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

async function generateSitemap(): Promise<string> {
  const baseUrl = process.env.VITE_SITE_URL || 'https://biddable.co.uk';
  
  // Static pages
  const staticPages: SitemapUrl[] = [
    { url: `${baseUrl}/`, priority: 1.0, changefreq: 'daily' },
    { url: `${baseUrl}/about`, priority: 0.8, changefreq: 'monthly' },
    { url: `${baseUrl}/contact`, priority: 0.8, changefreq: 'monthly' },
    { url: `${baseUrl}/featured-suppliers`, priority: 0.7, changefreq: 'weekly' },
    { url: `${baseUrl}/featured-buyers`, priority: 0.7, changefreq: 'weekly' },
    { url: `${baseUrl}/see-featured-suppliers`, priority: 0.6, changefreq: 'weekly' },
    { url: `${baseUrl}/see-featured-buyers`, priority: 0.6, changefreq: 'weekly' },
    { url: `${baseUrl}/blogs`, priority: 0.7, changefreq: 'weekly' },
    { url: `${baseUrl}/search`, priority: 0.9, changefreq: 'daily' },
    { url: `${baseUrl}/sign-in`, priority: 0.5, changefreq: 'monthly' },
    { url: `${baseUrl}/sign-up`, priority: 0.5, changefreq: 'monthly' },
    { url: `${baseUrl}/profile`, priority: 0.4, changefreq: 'monthly' },
  ];

  // Get all categories
  const { data: categories, error: categoriesError } = await supabaseServer
    .from('biddable')
    .select('Category')
    .not('Category', 'is', null)
    .not('Category', 'eq', '');

  console.log(`🔍 Found ${categories?.length || 0} category records in database`);
  if (categoriesError) {
    console.error('❌ Error fetching categories:', categoriesError);
  }

  const uniqueCategories = [...new Set(categories?.map(c => c.Category).filter(Boolean))];
  console.log(`📝 Found ${uniqueCategories.length} unique categories`);
  
  // Category pages
  const categoryPages: SitemapUrl[] = uniqueCategories.map(category => ({
    url: `${baseUrl}/search?category=${encodeURIComponent(category)}`,
    priority: 0.8,
    changefreq: 'weekly'
  }));

  // Get all framework owners
  const { data: frameworkOwners, error: ownersError } = await supabaseServer
    .from('biddable')
    .select('"Framework Owner"')
    .not('Framework Owner', 'is', null)
    .not('Framework Owner', 'eq', '');

  console.log(`🔍 Found ${frameworkOwners?.length || 0} owner records in database`);
  if (ownersError) {
    console.error('❌ Error fetching framework owners:', ownersError);
  }

  const uniqueOwners = [...new Set(frameworkOwners?.map(f => f['Framework Owner']).filter(Boolean))];
  console.log(`📝 Found ${uniqueOwners.length} unique framework owners`);
  
  // Framework owner pages
  const ownerPages: SitemapUrl[] = uniqueOwners.map(owner => ({
    url: `${baseUrl}/search?owner=${encodeURIComponent(owner)}`,
    priority: 0.7,
    changefreq: 'weekly'
  }));

  // Get ALL frameworks (not just those with SEO slugs)
  const { data: frameworks, error: frameworksError } = await supabaseServer
    .from('biddable')
    .select('ID, "Framework Name", Category')
    .not('ID', 'is', null);

  console.log(`🔍 Found ${frameworks?.length || 0} frameworks in database`);
  if (frameworksError) {
    console.error('❌ Error fetching frameworks:', frameworksError);
  }

  // Framework detail pages - include ALL frameworks
  const frameworkPages: SitemapUrl[] = frameworks?.map(framework => {
    // Create a slug from the framework name and ID
    const slug = framework['Framework Name']?.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 
      `framework-${framework.ID}`;
    
    return {
      url: `${baseUrl}/frameworks/${slug}`,
      priority: 0.6,
      changefreq: 'monthly'
    };
  }) || [];

  console.log(`📝 Generated ${frameworkPages.length} framework URLs`);

  // For now, skip blogs since the table might not exist
  const blogPages: SitemapUrl[] = [];
  console.log(`📝 Generated ${blogPages.length} blog URLs (blogs table not available)`);

  // Combine all URLs
  const allUrls = [...staticPages, ...categoryPages, ...ownerPages, ...frameworkPages, ...blogPages];

  console.log('\n📊 Sitemap Summary:');
  console.log(`   Static pages: ${staticPages.length}`);
  console.log(`   Category pages: ${categoryPages.length}`);
  console.log(`   Owner pages: ${ownerPages.length}`);
  console.log(`   Framework pages: ${frameworkPages.length}`);
  console.log(`   Blog pages: ${blogPages.length}`);
  console.log(`   Total URLs: ${allUrls.length}`);

  // Generate XML sitemap
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(url => `  <url>
    <loc>${url.url}</loc>
    <lastmod>${url.lastmod || new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${url.changefreq || 'monthly'}</changefreq>
    <priority>${url.priority || 0.5}</priority>
  </url>`).join('\n')}
</urlset>`;

  return xml;
}

// Generate and save sitemap
generateSitemap().then(xml => {
  const urlCount = xml.split('<url>').length - 1;
  console.log(`✅ Generated sitemap with ${urlCount} URLs`);
  console.log('📄 Sitemap XML:');
  console.log(xml);
}).catch(error => {
  console.error('❌ Error generating sitemap:', error);
}); 