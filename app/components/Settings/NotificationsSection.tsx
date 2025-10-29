import React, { useState } from 'react'
import { View } from 'react-native'
import SettingsSection from './SettingsSection'
import SettingsToggleRow from './SettingsToggleRow'

const NotificationsSection = () => {
  const [pushEnabled, setPushEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)

  return (
    <SettingsSection title="Notifications">
      <View>
        <SettingsToggleRow label="Push Notifications" value={pushEnabled} onChange={setPushEnabled} />
        <SettingsToggleRow label="Sound" value={soundEnabled} onChange={setSoundEnabled} />
      </View>
    </SettingsSection>
  )
}

export default NotificationsSection