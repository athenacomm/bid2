
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useFrameworkOwners = () => {
  return useQuery({
    queryKey: ['frameworkOwners'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('biddable')
        .select('Framework Owner')
        .not('Framework Owner', 'is', null)
        .not('Framework Owner', 'eq', '');

      if (error) {
        console.error('Error fetching framework owners:', error);
        throw error;
      }

      // Get unique framework owners
      const uniqueOwners = Array.from(new Set(data.map(item => item['Framework Owner'])))
        .filter(owner => owner && owner.trim() !== '')
        .sort();

      return uniqueOwners;
    }
  });
};
