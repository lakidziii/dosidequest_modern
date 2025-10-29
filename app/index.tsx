import { Redirect } from 'expo-router'
import { useAuth } from './components/Auth/AuthContext'
import { ActivityIndicator, View } from 'react-native'

export default function Index() {
    const { session, loading } = useAuth()

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-primary_light">
                <ActivityIndicator size="large" color="#3B82F6" />
            </View>
        )
    }

    // Pokud je uživatel přihlášen, přesměruj na tabs
    if (session) {
        return <Redirect href="/(tabs)" />
    }

    // Pokud není přihlášen, přesměruj na welcome page
    return <Redirect href="/welcome" />
}