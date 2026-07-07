import { supabase } from '@/lib/supabase';
import type { TaxiStandWithRelations } from '@/types/database';

const TAXI_SELECT = `
  *,
  region:regions(id, name, slug),
  source:data_sources(id, name, url)
`;

export async function getTaxiStands(): Promise<TaxiStandWithRelations[]> {
  const { data, error } = await supabase
    .from('taxi_stands')
    .select(TAXI_SELECT)
    .eq('is_active', true)
    .order('is_featured', { ascending: false })
    .order('name');

  if (error) throw error;
  return data as unknown as TaxiStandWithRelations[];
}

export async function getTaxiStandById(id: string): Promise<TaxiStandWithRelations> {
  const { data, error } = await supabase
    .from('taxi_stands')
    .select(TAXI_SELECT)
    .eq('id', id)
    .eq('is_active', true)
    .single();

  if (error) throw error;
  return data as unknown as TaxiStandWithRelations;
}
