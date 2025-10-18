
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useFrameworkSearch = (searchTerm: string, category?: string) => {
  return useQuery({
    queryKey: ['frameworks', searchTerm, category],
    queryFn: async () => {
      let query = supabase
        .from('biddable')
        .select('*')
        .not('Framework Name', 'is', null)
        .not('Framework Name', 'eq', '');

      if (searchTerm) {
        query = query.or(
          `Framework Name.ilike.%${searchTerm}%,Description.ilike.%${searchTerm}%,Framework Owner.ilike.%${searchTerm}%`
        );
      }

      if (category) {
        query = query.eq('Category', category);
      }

      const { data, error } = await query.order('Framework Name');

      if (error) {
        console.error('Error fetching frameworks:', error);
        throw error;
      }

      return data;
    }
  });
};
