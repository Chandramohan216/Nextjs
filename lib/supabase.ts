import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error(
    "Missing Supabase configuration. Set SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY or the NEXT_PUBLIC_* equivalents."
  );
}

export const supabaseServerClient = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false },
});
