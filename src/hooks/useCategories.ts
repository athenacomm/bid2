
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('biddable')
        .select('Category')
        .not('Category', 'is', null)
        .not('Category', 'eq', '');

      if (error) {
        console.error('Error fetching categories:', error);
        throw error;
      }

      // Get unique categories
      const uniqueCategories = Array.from(new Set(data.map(item => item.Category)))
        .filter(category => category && category.trim() !== '')
        .sort();

      return uniqueCategories;
    }
  });
};
