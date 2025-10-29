import React from 'react'
import { View, Text, Switch } from 'react-native'

type Props = {
  label: string
  value: boolean
  onChange: (val: boolean) => void
}

const SettingsToggleRow = ({ label, value, onChange }: Props) => {
  return (
    <View className="flex-row items-center justify-between py-2">
      <Text className="text-gray-200 text-base">{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#3A3A3A', true: '#6EC1FF' }}
        thumbColor={value ? '#FFFFFF' : '#BBBBBB'}
      />
    </View>
  )
}

export default SettingsToggleRow