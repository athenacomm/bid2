
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface SearchParams {
  searchTerm?: string;
  category?: string;
  frameworkOwner?: string;
  ownerCategory?: string;
  dps?: string;
}

export const useAdvancedFrameworkSearch = ({
  searchTerm,
  category,
  frameworkOwner,
  ownerCategory,
  dps,
}: SearchParams) => {
  return useQuery({
    queryKey: ['advancedFrameworkSearch', searchTerm, category, frameworkOwner, ownerCategory, dps],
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

      if (frameworkOwner) {
        query = query.eq('Framework Owner', frameworkOwner);
      }

      if (ownerCategory) {
        query = query.eq('Owner Category', ownerCategory);
      }

      if (dps) {
        query = query.eq('DPS', dps);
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
