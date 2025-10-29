import React from 'react'
import { Alert, View } from 'react-native'
import SettingsSection from './SettingsSection'
import SettingsLinkRow from './SettingsLinkRow'
import AsyncStorage from '@react-native-async-storage/async-storage'

const DataSection = () => {
  const clearCache = async () => {
    try {
      await AsyncStorage.clear()
      Alert.alert('Cache cleared', 'Lokální data byla vyčištěna.')
    } catch (e) {
      Alert.alert('Error', 'Vymazání cache se nepodařilo.')
    }
  }

  return (
    <SettingsSection title="Data">
      <View>
        <SettingsLinkRow label="Clear Cache" onPress={clearCache} />
      </View>
    </SettingsSection>
  )
}

export default DataSection