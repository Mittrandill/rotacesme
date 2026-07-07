import { supabase } from '@/lib/supabase';

export type AppSettings = {
  global_last_updated_at?: string;
  legal_disclaimer?: string;
  official_status_note?: string;
  [key: string]: string | undefined;
};

export async function getAppSettings(): Promise<AppSettings> {
  const { data, error } = await supabase.from('app_settings').select('key, value');
  if (error) throw error;

  const settings: AppSettings = {};
  for (const row of data) {
    settings[row.key] = row.value ?? undefined;
  }
  return settings;
}
