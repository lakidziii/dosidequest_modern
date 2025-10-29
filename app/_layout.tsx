import { Stack } from "expo-router";
import { AuthProvider } from "./components/Auth/AuthContext";
import { WelcomeProvider } from "./components/Welcome/WelcomeContext";
import { LocalizationProvider } from "./lib/localization/index";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import "./globals.css";

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <LocalizationProvider>
                <WelcomeProvider>
                    <AuthProvider>
                        <Stack>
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