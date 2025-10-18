// Server-side Supabase client (no localStorage dependency)
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://mogkuoomjmisrcuhvtsd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1vZ2t1b29tam1pc3JjdWh2dHNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA4NjA2NzcsImV4cCI6MjA2NjQzNjY3N30.C99sgCD5LfaeeiPbYDXJ8PrVdk8otOLhpKtq3xWuMZc";

// Server-side client without localStorage
export const supabaseServer = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  }
}); 