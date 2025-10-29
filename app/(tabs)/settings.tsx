import React from 'react'
import { Image, View, ScrollView } from 'react-native'
import { images } from "@/constants/images"
import SettingsHeader from '../components/Settings/SettingsHeader'
import SettingsLogo from '../components/Settings/SettingsLogo'
import AppearanceSection from '../components/Settings/AppearanceSection'
import NotificationsSection from '../components/Settings/NotificationsSection'
import AccountSection from '../components/Settings/AccountSection'
import LanguageSection from '../components/Settings/LanguageSection'
import PrivacySection from '../components/Settings/PrivacySection'
import DataSection from '../components/Settings/DataSection'

const Settings = () => {
  return (
    <View className='flex-1 bg-primary_light'>
      <Image source={images.bg} className='absolute w-full z-0'/>
      <ScrollView className='flex-1' showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 36 }}>
        <SettingsLogo />
        <SettingsHeader />
        <LanguageSection />
        <AppearanceSection />
        <NotificationsSection />
        <PrivacySection />
        <DataSection />
        <AccountSection />
      </ScrollView>
    </View>
  )
}

export default Settings