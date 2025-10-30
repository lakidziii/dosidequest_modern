import { createClient } from '@supabase/supabase-js'
import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Platform } from 'react-native'

// Pro React Native vždy používáme AsyncStorage, pro web localStorage
const storage = Platform.OS === 'web' ? undefined : AsyncStorage

export const supabase = createClient(
    'https://ifpbzfjumisljinbwpym.supabase.co', // Získáš v Supabase Dashboard
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmcGJ6Zmp1bWlzbGppbmJ3cHltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NTM0MDUsImV4cCI6MjA3NzIyOTQwNX0.6CxqL69Yl35l2dJP4t8RxwTBfre7TIbvQG8OSogqT9A', // Získáš v Supabase Dashboard
    {
        auth: {
            storage: storage,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    }
)

export default supabase;