// lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js'

// Estas variables deben estar en tu archivo .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Cliente Supabase listo para usar en toda la app
export const supabase = createClient(supabaseUrl, supabaseAnonKey)