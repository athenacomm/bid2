import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

type Framework = Tables<'biddable'>;

export const useFrameworkDetails = (frameworkId: number | null) => {
  return useQuery({
    queryKey: ['framework-details', frameworkId],
    queryFn: async (): Promise<Framework | null> => {
      if (!frameworkId) return null;

      const { data, error } = await supabase
        .from('biddable')
        .select('*')
        .eq('ID', frameworkId)
        .single();

      if (error) {
        console.error('Error fetching framework details:', error);
        throw error;
      }

      return data;
    },
    enabled: !!frameworkId,
  });
}; 