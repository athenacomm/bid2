import { useMemo, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

interface SEOConfig {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  noindex?: boolean;
  nofollow?: boolean;
  canonical?: string;
}

interface SupabaseSEOData {
  seoTitle?: string;
  seoDescription?: string;
  seoSlug?: string;
}

export const useSEO = (config: SEOConfig = {}) => {
  const location = useLocation();
  const [supabaseSEO, setSupabaseSEO] = useState<SupabaseSEOData>({});
  const [isLoading, setIsLoading] = useState(true);

  // Fetch SEO data from Supabase based on current path
  useEffect(() => {
    const fetchSEOData = async () => {
      try {
        setIsLoading(true);
        
        // Extract slug from current path
        const pathSegments = location.pathname.split('/').filter(Boolean);
        const currentSlug = pathSegments[pathSegments.length - 1];
        
        if (currentSlug) {
          // Try to find matching SEO data by slug in the biddable table
          const { data, error } = await supabase
            .from('biddable')
            .select('"SEO:Title", "SEO:Description", "SEO:Slug"')
            .eq('"SEO:Slug"', currentSlug)
            .single();

          if (!error && data) {
            setSupabaseSEO({
              seoTitle: data['SEO:Title'] || undefined,
              seoDescription: data['SEO:Description'] || undefined,
              seoSlug: data['SEO:Slug'] || undefined,
            });
          } else {
            // If no data found, clear the state to use fallback values
            setSupabaseSEO({});
          }
        } else {
          // For root pages, clear the state to use fallback values
          setSupabaseSEO({});
        }
      } catch (error) {
        console.error('Error fetching SEO data:', error);
        // On error, clear the state to use fallback values
        setSupabaseSEO({});
      } finally {
        setIsLoading(false);
      }
    };

    fetchSEOData();
  }, [location.pathname]);

  const seoConfig = useMemo(() => {
    const baseUrl = window.location.origin;
    const currentUrl = `${baseUrl}${location.pathname}`;
    
    // Use Supabase data if available, otherwise fall back to config
    const title = supabaseSEO.seoTitle || config.title;
    const description = supabaseSEO.seoDescription || config.description;
    
    return {
      title,
      description,
      keywords: config.keywords,
      author: config.author || 'Biddable',
      image: config.image || '/favicon.png',
      url: currentUrl,
      type: config.type || 'website',
      publishedTime: config.publishedTime,
      modifiedTime: config.modifiedTime,
      section: config.section,
      tags: config.tags || [],
      noindex: config.noindex || false,
      nofollow: config.nofollow || false,
      canonical: config.canonical || currentUrl,
      isLoading,
    };
  }, [config, location.pathname, supabaseSEO, isLoading]);

  return seoConfig;
};

// Default SEO configurations for different page types
export const defaultSEOConfigs = {
  home: {
    title: 'Biddable - Public Sector Tender Frameworks Directory',
    description: 'Discover and access public sector tender frameworks. Find opportunities, suppliers, and buyers in the government procurement space.',
    keywords: 'public sector, tender frameworks, government procurement, bidding, suppliers, buyers, frameworks directory',
  },
  search: {
    title: 'Search Frameworks',
    description: 'Search through public sector tender frameworks and find relevant opportunities.',
    keywords: 'framework search, tender search, public sector search, government procurement search',
  },
  about: {
    title: 'About Biddable',
    description: 'Learn about Biddable and our mission to connect suppliers and buyers in the public sector procurement space.',
    keywords: 'about biddable, company information, mission, public sector procurement',
  },
  contact: {
    title: 'Contact Us',
    description: 'Get in touch with the Biddable team for support, partnerships, or general inquiries.',
    keywords: 'contact biddable, support, customer service, get help',
  },
  blogs: {
    title: 'Blog',
    description: 'Latest insights, news, and updates about public sector procurement and tender frameworks.',
    keywords: 'blog, procurement news, tender insights, public sector updates',
  },
  blogDetail: {
    title: '',
    description: '',
    type: 'article' as const,
    keywords: 'blog post, article, procurement insights',
  },
  frameworks: {
    title: 'Framework Details',
    description: 'Detailed information about public sector tender frameworks and procurement opportunities.',
    keywords: 'framework details, tender information, procurement opportunities',
  },
  suppliers: {
    title: 'Featured Suppliers',
    description: 'Discover featured suppliers and service providers in the public sector procurement space.',
    keywords: 'suppliers, service providers, procurement suppliers, government suppliers',
  },
  buyers: {
    title: 'Featured Buyers',
    description: 'Explore featured buyers and organizations seeking suppliers in the public sector.',
    keywords: 'buyers, organizations, procurement buyers, government buyers',
  },
  signIn: {
    title: 'Sign In',
    description: 'Sign in to your Biddable account to access framework details and procurement opportunities.',
    keywords: 'sign in, login, account access, biddable login',
  },
  signUp: {
    title: 'Sign Up',
    description: 'Create your Biddable account to start exploring public sector tender frameworks.',
    keywords: 'sign up, register, create account, biddable registration',
  },
  profile: {
    title: 'User Profile',
    description: 'Manage your Biddable profile and account settings.',
    keywords: 'user profile, account settings, profile management',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
    keywords: '404, page not found, error',
    noindex: true,
  },
}; 