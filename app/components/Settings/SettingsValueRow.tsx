import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  label: string
  value: string
  onPress?: () => void
}

const SettingsValueRow = ({ label, value, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} className="py-2">
      <View className="flex-row items-center justify-between">
        <Text className="text-gray-200 text-base">{label}</Text>
        <View className="flex-row items-center gap-2">
          <Text className="text-gray-400 text-base">{value}</Text>
          <Ionicons name="chevron-forward" size={18} color="#A8B5DB" />
        </View>
      </View>
    </TouchableOpacity>
  )
}

export default SettingsValueRow