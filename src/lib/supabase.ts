import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Your Supabase project's details (Supabase dashboard -> Project Settings -> API).
// Both values are public ("publishable") and safe to keep in code.
// Never put the service_role key here.
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

let client: SupabaseClient | undefined;

export function getSupabase(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Supabase is not connected yet. Add the project URL and anon key.");
  }
  client ??= createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
