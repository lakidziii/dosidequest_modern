import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  name: string
  status?: 'online' | 'offline'
  isFriend?: boolean
  onPressPrimary?: () => void
  primaryButtonText?: string
}

const FriendRow = ({ 
  name, 
  status = 'offline', 
  isFriend = true, 
  onPressPrimary,
  primaryButtonText
}: Props) => {
  const isOnline = status === 'online'
  
  const getButtonText = () => {
    if (primaryButtonText) return primaryButtonText
    return isFriend ? 'Odebrat' : 'Přidat'
  }

  const getButtonStyle = () => {
    if (isFriend) {
      return 'bg-red-600' // Červené pozadí pro odebrání
    }
    return 'bg-[#6EC1FF]' // Modré pozadí pro přidání
  }

  const getTextStyle = () => {
    if (isFriend) {
      return 'text-white font-semibold' // Bílý text pro odebrání
    }
    return 'text-[#151312] font-semibold' // Tmavý text pro přidání
  }

  return (
    <View className="flex-row items-center justify-between py-2">
      <View className="flex-row items-center gap-3">
        <Ionicons name="person-circle" size={28} color={isOnline ? '#6EC1FF' : '#A8B5DB'} />
        <View>
          <Text className="text-gray-200 text-base">{name}</Text>
          <View className="flex-row items-center gap-1">
            <View className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-500'}`} />
            <Text className="text-gray-500 text-xs">{isOnline ? 'Online' : 'Offline'}</Text>
          </View>
        </View>
      </View>
      {onPressPrimary && (
        <TouchableOpacity
          onPress={onPressPrimary}
          className={`px-3 py-1 rounded-xl ${getButtonStyle()}`}
        >
          <Text className={`text-sm ${getTextStyle()}`}>
            {getButtonText()}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

export default FriendRow