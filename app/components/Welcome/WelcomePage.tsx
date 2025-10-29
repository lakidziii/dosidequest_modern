import React, { useState } from 'react'
import { View, Text, Image, ImageBackground, TouchableOpacity, ScrollView } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { images } from '@/constants/images'
import { Link } from 'expo-router'
import LanguageSelector from './LanguageSelector'
import { useLocalization } from '../../lib/localization/index'

export default function WelcomePage() {
    const [selectedLanguage, setSelectedLanguage] = useState('en')
    const { t } = useLocalization()

    return (
        <View className='flex-1 bg-primary_light'>
            <ImageBackground source={images.bg} className='absolute w-full h-full z-0' />
            
            <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
                {/* Header with Logo */}
                <View className='items-center mt-1'>
                    <Image 
                        source={images.sudo}
                        className='h-64 w-64'
                        resizeMode="contain"
                    />
                </View>

                {/* Main Content */}
                <View className='px-8 mb-8 mt-[-4rem]'>
                    <View className='bg-[#1a1a1a]/90 rounded-3xl p-8 border border-[#333] shadow-xl mb-8'>
                        <View className='flex-row items-center justify-center mb-6'>
                            <Text className='text-3xl font-bold text-white mx-3'>
                                {t('welcomeToSudo')}
                            </Text>
                            <Ionicons name="sparkles" size={32} color="#8b5cf6" />
                        </View>
                        
                        <Text className='text-gray-300 text-center text-base leading-6 mb-8'>
                            {t('transformDaily')}
                        </Text>
                        
                        <View className='space-y-8'>
                            <View>
                                <View className='flex-row items-center mb-3'>
                                    <Ionicons name="key" size={24} color="#3b82f6" />
                                    <Text className='text-white font-bold text-xl ml-3'>
                                        {t('personalChallenge')}
                                    </Text>
                                </View>
                                <Text className='text-gray-300 text-base leading-6'>
                                    {t('personalChallengeDesc')}
                                </Text>
                            </View>

                            <View>
                                <View className='flex-row items-center mb-3 mt-5'>
                                    <Ionicons name="settings" size={24} color="#10b981" />
                                    <Text className='text-white font-bold text-xl ml-3'>
                                        {t('howItWorks')}
                                    </Text>
                                </View>
                                <Text className='text-gray-300 text-base leading-6'>
                                    {t('howItWorksDesc')}
                                </Text>
                            </View>

                            <View>
                                <View className='flex-row items-center mb-3 mt-5'>
                                    <Ionicons name="flash" size={24} color="#f59e0b" />
                                    <Text className='text-white font-bold text-xl ml-3'>
                                        {t('whyStartToday')}
                                    </Text>
                                </View>
                                <Text className='text-gray-300 text-base leading-6'>
                                    {t('whyStartTodayDesc')}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <LanguageSelector 
                        selectedLanguage={selectedLanguage}
                        onLanguageChange={setSelectedLanguage}
                    />
                </View>

                {/* Get Started Button */}
                <View className='px-8 pb-12'>
                    <Link href="/auth" asChild>
                        <TouchableOpacity
                            className='bg-purple-600 rounded-3xl py-6 shadow-2xl border border-purple-400/40'
                            activeOpacity={0.9}
                        >
                            <View className='flex-row items-center justify-center'>
                                <Ionicons name="rocket" size={28} color="white" />
                                <Text className='text-white text-center font-black text-2xl tracking-wide mx-3'>
                                    {t('startYourJourney')}
                                </Text>
                                <Ionicons name="arrow-forward-circle" size={28} color="white" />
                            </View>
                        </TouchableOpacity>
                    </Link>
                </View>
            </ScrollView>
        </View>
    )
}