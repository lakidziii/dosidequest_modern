import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { supabase } from '../../lib/supabase'
import { router } from 'expo-router'

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Chyba', 'Vyplňte všechna pole')
            return
        }

        setLoading(true)
        
        try {
            const { data, error } = await supabase.auth.signInWithPassword({ 
                email: email.trim().toLowerCase(), 
                password 
            })
            
            if (error) {
                Alert.alert('Chyba přihlášení', error.message)
            } else {
                // Úspěšné přihlášení - AuthContext automaticky zachytí změnu
                // a přesměruje uživatele
                console.log('Přihlášení úspěšné:', data.user?.email)
            }
        } catch (error) {
            Alert.alert('Chyba', 'Neočekávaná chyba při přihlašování')
        } finally {
            setLoading(false)
        }
    }

    return (
        <View className='space-y-6'>
            {/* Email Input */}
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg mb-[2rem]'>
                <View className='flex-row items-center px-4 py-4'>
                    <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        className='flex-1 ml-3 text-white text-base'
                        placeholder="Email"
                        placeholderTextColor="#9CA3AF"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                </View>
            </View>

            {/* Password Input */}
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg'>
                <View className='flex-row items-center px-4 py-4'>
                    <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        className='flex-1 ml-3 text-white text-base'
                        placeholder="Heslo"
                        placeholderTextColor="#9CA3AF"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons 
                            name={showPassword ? "eye-outline" : "eye-off-outline"} 
                            size={20} 
                            color="#9CA3AF" 
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity className='self-end mt-2'>
                <Text className='text-blue-400 text-sm font-medium'>Zapomenuté heslo?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
                className={`bg-blue-600 rounded-2xl py-4 mt-8 shadow-2xl border border-blue-400/40 ${loading ? 'opacity-50' : ''}`}
                onPress={handleLogin}
                disabled={loading}
            >
                {loading ? (
                    <View className='flex-row items-center justify-center'>
                        <ActivityIndicator color="white" size="small" />
                        <Text className='text-white ml-2 font-semibold text-lg'>
                            Přihlašuji...
                        </Text>
                    </View>
                ) : (
                    <View className='flex-row items-center justify-center'>
                        <Ionicons name="log-in" size={20} color="white" />
                        <Text className='text-white ml-2 font-semibold text-lg'>
                            Přihlásit se
                        </Text>
                    </View>
                )}
            </TouchableOpacity>

            {/* Register Link */}
            <View className='flex-row justify-center items-center mt-4'>
                <Text className='text-gray-400 text-sm'>Nemáte účet? </Text>
                <TouchableOpacity onPress={() => router.push('/auth?mode=register')}>
                    <Text className='text-blue-400 text-sm font-medium'>Zaregistrujte se</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}