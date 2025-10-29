import React, { useState } from 'react'
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useLocalization, getAllLanguages, SupportedLanguage } from '../../lib/localization'

export default function LanguageSettingsSection() {
    const [isModalVisible, setIsModalVisible] = useState(false)
    const { language, setLanguage, t } = useLocalization()
    
    const languages = getAllLanguages()
    const selectedLang = languages.find(lang => lang.code === language) || languages[0]

    const handleLanguageSelect = async (languageCode: string) => {
        await setLanguage(languageCode as SupportedLanguage)
        setIsModalVisible(false)
    }

    const renderLanguageItem = ({ item }: { item: typeof languages[0] }) => (
        <TouchableOpacity
            className={`flex-row items-center p-4 border-b border-gray-200 dark:border-gray-700 ${
                item.code === language ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-transparent'
            }`}
            onPress={() => handleLanguageSelect(item.code)}
        >
            <Text className='text-2xl mr-3'>{item.flag}</Text>
            <Text className={`text-lg font-medium flex-1 ${
                item.code === language ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
            }`}>
                {item.nativeName}
            </Text>
            {item.code === language && (
                <Ionicons name="checkmark" size={24} color="#3B82F6" />
            )}
        </TouchableOpacity>
    )

    return (
        <View className='mb-6'>
            <Text className='text-gray-900 dark:text-white font-semibold text-lg mb-3'>
                {t('language')}
            </Text>
            
            <TouchableOpacity
                className='bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4'
                onPress={() => setIsModalVisible(true)}
            >
                <View className='flex-row items-center justify-between'>
                    <View className='flex-row items-center'>
                        <Text className='text-2xl mr-3'>{selectedLang.flag}</Text>
                        <Text className='text-gray-900 dark:text-white font-medium text-lg'>
                            {selectedLang.nativeName}
                        </Text>
                    </View>
                    <Ionicons 
                        name="chevron-down" 
                        size={24} 
                        color="#9CA3AF" 
                    />
                </View>
            </TouchableOpacity>

            <Modal
                visible={isModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setIsModalVisible(false)}
            >
                <View className='flex-1 justify-end bg-black/50'>
                    <View className='bg-white dark:bg-gray-800 rounded-t-3xl border-t border-gray-200 dark:border-gray-700 max-h-96'>
                        <View className='flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700'>
                            <Text className='text-gray-900 dark:text-white font-bold text-xl'>
                                {t('language')}
                            </Text>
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