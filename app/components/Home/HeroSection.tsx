import { View, Text, Image, ImageBackground, TouchableOpacity } from 'react-native'
import React from 'react'
import { images } from '@/constants/images'
import { Ionicons } from '@expo/vector-icons'

const HeroSection = () => {
  const activeQuest: null | { title: string; description: string } = null
  const xpCurrent = 650
  const xpTarget = 1000
  const xpPercent = Math.min(100, Math.round((xpCurrent / xpTarget) * 100))
  return (
    <View className='w-full px-6 mt-2'>

      {/* 2) Profile Card */}
      <View className='mt-6 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
        <View className='flex-row items-center'>
          <View className='h-[5rem] w-[5rem] bg-[#2A2A2A] rounded-full justify-center items-center'>
            <Image 
              source={images.user_placeholder}
              className='h-[4.6rem] w-[4.6rem] rounded-full'
            />
          </View>
          <View className='ml-5 flex-1'>
            <Text className='text-2xl font-semibold text-white'>Nermin Ali</Text>
            <View className='flex-row items-center justify-between mt-1.5'>
              <Text className='text-base text-gray-300'>Rank 01</Text>
              <Text className='text-base text-gray-300'>Rank 02</Text>
            </View>
            <View className='w-full mt-3'>
              <View className='w-full h-2 bg-[#2A2A2A] rounded-full overflow-hidden'>
                <View 
                  className='h-full bg-blue-500 rounded-full'
                  style={{ width: `${xpPercent}%` }}
                />
              </View>
              <View className='flex-row justify-between mt-2'>
                <Text className='text-sm text-gray-400'>{xpCurrent} XP</Text>
                <Text className='text-sm text-gray-400'>{xpTarget} XP</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* 3) Active Quest Section */}
      <View className='mt-5 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
        <Text className='text-white text-lg font-semibold mb-2'>Active Quest</Text>
        {activeQuest ? (
          <View>
            {/* <Text className='text-white text-base'>{activeQuest.title}</Text>
            <Text className='text-gray-400 text-sm mt-1'>{activeQuest.description}</Text>
            <TouchableOpacity className='mt-3 bg-blue-600 rounded-xl py-2'>
              <Text className='text-white text-center font-semibold'>View Quest</Text>
            </TouchableOpacity> */}
          </View>
        ) : (
          <View>
            <Text className='text-gray-400 text-sm'>No active quest</Text>
            <TouchableOpacity className='mt-3 bg-blue-600 rounded-xl py-2'>
              <Text className='text-white text-center font-semibold'>Find Quest</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* 4) Analytics / Graphs */}
      <View className='mt-5 flex-row flex-wrap -mx-2'>
        {/* XP Growth */}
        <View className='w-1/2 px-2 mb-4'>
          <View className='bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
            <Text className='text-white font-semibold mb-2'>XP Growth</Text>
            <View className='h-16 justify-end'>
              <View className='flex-row items-end justify-between'>
                <View className='w-2 h-4 bg-blue-500 rounded' />
                <View className='w-2 h-6 bg-blue-500 rounded' />
                <View className='w-2 h-3 bg-blue-500 rounded' />
                <View className='w-2 h-8 bg-blue-500 rounded' />
                <View className='w-2 h-5 bg-blue-500 rounded' />
              </View>
            </View>
          </View>
        </View>
        {/* Completed Quests */}
        <View className='w-1/2 px-2 mb-4'>
          <View className='bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
            <Text className='text-white font-semibold mb-2'>Completed Quests</Text>
            <View className='h-16 justify-end'>
              <View className='flex-row items-end justify-between'>
                <View className='w-3 h-6 bg-green-500 rounded' />
                <View className='w-3 h-10 bg-green-500 rounded' />
                <View className='w-3 h-4 bg-green-500 rounded' />
                <View className='w-3 h-8 bg-green-500 rounded' />
              </View>
            </View>
          </View>
        </View>
        {/* Time Active */}
        <View className='w-full px-2'>
          <View className='bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A] items-center'>
            <Text className='text-white font-semibold mb-2'>Time Active</Text>
            <View className='w-16 h-16 rounded-full border-4 border-[#2A2A2A] justify-center items-center'>
              <Text className='text-white text-sm'>68%</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 5) Info Section (Bottom Info Panel) */}
      <View className='mt-5'>
        <ImageBackground source={images.rankingGradient} className='rounded-2xl overflow-hidden'>
          <View className='p-4'>
            <Text className='text-white font-semibold'>Tip of the Day</Text>
            <Text className='text-gray-200 mt-1'>You've gained 120 XP today.</Text>
          </View>
        </ImageBackground>
      </View>

      {/* 6) Achievements */}
      <View className='mt-4 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
        <View className='flex-row items-center justify-between'>
          <Text className='text-white font-semibold'>Achievements</Text>
          <Text className='text-gray-400 text-xs'>3 unlocked</Text>
        </View>
        <View className='mt-3 flex-row flex-wrap -mx-1'>
          <View className='w-1/3 px-1 mb-2'>
            <View className='bg-[#232323] rounded-xl p-3 items-center'>
              <Ionicons name='trophy' size={18} color={'#FFD54F'} />
              <Text className='text-gray-300 text-xs mt-1 text-center'>First Quest</Text>
            </View>
          </View>
          <View className='w-1/3 px-1 mb-2'>
            <View className='bg-[#232323] rounded-xl p-3 items-center'>
              <Ionicons name='star' size={18} color={'#6EC1FF'} />
              <Text className='text-gray-300 text-xs mt-1 text-center'>1000 XP</Text>
            </View>
          </View>
          <View className='w-1/3 px-1 mb-2'>
            <View className='bg-[#232323] rounded-xl p-3 items-center'>
              <Ionicons name='checkmark-circle' size={18} color={'#7CFC98'} />
              <Text className='text-gray-300 text-xs mt-1 text-center'>10 Tasks</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
    
  )
}

export default HeroSection