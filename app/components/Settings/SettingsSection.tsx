import React, { ReactNode } from 'react'
import { View, Text } from 'react-native'

type Props = {
  title: string
  children: ReactNode
}

const SettingsSection = ({ title, children }: Props) => {
  return (
    <View className="mt-4 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A] mx-6">
      <Text className="text-white font-semibold mb-3">{title}</Text>
      {children}
    </View>
  )
}

export default SettingsSection