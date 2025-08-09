import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('إعدادات Supabase مفقودة. يرجى التحقق من متغيرات البيئة.')
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

export default supabase