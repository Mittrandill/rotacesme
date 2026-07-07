import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Anahtar yoksa uygulama açılışta çökmesin; servisler hata döner, ekranlar
// ErrorState gösterir. Gerçek değerler .env dosyasından gelir (bkz. .env.example).
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false }, // mobil tarafta oturum yok (anon okuma)
});
