import React from 'react'
import { View, Image } from 'react-native'
import { images } from '@/constants/images'

const FriendsLogo = () => {
  return (
    <View className="flex flex-col items-center justify-center">
      <Image source={images.sudo} className='w-[15rem] h-[15rem] mt-[1.5rem]'/>
    </View>
  )
}

export default FriendsLogo