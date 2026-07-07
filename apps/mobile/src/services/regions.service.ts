import { supabase } from '@/lib/supabase';
import type { Region } from '@/types/database';

export async function getRegions(): Promise<Region[]> {
  const { data, error } = await supabase
    .from('regions')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');

  if (error) throw error;
  return data;
}

export async function getPopularRegions(): Promise<Region[]> {
  const { data, error } = await supabase
    .from('regions')
    .select('*')
    .eq('is_active', true)
    .eq('is_popular', true)
    .order('sort_order');

  if (error) throw error;
  return data;
}
