import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  label: string
  onPress?: () => void
}

const SettingsLinkRow = ({ label, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} className="py-2">
      <View className="flex-row items-center justify-between">
        <Text className="text-gray-200 text-base">{label}</Text>
        <Ionicons name="chevron-forward" size={18} color="#A8B5DB" />
      </View>
    </TouchableOpacity>
  )
}

export default SettingsLinkRow