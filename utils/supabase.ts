import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// Mobile clients use only the publishable key. RLS and grants enforce read-only access.
export const supabase = url && publishableKey ? createClient(url, publishableKey) : null;
