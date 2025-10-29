import React, { useState } from 'react'
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useLocalization, getAllLanguages, SupportedLanguage } from '../../lib/localization/index'

interface LanguageSelectorProps {
    selectedLanguage?: string
    onLanguageChange?: (language: string) => void
}

export default function LanguageSelector({ selectedLanguage, onLanguageChange }: LanguageSelectorProps) {
    const [isModalVisible, setIsModalVisible] = useState(false)
    const { language, setLanguage, t } = useLocalization()
    
    const languages = getAllLanguages()
    const currentLanguage = selectedLanguage || language
    const selectedLang = languages.find(lang => lang.code === currentLanguage) || languages[0]

    const handleLanguageSelect = async (languageCode: string) => {
        await setLanguage(languageCode as SupportedLanguage)
        onLanguageChange?.(languageCode)
        setIsModalVisible(false)
    }

    const renderLanguageItem = ({ item }: { item: typeof languages[0] }) => (
        <TouchableOpacity
            className={`flex-row items-center p-4 border-b border-[#2A2A2A] ${
                item.code === currentLanguage ? 'bg-blue-500/20' : 'bg-transparent'
            }`}
            onPress={() => handleLanguageSelect(item.code)}
        >
            <Text className='text-2xl mr-3'>{item.flag}</Text>
            <Text className={`text-lg font-medium ${
                item.code === currentLanguage ? 'text-blue-400' : 'text-white'
            }`}>
                {item.nativeName}
            </Text>
            {item.code === currentLanguage && (
                <Ionicons name="checkmark" size={24} color="#3B82F6" className='ml-auto' />
            )}
        </TouchableOpacity>
    )

    return (
        <View className='mb-6'>
            <Text className='text-white font-semibold text-lg mb-3 px-1'>{t('language')}</Text>
            
            <TouchableOpacity
                className='bg-[#1e1e1e] rounded-2xl border border-[#2A2A2A] p-4'
                onPress={() => setIsModalVisible(true)}
            >
                <View className='flex-row items-center justify-between'>
                    <View className='flex-row items-center'>
                        <Text className='text-2xl mr-3'>{selectedLang.flag}</Text>
                        <Text className='text-white font-medium text-lg'>{selectedLang.nativeName}</Text>
                    </View>
                    <Ionicons name="chevron-down" size={24} color="#9CA3AF" />
                </View>
            </TouchableOpacity>

            <Modal
                visible={isModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setIsModalVisible(false)}
            >
                <View className='flex-1 justify-end bg-black/50'>
                    <View className='bg-[#1e1e1e] rounded-t-3xl border-t border-[#2A2A2A] max-h-96'>
                        <View className='flex-row items-center justify-between p-4 border-b border-[#2A2A2A]'>
                            <Text className='text-white font-bold text-xl'>{t('language')}</Text>
                            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                                <Ionicons name="close" size={24} color="#9CA3AF" />
                            </TouchableOpacity>
                        </View>
                        
                        <FlatList
                            data={languages}
                            renderItem={renderLanguageItem}
                            keyExtractor={(item) => item.code}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    )
}