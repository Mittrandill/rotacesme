import { supabase } from '@/lib/supabase';
import type { DataSource } from '@/types/database';

export async function getDataSources(): Promise<DataSource[]> {
  const { data, error } = await supabase
    .from('data_sources')
    .select('*')
    .eq('is_active', true)
    .order('name');

  if (error) throw error;
  return data;
}
