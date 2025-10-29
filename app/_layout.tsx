import { Stack } from "expo-router";
import { AuthProvider } from "./components/Auth/AuthContext";
import { WelcomeProvider } from "./components/Welcome/WelcomeContext";
import { LocalizationProvider } from "./lib/localization/index";
import "./globals.css";

export default function RootLayout() {
    return (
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
    )
}