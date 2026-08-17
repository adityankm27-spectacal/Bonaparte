import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client. Reads credentials from Vite env vars:
 *   VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
 *
 * When these are NOT set the app runs in local mode (localStorage) — see
 * store/StoreContext.tsx. Once you create a Supabase project, paste the keys into
 * .env.local, run supabase/schema.sql, and switch the store to the Supabase adapter.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && anon);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anon!)
  : null;
