import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  label: string
  selected?: boolean
  onPress?: () => void
}

const SettingsRadioRow = ({ label, selected = false, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} className="py-2">
      <View className="flex-row items-center justify-between">
        <Text className="text-gray-200 text-base">{label}</Text>
        {selected ? (
          <Ionicons name="radio-button-on" size={18} color="#6EC1FF" />
        ) : (
          <Ionicons name="radio-button-off" size={18} color="#A8B5DB" />
        )}
      </View>
    </TouchableOpacity>
  )
}

export default SettingsRadioRow