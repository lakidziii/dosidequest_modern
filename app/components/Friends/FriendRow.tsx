import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  name: string
  status?: 'online' | 'offline'
  isFriend?: boolean
  onPressPrimary?: () => void
}

const FriendRow = ({ name, status = 'offline', isFriend = true, onPressPrimary }: Props) => {
  const isOnline = status === 'online'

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
      <TouchableOpacity
        onPress={onPressPrimary}
        className={`px-3 py-1 rounded-xl ${isFriend ? 'bg-[#2a293c]' : 'bg-[#6EC1FF]'} `}
      >
        <Text className={`text-sm ${isFriend ? 'text-gray-200' : 'text-[#151312] font-semibold'}`}>
          {isFriend ? 'Message' : 'Add'}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default FriendRow