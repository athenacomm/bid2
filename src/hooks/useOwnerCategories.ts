
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useOwnerCategories = () => {
  return useQuery({
    queryKey: ['ownerCategories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('biddable')
        .select('Owner Category')
        .not('Owner Category', 'is', null)
        .not('Owner Category', 'eq', '');

      if (error) {
        console.error('Error fetching owner categories:', error);
        throw error;
      }

      // Get unique owner categories
      const uniqueCategories = Array.from(new Set(data.map(item => item['Owner Category'])))
        .filter(category => category && category.trim() !== '')
        .sort();

      return uniqueCategories;
    }
  });
};
