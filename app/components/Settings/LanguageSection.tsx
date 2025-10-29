import React, { useState } from 'react'
import { Modal, View, Text, TouchableOpacity } from 'react-native'
import SettingsSection from './SettingsSection'
import SettingsRadioRow from './SettingsRadioRow'
import SettingsValueRow from './SettingsValueRow'

const LanguageSection = () => {
  const [language, setLanguage] = useState<'Čeština' | 'English' | 'Deutsch'>('Čeština')
  const [open, setOpen] = useState(false)

  return (
    <>
      <SettingsSection title="Jazyk">
        <SettingsValueRow label="Jazyk aplikace" value={language} onPress={() => setOpen(true)} />
      </SettingsSection>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <TouchableOpacity activeOpacity={1} onPress={() => setOpen(false)} className="flex-1 bg-black/50" />
        <View className="absolute bottom-0 w-full px-4 pb-8">
          <View className="bg-[#151312] rounded-2xl p-4 border border-[#2a293c]">
            <Text className="text-gray-200 text-lg font-semibold mb-2">Vyber jazyk</Text>
            <SettingsRadioRow label="Čeština" selected={language === 'Čeština'} onPress={() => { setLanguage('Čeština'); setOpen(false) }} />
            <SettingsRadioRow label="English" selected={language === 'English'} onPress={() => { setLanguage('English'); setOpen(false) }} />
            <SettingsRadioRow label="Deutsch" selected={language === 'Deutsch'} onPress={() => { setLanguage('Deutsch'); setOpen(false) }} />

            <TouchableOpacity onPress={() => setOpen(false)} className="mt-4 py-2 items-center justify-center rounded-xl bg-[#2a293c]">
              <Text className="text-gray-200">Zavřít</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  )
}

export default LanguageSection