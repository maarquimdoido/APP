const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const env = {
  supabaseUrl,
  supabaseAnonKey,
  hasSupabase: Boolean(supabaseUrl && supabaseAnonKey),
};
