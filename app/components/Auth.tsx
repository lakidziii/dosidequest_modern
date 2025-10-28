import React, { useState } from 'react'
import { View, TextInput, Text, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native'
import { supabase } from '../lib/supabase'

export default function Auth() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn')

    const handleAuth = async () => {
        setLoading(true)
        setMessage('')
        if (mode === 'signIn') {
            const { error } = await supabase.auth.signInWithPassword({ email, password })
            setMessage(error ? error.message : 'Přihlášení úspěšné')
        } else {
            const { error } = await supabase.auth.signUp({ email, password })
            setMessage(error ? error.message : 'Registrace úspěšná')
        }
        setLoading(false)
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-sky-50 justify-center items-center"
        >
            <View className="bg-white rounded-2xl shadow-md p-6 w-full max-w-xs">
                <Text className="text-xl font-bold text-sky-600 mb-6 text-center">
                    {mode === 'signIn' ? 'Přihlášení' : 'Registrace'}
                </Text>
                <TextInput
                    className="border border-gray-300 rounded-lg py-3 px-4 mb-4 text-base bg-gray-50 focus:border-sky-500"
                    placeholder="Email"
                    value={email}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    placeholderTextColor="#9ca3af"
                />
                <TextInput
                    className="border border-gray-300 rounded-lg py-3 px-4 mb-4 text-base bg-gray-50 focus:border-sky-500"
                    placeholder="Heslo"
                    value={password}
                    secureTextEntry
                    onChangeText={setPassword}
                    placeholderTextColor="#9ca3af"
                />
                {loading ? (
                    <ActivityIndicator size="large" color="#38bdf8" />
                ) : (
                    <TouchableOpacity
                        className="bg-sky-500 py-3 rounded-2xl mb-2"
                        onPress={handleAuth}
                        disabled={loading}
                    >
                        <Text className="text-white font-semibold text-center text-base">
                            {mode === 'signIn' ? 'Přihlásit se' : 'Registrovat'}
                        </Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => setMode(mode === 'signIn' ? 'signUp' : 'signIn')}>
                    <Text className="mt-3 text-sky-700 text-center underline">
                        {mode === 'signIn'
                            ? 'Nemáš účet? Zaregistruj se'
                            : 'Už máš účet? Přihlas se'}
                    </Text>
                </TouchableOpacity>
                {message ? (
                    <Text className="text-center text-red-500 mt-4">{message}</Text>
                ) : null}
            </View>
        </KeyboardAvoidingView>
    )
}
