import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

const configurado = Boolean(url && anonKey && !url.includes('SEU-PROJETO'))

/** Cliente Supabase, ou null quando o site roda em modo demonstração. */
export const supabase: SupabaseClient | null = configurado ? createClient(url!, anonKey!) : null

export const modoDemo = supabase === null
