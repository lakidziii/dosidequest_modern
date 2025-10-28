import { View, Text, Image } from 'react-native'
import React from 'react'

const HeroSection = () => {
  return (
    <View className='w-full px-6 mt-[5rem] flex flex-row items-center justify-center'>
      <View className='h-[5.5rem] w-[5.5rem] bg-[#2A2A2A] rounded-full justify-center items-center'>
        <Image 
          source={require('../../../assets/images/logo.png')}
          className='h-[5rem] w-[5rem] rounded-full'
        />
      </View>
      <View className='ml-6'>
        <Text className='text-4xl font-bold text-white'>Nermin Ali</Text>
        <View className='flex-row items-center mt-1'>
          <Text className='text-lg text-gray-400'>Rank 01</Text>
          <Text className='text-lg text-gray-400 ml-3'>|</Text>
          <Text className='text-lg text-gray-400 ml-3'>100XP till rank 2</Text>
        </View>
      </View>
    </View>
    
    // <View className='w-full px-6 mt-6'>
    //   <View className='w-full h-2 bg-[#2A2A2A] rounded-full overflow-hidden'>
    //     <View 
    //       className='h-full bg-blue-500 rounded-full'
    //       style={{ width: '65%' }} // This represents the current XP progress
    //     />
    //   </View>
    //   <View className='flex-row justify-between mt-2'>
    //     <Text className='text-sm text-gray-400'>650 XP</Text>
    //     <Text className='text-sm text-gray-400'>1000 XP</Text>
    //   </View>
    // </View>
  )
}

export default HeroSection