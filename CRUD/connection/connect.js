import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = "https://aitdpxcelhuqgdnfwqnz.supabase.co";
const SUPABASE_ANOK_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpdGRweGNlbGh1cWdkbmZ3cW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI1MjQ3NDUsImV4cCI6MjEwODEwMDc0NX0.7aguAfuihRisNoKGoiupbANPEv1hkVFCHuLmuXxGKDA";

export const connection = createClient(SUPABASE_URL, SUPABASE_ANOK_KEY);