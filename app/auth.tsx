import React, { useEffect, useRef } from 'react'
import { View, Text, Image, ImageBackground, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Animated, Dimensions } from 'react-native'
import { images } from '@/constants/images'
import LoginForm from './components/Auth/LoginForm'
import RegisterForm from './components/Auth/RegisterForm'
import { useLocalSearchParams, router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useLocalization } from './lib/localization'

export default function Auth() {
    const { mode } = useLocalSearchParams()
    const currentMode = mode === 'register' ? 'register' : 'login'
    const { t } = useLocalization()
    
    // Získání šířky obrazovky pro responzivní animace
    const screenWidth = Dimensions.get('window').width
    const toggleWidth = (screenWidth - 48) / 2 // 48px = margin 24px z každé strany
    
    // Animace pro přepínání
    const slideAnim = useRef(new Animated.Value(currentMode === 'register' ? 1 : 0)).current
    const fadeAnim = useRef(new Animated.Value(1)).current
    const scaleAnim = useRef(new Animated.Value(1)).current
    
    console.log('Auth stránka načtena, mode:', currentMode)

    // Animace při změně módu
    useEffect(() => {
        Animated.sequence([
            // Fade out a mírné zmenšení
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 0.3,
                    duration: 150,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 0.95,
                    duration: 150,
                    useNativeDriver: true,
                }),
            ]),
            // Fade in a návrat na původní velikost
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]),
        ]).start()
    }, [currentMode])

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
                    <View className='items-center mt-16'>
                        <View className=''>
                            <Image 
                                source={images.sudo}
                                className='h-[15rem] w-[15rem]'
                                resizeMode="contain"
                            />
                        </View>
                    </View>
                    {/* Navigation Toggle */}
                    <View className='mx-6 mb-8 mt-[-3rem]'>
                        <View className='bg-[#1a1a1a]/95 rounded-2xl p-1.5 border border-[#333]/50 shadow-2xl backdrop-blur-sm'>
                            <View className='flex-row relative'>
                                {/* Sliding Background Indicator */}
                                <Animated.View 
                                    className={`absolute top-0 bottom-0 w-1/2 rounded-xl shadow-lg ${
                                        currentMode === 'login' ? 'bg-blue-600' : 'bg-purple-600'
                                    }`}
                                    style={{
                                        transform: [{
                                            translateX: slideAnim.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [0, toggleWidth], // Responzivní posun
                                            })
                                        }]
                                    }}
                                />
                                
                                <TouchableOpacity
                                    className='flex-1 py-4 rounded-xl z-10'
                                    onPress={() => {
                                        console.log('Navigace na login')
                                        Animated.timing(slideAnim, {
                                            toValue: 0,
                                            duration: 300,
                                            useNativeDriver: true,
                                        }).start()
                                        router.push('/auth')
                                    }}
                                    activeOpacity={0.8}
                                >
                                    <View className='flex-row items-center justify-center'>
                                        <Ionicons 
                                            name="log-in" 
                                            size={20} 
                                            color={currentMode === 'login' ? 'white' : '#9CA3AF'} 
                                        />
                                        <Text className={`ml-2 font-bold text-base ${
                                            currentMode === 'login' ? 'text-white' : 'text-gray-400'
                                        }`}>
                                            {t('loginMode')}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                                
                                <TouchableOpacity
                                    className='flex-1 py-4 rounded-xl z-10'
                                    onPress={() => {
                                        console.log('Navigace na register')
                                        Animated.timing(slideAnim, {
                                            toValue: 1,
                                            duration: 300,
                                            useNativeDriver: true,
                                        }).start()
                                        router.push('/auth?mode=register')
                                    }}
                                    activeOpacity={0.8}
                                >
                                    <View className='flex-row items-center justify-center'>
                                        <Ionicons 
                                            name="person-add" 
                                            size={20} 
                                            color={currentMode === 'register' ? 'white' : '#9CA3AF'} 
                                        />
                                        <Text className={`ml-2 font-bold text-base ${
                                            currentMode === 'register' ? 'text-white' : 'text-gray-400'
                                        }`}>
                                            {t('registerMode')}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Auth Form */}
                    <View className='flex-1 px-6 mb-8'>
                        <Animated.View 
                            className='bg-[#1a1a1a]/90 rounded-3xl p-8 border border-[#333]/50 shadow-2xl backdrop-blur-sm'
                            style={{
                                opacity: fadeAnim,
                                transform: [{ scale: scaleAnim }]
                            }}
                        >
                            {/* Form Header */}
                            <View className='mb-6'>
                                <View className='flex-row items-center justify-center mb-3'>
                                    <View className={`w-12 h-12 rounded-full items-center justify-center ${
                                        currentMode === 'login' ? 'bg-blue-600/20' : 'bg-purple-600/20'
                                    }`}>
                                        <Ionicons 
                                            name={currentMode === 'login' ? 'log-in' : 'person-add'} 
                                            size={24} 
                                            color={currentMode === 'login' ? '#3B82F6' : '#9333EA'} 
                                        />
                                    </View>
                                </View>
                                <Text className='text-2xl font-bold text-white text-center mb-2'>
                                    {currentMode === 'login' ? t('welcomeBack') : t('createAccount')}
                                </Text>
                                <Text className='text-gray-400 text-center text-base'>
                                    {currentMode === 'login' 
                                        ? t('loginSubtitle') 
                                        : t('registerSubtitle')
                                    }
                                </Text>
                            </View>

                            {/* Form Content */}
                            {(() => {
                                console.log('Renderuji formulář pro:', currentMode)
                                if (currentMode === 'login') {
                                    console.log('Zobrazuji LoginForm')
                                    return <LoginForm />
                                } else {
                                    console.log('Zobrazuji RegisterForm')
                                    return <RegisterForm />
                                }
                            })()}
                        </Animated.View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    )
}