import { createClient } from '@supabase/supabase-js'

// Supabase is kept for future backend migration.
// Currently, all auth is handled by the mock system in useAuthStore.ts.
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://mwkwdfdlqplfndielzca.supabase.co'
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'sb_publishable_8ZkRX13sE_5mc4jXweuWrg_5qJ1EJCP'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
