import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;

export const supabaseAdmin = createClient(
  url,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { db: { schema: 'public' } }
);

export const supabasePublic = createClient(
  url,
  process.env.SUPABASE_ANON_KEY,
  { auth: { persistSession: false }, db: { schema: 'public' } }
);
