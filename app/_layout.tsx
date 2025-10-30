import { Stack } from "expo-router";
import { AuthProvider } from "./components/Auth/AuthContext";
import { WelcomeProvider } from "./components/Welcome/WelcomeContext";
import { LocalizationProvider } from "./lib/localization/index";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect } from 'react';
import "./globals.css";

export default function RootLayout() {
    useEffect(() => {
        console.log('🏗️ _layout.tsx - Root layout mounted')
        return () => {
            console.log('🏗️ _layout.tsx - Root layout unmounting')
        }
    }, [])

    console.log('🏗️ _layout.tsx - Rendering root layout')

    return (
        <SafeAreaProvider>
            <LocalizationProvider>
                <WelcomeProvider>
                    <AuthProvider>
                        <Stack>
                            <Stack.Screen name="index" options={{ headerShown: false }} />
                            <Stack.Screen name="welcome" options={{ headerShown: false }} />
                            <Stack.Screen name="auth" options={{ headerShown: false }} />
                            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                        </Stack>
                    </AuthProvider>
                </WelcomeProvider>
            </LocalizationProvider>
        </SafeAreaProvider>
    )
}