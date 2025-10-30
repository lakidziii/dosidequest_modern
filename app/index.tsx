import { useRouter } from 'expo-router'
import { useAuth } from './components/Auth/AuthContext'
import { ActivityIndicator, View } from 'react-native'
import { useEffect } from 'react'

export default function Index() {
    const { session, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        console.log('🔄 Index.tsx - Component mounted/re-rendered')
        return () => {
            console.log('🔄 Index.tsx - Component unmounting')
        }
    }, [])

    useEffect(() => {
        console.log('🔍 Index.tsx - Auth state changed:', {
            loading,
            hasSession: !!session,
            sessionId: session?.user?.id || 'none',
            timestamp: new Date().toISOString()
        })
    }, [loading, session])

    useEffect(() => {
        if (!loading) {
            if (session) {
                console.log('✅ Index.tsx - Navigating to /(tabs), session ID:', session.user?.id)
                router.replace('/(tabs)')
            } else {
                console.log('❌ Index.tsx - Navigating to /welcome (no session)')
                router.replace('/welcome')
            }
        }
    }, [loading, session, router])

    console.log('📍 Index.tsx - Render cycle:', {
        loading,
        hasSession: !!session,
        sessionStatus: session ? 'Přihlášen' : 'Nepřihlášen',
        timestamp: new Date().toISOString()
    })

    if (loading) {
        console.log('⏳ Index.tsx - Zobrazuji loading screen')
        return (
            <View className="flex-1 justify-center items-center bg-primary_light">
                <ActivityIndicator size="large" color="#3B82F6" />
            </View>
        )
    }

    // Zobrazíme loading screen i během navigace
    return (
        <View className="flex-1 justify-center items-center bg-primary_light">
            <ActivityIndicator size="large" color="#3B82F6" />
        </View>
    )
}