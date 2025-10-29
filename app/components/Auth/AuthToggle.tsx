import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useLocalization } from '../../lib/localization'

interface AuthToggleProps {
    mode: 'login' | 'register'
    onModeChange: (mode: 'login' | 'register') => void
}

export default function AuthToggle({ mode, onModeChange }: AuthToggleProps) {
    const { t } = useLocalization()
    console.log('AuthToggle mode:', mode) // Debug výpis
    
    return (
        <View className='mx-6 bg-[#1a1a1a]/90 rounded-2xl p-1 border border-[#333] shadow-lg'>
            <View className='flex-row'>
                <TouchableOpacity
                    className={`flex-1 py-3 rounded-xl ${
                        mode === 'login' 
                            ? 'bg-blue-600 shadow-lg' 
                            : 'bg-transparent'
                    }`}
                    onPress={() => {
                        console.log('Kliknuto na LOGIN')
                        onModeChange('login')
                    }}
                >
                    <View className='flex-row items-center justify-center'>
                        <Ionicons 
                            name="log-in" 
                            size={18} 
                            color={mode === 'login' ? 'white' : '#9CA3AF'} 
                        />
                        <Text className={`ml-2 font-semibold ${
                            mode === 'login' ? 'text-white' : 'text-gray-400'
                        }`}>
                            {t('loginMode')}
                        </Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity
                    className={`flex-1 py-3 rounded-xl ${
                        mode === 'register' 
                            ? 'bg-purple-600 shadow-lg' 
                            : 'bg-transparent'
                    }`}
                    onPress={() => {
                        console.log('Kliknuto na REGISTRACE')
                        onModeChange('register')
                    }}
                >
                    <View className='flex-row items-center justify-center'>
                        <Ionicons 
                            name="person-add" 
                            size={18} 
                            color={mode === 'register' ? 'white' : '#9CA3AF'} 
                        />
                        <Text className={`ml-2 font-semibold ${
                            mode === 'register' ? 'text-white' : 'text-gray-400'
                        }`}>
                            {t('registerMode')}
                        </Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    )
}