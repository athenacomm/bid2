
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface BlogPost {
  Primary: number;
  Name: string;
  'SEO:Index': string;
  'SEO:Slug': string;
  'SEO:Title': string;
  'SEO:Description': string;
  Content: string;
  Imagelink: string;
  'Created Time': string;
  'Target Keyword': string;
}

// Sample blog data for fallback
const sampleBlogs: BlogPost[] = [
  {
    Primary: 1,
    Name: "Understanding Government Procurement Frameworks",
    'SEO:Index': "government-procurement-frameworks",
    'SEO:Slug': "government-procurement-frameworks",
    'SEO:Title': "Understanding Government Procurement Frameworks",
    'SEO:Description': "A comprehensive guide to navigating government procurement frameworks and finding the right opportunities for your business.",
    Content: "Government procurement frameworks are essential tools that help businesses understand how to bid for public sector contracts. These frameworks establish the rules, procedures, and requirements that both buyers and suppliers must follow. Understanding these frameworks is crucial for any business looking to work with the public sector...",
    Imagelink: "",
    'Created Time': "2024-01-15T10:00:00Z",
    'Target Keyword': "government procurement"
  },
  {
    Primary: 2,
    Name: "Digital Transformation in Public Sector",
    'SEO:Index': "digital-transformation-public-sector",
    'SEO:Slug': "digital-transformation-public-sector",
    'SEO:Title': "Digital Transformation in Public Sector",
    'SEO:Description': "How digital transformation is reshaping public sector procurement and creating new opportunities for technology providers.",
    Content: "The public sector is undergoing a significant digital transformation, with governments worldwide investing heavily in technology to improve efficiency and service delivery. This transformation is creating unprecedented opportunities for technology providers and digital service companies...",
    Imagelink: "",
    'Created Time': "2024-01-10T14:30:00Z",
    'Target Keyword': "digital transformation"
  },
  {
    Primary: 3,
    Name: "Sustainable Procurement: The Future of Government Contracts",
    'SEO:Index': "sustainable-procurement-government-contracts",
    'SEO:Slug': "sustainable-procurement-government-contracts",
    'SEO:Title': "Sustainable Procurement: The Future of Government Contracts",
    'SEO:Description': "How sustainability requirements are becoming increasingly important in government procurement and what this means for suppliers.",
    Content: "Sustainability is no longer just a buzzword in government procurement. It's becoming a fundamental requirement that affects how contracts are awarded and how suppliers must operate. Governments are increasingly prioritizing environmental and social responsibility...",
    Imagelink: "",
    'Created Time': "2024-01-05T09:15:00Z",
    'Target Keyword': "sustainable procurement"
  },
  {
    Primary: 4,
    Name: "Small Business Opportunities in Public Sector",
    'SEO:Index': "small-business-public-sector-opportunities",
    'SEO:Slug': "small-business-public-sector-opportunities",
    'SEO:Title': "Small Business Opportunities in Public Sector",
    'SEO:Description': "How small businesses can successfully compete for and win public sector contracts.",
    Content: "Small businesses often face challenges when competing for public sector contracts, but there are numerous opportunities available for those who understand the system. Many governments have specific programs and frameworks designed to support small business participation...",
    Imagelink: "",
    'Created Time': "2023-12-28T16:45:00Z",
    'Target Keyword': "small business procurement"
  },
  {
    Primary: 5,
    Name: "Cybersecurity Requirements in Government Contracts",
    'SEO:Index': "cybersecurity-government-contracts",
    'SEO:Slug': "cybersecurity-government-contracts",
    'SEO:Title': "Cybersecurity Requirements in Government Contracts",
    'SEO:Description': "Understanding the cybersecurity requirements and standards that apply to government contracts and how to meet them.",
    Content: "Cybersecurity has become a critical requirement in government contracts, with strict standards and compliance requirements that suppliers must meet. Understanding these requirements is essential for any business looking to work with the public sector...",
    Imagelink: "",
    'Created Time': "2023-12-20T11:20:00Z",
    'Target Keyword': "cybersecurity procurement"
  },
  {
    Primary: 6,
    Name: "Innovation in Public Sector Procurement",
    'SEO:Index': "innovation-public-sector-procurement",
    'SEO:Slug': "innovation-public-sector-procurement",
    'SEO:Title': "Innovation in Public Sector Procurement",
    'SEO:Description': "How innovation is driving changes in public sector procurement and creating new opportunities for forward-thinking companies.",
    Content: "Innovation is transforming public sector procurement, with governments increasingly seeking innovative solutions to complex challenges. This shift is creating new opportunities for companies that can offer creative, effective solutions...",
    Imagelink: "",
    'Created Time': "2023-12-15T13:10:00Z",
    'Target Keyword': "innovation procurement"
  },
  {
    Primary: 7,
    Name: "International Government Procurement Opportunities",
    'SEO:Index': "international-government-procurement",
    'SEO:Slug': "international-government-procurement",
    'SEO:Title': "International Government Procurement Opportunities",
    'SEO:Description': "Exploring opportunities for businesses to work with governments around the world and the challenges involved.",
    Content: "International government procurement offers significant opportunities for businesses willing to navigate the complexities of different regulatory environments. Understanding the requirements and processes in different countries is crucial...",
    Imagelink: "",
    'Created Time': "2023-12-10T08:30:00Z",
    'Target Keyword': "international procurement"
  },
  {
    Primary: 8,
    Name: "The Future of Public Sector Procurement",
    'SEO:Index': "future-public-sector-procurement",
    'SEO:Slug': "future-public-sector-procurement",
    'SEO:Title': "The Future of Public Sector Procurement",
    'SEO:Description': "Predictions and trends shaping the future of public sector procurement and what businesses need to prepare for.",
    Content: "The public sector procurement landscape is evolving rapidly, driven by technological advances, changing priorities, and new challenges. Understanding these trends is essential for businesses looking to succeed in this market...",
    Imagelink: "",
    'Created Time': "2023-12-05T15:25:00Z",
    'Target Keyword': "future procurement"
  }
];

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from('blogs' as any)
          .select('*')
          .order('Created Time', { ascending: false });
        
        if (error) {
          console.error('Error fetching blogs:', error);
          // Return sample data if there's an error
          return sampleBlogs;
        }
        
        // If no data is returned, use sample data
        if (!data || data.length === 0) {
          console.log('No blogs found in database, using sample data');
          return sampleBlogs;
        }
        
        return (data as unknown) as BlogPost[];
      } catch (error) {
        console.error('Exception fetching blogs:', error);
        // Return sample data on exception
        return sampleBlogs;
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
};

export const useBlogBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['blog', slug],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from('blogs' as any)
          .select('*')
          .eq('"SEO:Slug"', slug)
          .single();
        
        if (error) {
          console.error('Error fetching blog:', error);
          // Try to find in sample data
          const sampleBlog = sampleBlogs.find(blog => blog['SEO:Slug'] === slug);
          if (sampleBlog) {
            return sampleBlog;
          }
          throw error;
        }
        
        return (data as unknown) as BlogPost;
      } catch (error) {
        console.error('Exception fetching blog:', error);
        // Try to find in sample data
        const sampleBlog = sampleBlogs.find(blog => blog['SEO:Slug'] === slug);
        if (sampleBlog) {
          return sampleBlog;
        }
        throw error;
      }
    },
    enabled: !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
};
