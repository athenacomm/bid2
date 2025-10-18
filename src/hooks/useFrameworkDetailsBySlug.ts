import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

type Framework = Tables<'biddable'>;

export const useFrameworkDetailsBySlug = (slug: string | null) => {
  return useQuery({
    queryKey: ['framework-details-by-slug', slug],
    queryFn: async (): Promise<Framework | null> => {
      if (!slug) return null;

      console.log('=== Framework Details Debug ===');
      console.log('Looking for framework with slug:', slug);
      
      // Primary method: Find by Slug (using filter for special characters)
      console.log('Trying to find framework by Slug:', slug);
      const seoResult = await supabase
        .from('biddable')
        .select('*')
        .filter('Slug', 'eq', slug)
        .single();

      console.log('Slug query result:', seoResult);

      if (!seoResult.error && seoResult.data) {
        console.log('Found framework by Slug:', seoResult.data);
        console.log('=== End Framework Details Debug ===');
        return seoResult.data;
      }

      // Fallback: Try to find by ID (if slug is a number)
      const frameworkId = parseInt(slug);
      if (!isNaN(frameworkId)) {
        console.log('Slug lookup failed, trying ID lookup:', frameworkId);
        const idResult = await supabase
          .from('biddable')
          .select('*')
          .eq('ID', frameworkId)
          .single();

        console.log('ID query result:', idResult);

        if (!idResult.error && idResult.data) {
          console.log('Found framework by ID:', idResult.data);
          console.log('=== End Framework Details Debug ===');
          return idResult.data;
        }
      }

      // If both lookups failed, return null
      console.log('No framework found');
      console.log('=== End Framework Details Debug ===');
      return null;
    },
    enabled: !!slug,
  });
}; 