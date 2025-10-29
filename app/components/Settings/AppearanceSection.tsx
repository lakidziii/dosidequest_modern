import React, { useState } from 'react'
import { View } from 'react-native'
import SettingsSection from './SettingsSection'
import SettingsToggleRow from './SettingsToggleRow'

const AppearanceSection = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  return (
    <SettingsSection title="Appearance">
      <View>
        <SettingsToggleRow label="Dark Mode" value={darkMode} onChange={setDarkMode} />
        <SettingsToggleRow label="Reduce Motion" value={reduceMotion} onChange={setReduceMotion} />
      </View>
    </SettingsSection>
  )
}

export default AppearanceSection