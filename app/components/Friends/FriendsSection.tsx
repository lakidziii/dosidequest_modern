import React from 'react'
import { View, Text } from 'react-native'

type Props = {
  title: string
  children: React.ReactNode
}

const FriendsSection = ({ title, children }: Props) => {
  return (
    <View className="bg-[#151312] rounded-2xl p-4 border border-[#2a293c]">
      <Text className="text-gray-200 text-lg font-semibold mb-3">{title}</Text>
      {children}
    </View>
  )
}

export default FriendsSection