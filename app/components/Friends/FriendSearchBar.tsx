import React from 'react'
import { View, TextInput } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  value?: string
  onChangeText?: (text: string) => void
}

const FriendSearchBar = ({ value = '', onChangeText }: Props) => {
  return (
    <View className="flex-row items-center bg-[#151312] border border-[#2a293c] rounded-2xl px-3 py-2">
      <Ionicons name="search" size={18} color="#A8B5DB" />
      <TextInput
        className="ml-2 text-gray-200 text-base flex-1"
        placeholder="Hledat přátele..."
        placeholderTextColor="#7b7b8e"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  )
}

export default FriendSearchBar