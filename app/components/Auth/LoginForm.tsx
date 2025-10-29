import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { supabase } from '../../lib/supabase'
import { router } from 'expo-router'
import { useLocalization } from '../../lib/localization'

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [loginType, setLoginType] = useState<'email' | 'username'>('email')
    const { t } = useLocalization()

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert(t('error'), t('fillAllFields'))
            return
        }

        setLoading(true)
        
        try {
            let loginData;
            
            if (loginType === 'email') {
                // Login with email
                loginData = await supabase.auth.signInWithPassword({ 
                    email: email.trim().toLowerCase(), 
                    password 
                })
            } else {
                // Login with username - first get user's email from username
                const { data: userData, error: userError } = await supabase
                    .from('users')
                    .select('email')
                    .eq('username', email.trim().toLowerCase())
                    .single()
                
                if (userError || !userData) {
                    Alert.alert(t('loginError'), 'Username not found')
                    setLoading(false)
                    return
                }
                
                // Then login with the found email
                loginData = await supabase.auth.signInWithPassword({ 
                    email: userData.email, 
                    password 
                })
            }
            
            if (loginData.error) {
                Alert.alert(t('loginError'), loginData.error.message)
            } else {
                // Úspěšné přihlášení - přesměrování na homepage
                console.log(t('loginSuccessful'), loginData.data.user?.email)
                router.replace('/')
            }
        } catch (error) {
            Alert.alert(t('error'), t('unexpectedError'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <View className='space-y-6'>
            {/* Email/Username Input with Toggle */}
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg mb-[1.5rem]'>
                <View className='flex-row items-center px-4 py-4'>
                    {/* Small Toggle Button */}
                    <View className='bg-[#2a2a2a] rounded-lg p-1 mr-3'>
                        <View className='flex-row'>
                            <TouchableOpacity
                                className={`px-2 py-1 rounded ${loginType === 'email' ? 'bg-blue-600' : 'bg-transparent'}`}
                                onPress={() => setLoginType('email')}
                            >
                                <Ionicons 
                                    name="mail-outline" 
                                    size={14} 
                                    color={loginType === 'email' ? 'white' : '#9CA3AF'} 
                                />
                            </TouchableOpacity>
                            <TouchableOpacity
                                className={`px-2 py-1 rounded ${loginType === 'username' ? 'bg-blue-600' : 'bg-transparent'}`}
                                onPress={() => setLoginType('username')}
                            >
                                <Ionicons 
                                    name="person-outline" 
                                    size={14} 
                                    color={loginType === 'username' ? 'white' : '#9CA3AF'} 
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                    
                    {/* Input Field */}
                    <TextInput
                        className='flex-1 text-white text-base'
                        placeholder={loginType === 'email' ? t('email') : 'Username'}
                        placeholderTextColor="#9CA3AF"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType={loginType === 'email' ? "email-address" : "default"}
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
                        placeholder={t('password')}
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
                <Text className='text-blue-400 text-sm font-medium'>{t('forgotPassword')}</Text>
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
                            {t('loggingIn')}
                        </Text>
                    </View>
                ) : (
                    <View className='flex-row items-center justify-center'>
                        <Ionicons name="log-in" size={20} color="white" />
                        <Text className='text-white ml-2 font-semibold text-lg'>
                            {t('loginButton')}
                        </Text>
                    </View>
                )}
            </TouchableOpacity>

            {/* Register Link */}
            <View className='flex-row justify-center items-center mt-4'>
                <Text className='text-gray-400 text-sm'>{t('noAccount')} </Text>
                <TouchableOpacity onPress={() => router.push('/auth?mode=register')}>
                    <Text className='text-blue-400 text-sm font-medium'>{t('signUpHere')}</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}