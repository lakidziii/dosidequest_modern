import React from 'react'
import { View, Text } from 'react-native'

const SettingsHeader = () => {
  return (
    <View className="px-6 mt-4 mb-2">
      <Text className="text-white text-2xl font-semibold">Settings</Text>
      <Text className="text-gray-400 text-sm mt-1">Uprav si aplikaci podle sebe</Text>
    </View>
  )
}

export default SettingsHeader