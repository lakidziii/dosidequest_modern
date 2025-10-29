import React from 'react'
import { View, Alert } from 'react-native'
import SettingsSection from './SettingsSection'
import SettingsLinkRow from './SettingsLinkRow'
import { supabase } from '../../lib/supabase'

const AccountSection = () => {
  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      Alert.alert('Sign out failed', error.message)
    } else {
      Alert.alert('Signed out', 'Byl jsi odhlášen.')
    }
  }

  return (
    <SettingsSection title="Account">
      <View>
        <SettingsLinkRow label="Manage Account" onPress={() => Alert.alert('Info', 'Brzy!')} />
        <SettingsLinkRow label="Sign Out" onPress={handleSignOut} />
      </View>
    </SettingsSection>
  )
}

export default AccountSection