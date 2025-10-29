import React from 'react'
import { View, Image } from 'react-native'
import { images } from '@/constants/images'

const SettingsLogo = () => {
  return (
    <View className="flex flex-col items-center justify-center mt-[1.5rem] mb-2">
      <Image source={images.sudo} className='w-[15rem] h-[15rem]' />
    </View>
  )
}

export default SettingsLogo