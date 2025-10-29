import React, { useState } from 'react'
import { View } from 'react-native'
import SettingsSection from './SettingsSection'
import SettingsToggleRow from './SettingsToggleRow'

const PrivacySection = () => {
  const [onlineStatus, setOnlineStatus] = useState(true)
  const [shareActivity, setShareActivity] = useState(false)

  return (
    <SettingsSection title="Privacy">
      <View>
        <SettingsToggleRow label="Show Online Status" value={onlineStatus} onChange={setOnlineStatus} />
        <SettingsToggleRow label="Share Activity" value={shareActivity} onChange={setShareActivity} />
      </View>
    </SettingsSection>
  )
}

export default PrivacySection