import { createClient } from '@supabase/supabase-js'
import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'

// Avoid SSR/web build crashes: AsyncStorage references window on web.
const isBrowser = typeof window !== 'undefined'

export const supabase = createClient(
    'https://ifpbzfjumisljinbwpym.supabase.co', // Získáš v Supabase Dashboard
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmcGJ6Zmp1bWlzbGppbmJ3cHltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NTM0MDUsImV4cCI6MjA3NzIyOTQwNX0.6CxqL69Yl35l2dJP4t8RxwTBfre7TIbvQG8OSogqT9A', // Získáš v Supabase Dashboard
    {
        auth: {
            storage: isBrowser ? AsyncStorage : undefined,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    }
)

export default supabase;