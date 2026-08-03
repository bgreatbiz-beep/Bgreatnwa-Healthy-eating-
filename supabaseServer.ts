import { createClient } from "@supabase/supabase-js";

// Server-only client using the service role key — never import this
// from a client component. Used inside app/api/**/route.ts handlers.
export function supabaseServer() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}
