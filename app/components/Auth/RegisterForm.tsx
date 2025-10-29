import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { UserService } from '../../lib/services/userService'
import { router } from 'expo-router'
import { useLocalization } from '../../lib/localization'

export default function RegisterForm() {
    const [username, setUsername] = useState('')
    const [nickname, setNickname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const { t } = useLocalization()

    const validateForm = () => {
        if (!username.trim()) {
            Alert.alert(t('error'), t('usernameRequired'))
            return false
        }
        if (username.length < 3) {
            Alert.alert(t('error'), t('usernameTooShort'))
            return false
        }
        if (!email.trim()) {
            Alert.alert(t('error'), t('emailRequired'))
            return false
        }
        if (!email.includes('@')) {
            Alert.alert(t('error'), t('validEmail'))
            return false
        }
        if (!password) {
            Alert.alert(t('error'), t('passwordRequired'))
            return false
        }
        if (password.length < 6) {
            Alert.alert(t('error'), t('passwordTooShort'))
            return false
        }
        if (password !== confirmPassword) {
            Alert.alert(t('error'), t('passwordsDontMatch'))
            return false
        }
        return true
    }

    const handleRegister = async () => {
        if (!validateForm()) return

        setLoading(true)
        
        try {
            const { user, error } = await UserService.createUser({
                username: username.trim(),
                nickname: nickname.trim() || username.trim(),
                email: email.trim().toLowerCase(),
                password: password,
                role: 'user'
            })

            if (error) {
                Alert.alert(t('registrationError'), error)
            } else {
                Alert.alert(
                    t('registrationSuccess'), 
                    t('accountCreated'),
                    [
                        {
                            text: 'OK',
                            onPress: () => router.push('/auth') // Přesměrování na login
                        }
                    ]
                )
            }
        } catch (error) {
            Alert.alert(t('error'), t('unexpectedRegError'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <View className='space-y-5'>
            {/* Username Input */}
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg mb-[1rem]'>
                <View className='flex-row items-center px-4 py-4'>
                    <Ionicons name="person-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        className='flex-1 ml-3 text-white text-base'
                        placeholder={t('username')}
                        placeholderTextColor="#9CA3AF"
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                        autoCorrect={false}
                        maxLength={50}
                    />
                </View>
            </View>

            {/* Nickname Input */}
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg mb-[1rem]'>
                <View className='flex-row items-center px-4 py-4'>
                    <Ionicons name="happy-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        className='flex-1 ml-3 text-white text-base'
                        placeholder={t('nickname')}
                        placeholderTextColor="#9CA3AF"
                        value={nickname}
                        onChangeText={setNickname}
                        autoCorrect={false}
                        maxLength={50}
                    />
                </View>
            </View>

            {/* Email Input */}
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg mb-[1rem]'>
                <View className='flex-row items-center px-4 py-4'>
                    <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        className='flex-1 ml-3 text-white text-base'
                        placeholder={t('email')}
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
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg mb-[1rem]'>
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

            {/* Confirm Password Input */}
            <View className='bg-[#1a1a1a]/90 rounded-2xl border border-[#333] shadow-lg'>
                <View className='flex-row items-center px-4 py-4'>
                    <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        className='flex-1 ml-3 text-white text-base'
                        placeholder={t('confirmPassword')}
                        placeholderTextColor="#9CA3AF"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry={!showConfirmPassword}
                        autoCapitalize="none"
                    />
                    <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                        <Ionicons 
                            name={showConfirmPassword ? "eye-outline" : "eye-off-outline"} 
                            size={20} 
                            color="#9CA3AF" 
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Password Requirements */}
            <View className='bg-[#1a1a1a]/50 rounded-xl p-4 border border-[#333]/50 mt-3'>
                <Text className='text-gray-400 text-sm mb-3 font-medium'>{t('passwordRequirements')}</Text>
                <View className='space-y-2'>
                    <View className='flex-row items-center'>
                        <Ionicons 
                            name={password.length >= 6 ? "checkmark-circle" : "ellipse-outline"} 
                            size={16} 
                            color={password.length >= 6 ? "#10B981" : "#9CA3AF"} 
                        />
                        <Text className={`ml-2 text-sm ${password.length >= 6 ? 'text-green-400' : 'text-gray-400'}`}>
                            {t('atLeast6Characters')}
                        </Text>
                    </View>
                    <View className='flex-row items-center'>
                        <Ionicons 
                            name={password === confirmPassword && password.length > 0 ? "checkmark-circle" : "ellipse-outline"} 
                            size={16} 
                            color={password === confirmPassword && password.length > 0 ? "#10B981" : "#9CA3AF"} 
                        />
                        <Text className={`ml-2 text-sm ${password === confirmPassword && password.length > 0 ? 'text-green-400' : 'text-gray-400'}`}>
                            {t('passwordsMatch')}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Register Button */}
            <TouchableOpacity
                className={`bg-purple-600 rounded-2xl py-4 mt-8 shadow-2xl border border-purple-400/40 ${loading ? 'opacity-50' : ''}`}
                onPress={handleRegister}
                disabled={loading}
            >
                {loading ? (
                    <View className='flex-row items-center justify-center'>
                        <ActivityIndicator color="white" size="small" />
                        <Text className='text-white ml-2 font-semibold text-lg'>
                            {t('registering')}
                        </Text>
                    </View>
                ) : (
                    <View className='flex-row items-center justify-center'>
                        <Ionicons name="person-add" size={20} color="white" />
                        <Text className='text-white ml-2 font-semibold text-lg'>
                            {t('registerButton')}
                        </Text>
                    </View>
                )}
            </TouchableOpacity>

            {/* Login Link */}
            <View className='flex-row justify-center items-center mt-4'>
                <Text className='text-gray-400 text-sm'>{t('haveAccount')} </Text>
                <TouchableOpacity onPress={() => router.push('/auth')}>
                    <Text className='text-purple-400 text-sm font-medium'>{t('signInHere')}</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}