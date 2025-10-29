import React, { useState } from 'react'
import { View, Text, Image, ImageBackground, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import { images } from '@/constants/images'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'
import AuthToggle from './AuthToggle'
import { useLocalization } from '../../lib/localization'

export default function AuthScreen() {
    const [mode, setMode] = useState<'login' | 'register'>('login')
    const { t } = useLocalization()

    console.log('AuthScreen mode:', mode) // Debug výpis

    return (
        <View className='flex-1 bg-primary_light'>
            <ImageBackground source={images.bg} className='absolute w-full h-full z-0' />
            
            <KeyboardAvoidingView 
                className='flex-1' 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView 
                    className='flex-1' 
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }}
                >
                    {/* Header with Logo */}
                    <View className='items-center mt-16 mb-8'>
                        <View className='h-28 w-28 bg-[#1a1a1a]/90 rounded-full justify-center items-center mb-6 border border-[#333] shadow-2xl'>
                            <Image 
                                source={images.logo}
                                className='h-20 w-20'
                                resizeMode="contain"
                            />
                        </View>
                        <Text className='text-4xl font-black text-white mb-2 tracking-wide'>
                            DoSideQuest
                        </Text>
                        <Text className='text-lg text-gray-300 font-medium'>
                            {t('startYourJourney')}
                        </Text>
                    </View>

                    {/* Auth Toggle */}
                    <AuthToggle mode={mode} onModeChange={setMode} />

                    {/* Auth Form */}
                    <View className='flex-1 px-6 mt-8 mb-8'>
                        <View className='bg-[#1a1a1a]/80 rounded-3xl p-6 border border-[#333] shadow-2xl'>
                            {(() => {
                                console.log('AuthScreen renderuje:', mode)
                                if (mode === 'login') {
                                    console.log('Renderuji LoginForm')
                                    return <LoginForm />
                                } else {
                                    console.log('Renderuji RegisterForm')
                                    return <RegisterForm />
                                }
                            })()}
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    )
}