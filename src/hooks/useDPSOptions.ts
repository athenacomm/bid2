
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useDPSOptions = () => {
  return useQuery({
    queryKey: ['dpsOptions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('biddable')
        .select('DPS')
        .not('DPS', 'is', null)
        .not('DPS', 'eq', '');

      if (error) {
        console.error('Error fetching DPS options:', error);
        throw error;
      }

      // Get unique DPS options
      const uniqueDPS = Array.from(new Set(data.map(item => item.DPS)))
        .filter(dps => dps && dps.trim() !== '')
        .sort();

      return uniqueDPS;
    }
  });
};
