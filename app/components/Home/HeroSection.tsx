import { View, Text, Image, ImageBackground, TouchableOpacity } from 'react-native'
import React from 'react'
import { images } from '../../../constants/images'
import { Ionicons } from '@expo/vector-icons'
import { useUser } from '../../lib/hooks/useUser'
import { useAuth } from '../../components/Auth/AuthContext'

const HeroSection = () => {
  const { user, loading, error, addXP } = useUser()
  const { user: authUser, loading: authLoading } = useAuth()
  
  // Debug informace
  console.log('HeroSection Debug:', {
    authUser: authUser?.id,
    authLoading,
    user: user ? {
      id: user.id,
      username: user.username,
      nickname: user.nickname,
      xp: user.xp,
      rank: user.rank
    } : null,
    loading,
    error
  })
  
  // Rank system: rank je už uložený v databázi (vypočítaný při přidání XP)
  const calculateCurrentRank = (xp: number, dbRank: number) => {
    // Rank je už správně vypočítaný v databázi
    return dbRank
  }
  
  // Následující rank (aktuální + 1)
  const calculateNextRank = (xp: number, dbRank: number) => {
    return dbRank + 1
  }

  // Level je stejný jako aktuální rank
  const calculateLevel = (xp: number, dbRank: number) => {
    return dbRank
  }
  const calculateXPForCurrentLevel = (xp: number) => xp % 1000
  const calculateXPForNextLevel = () => 1000
  
  const activeQuest: null | { title: string; description: string } = null
  
  // Pokud se auth data načítají
  if (authLoading) {
    return (
      <View className='w-full px-6 mt-2'>
        <View className='mt-6 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
          <Text className='text-gray-400 text-center'>Ověřování přihlášení...</Text>
        </View>
      </View>
    )
  }
  
  // Pokud uživatel není autentizován
  if (!authUser) {
    return (
      <View className='w-full px-6 mt-2'>
        <View className='mt-6 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
          <Text className='text-red-400 text-center'>Uživatel není přihlášen</Text>
        </View>
      </View>
    )
  }
  
  // Pokud se uživatelská data načítají
  if (loading) {
    return (
      <View className='w-full px-6 mt-2'>
        <View className='mt-6 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
          <Text className='text-gray-400 text-center'>Načítání uživatelských dat...</Text>
          <Text className='text-gray-500 text-center text-sm mt-1'>Auth ID: {authUser.id}</Text>
        </View>
      </View>
    )
  }
  
  // Pokud nastala chyba při načítání uživatelských dat
  if (error) {
    return (
      <View className='w-full px-6 mt-2'>
        <View className='mt-6 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
          <Text className='text-red-400 text-center'>Chyba při načítání dat:</Text>
          <Text className='text-red-300 text-center text-sm mt-1'>{error}</Text>
          <Text className='text-gray-500 text-center text-sm mt-1'>Auth ID: {authUser.id}</Text>
        </View>
      </View>
    )
  }
  
  // Pokud uživatelská data nejsou k dispozici, použijeme fallback s auth daty
  if (!user || typeof user !== 'object') {
    console.log('Using fallback - user data:', user, typeof user)
    
    const fallbackUser = {
      id: authUser.id,
      username: authUser.email?.split('@')[0] || 'Uživatel',
      nickname: authUser.email?.split('@')[0] || 'Uživatel',
      email: authUser.email || '',
      xp: 0,
      rank: 1,
      achievements: []
    }
    
    const currentRank = calculateCurrentRank(fallbackUser.xp, fallbackUser.rank)
    const nextRank = calculateNextRank(fallbackUser.xp, fallbackUser.rank)
    const currentLevel = calculateLevel(fallbackUser.xp, fallbackUser.rank)
    const xpCurrent = calculateXPForCurrentLevel(fallbackUser.xp)
    const xpTarget = calculateXPForNextLevel()
    const xpPercent = Math.min(100, Math.round((xpCurrent / xpTarget) * 100))
    
    return (
      <View className='w-full px-6 mt-2'>
        {/* Profile Card s fallback daty */}
        <View className='mt-6 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
          <View className='flex-row items-center'>
            <View className='h-[5rem] w-[5rem] bg-[#2A2A2A] rounded-full justify-center items-center'>
              <Image 
                source={images.user_placeholder}
                className='h-[4.6rem] w-[4.6rem] rounded-full'
              />
            </View>
            <View className='ml-5 flex-1'>
              <Text className='text-2xl font-semibold text-white'>{fallbackUser.nickname}</Text>
              <View className='flex-row items-center justify-between mt-1.5'>
                <Text className='text-base text-gray-300'>Rank {currentRank}</Text>
                <Text className='text-base text-gray-300'>Rank {currentRank + 1}</Text>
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
          <Text className='text-yellow-400 text-center text-sm mt-2'>
            ⚠️ Používáme dočasná data - obnovte aplikaci
          </Text>
        </View>
        
        {/* Zjednodušená verze ostatních sekcí */}
        <View className='mt-5 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
          <Text className='text-white text-lg font-semibold mb-2'>Active Quest</Text>
          <Text className='text-gray-400 text-sm'>No active quest</Text>
          <TouchableOpacity className='mt-3 bg-blue-600 rounded-xl py-2'>
            <Text className='text-white text-center font-semibold'>Find Quest</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }
  
  const currentRank = calculateCurrentRank(user.xp, user.rank)
  const nextRank = calculateNextRank(user.xp, user.rank)
  const currentLevel = calculateLevel(user.xp, user.rank)
  const xpCurrent = calculateXPForCurrentLevel(user.xp)
  const xpTarget = calculateXPForNextLevel()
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
            <Text className='text-2xl font-semibold text-white'>{user.nickname || user.username}</Text>
            <View className='flex-row items-center justify-between mt-1.5'>
              <Text className='text-base text-gray-300'>Rank {currentRank}</Text>
              <Text className='text-base text-gray-300'>Rank {nextRank}</Text>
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

      {/* Test XP Button - pouze pro adminy */}
      {user.role === 'admin' && (
        <View className='mt-3 bg-yellow-600 rounded-xl p-3'>
          <Text className='text-white text-center font-semibold mb-2'>Test XP System</Text>
          <View className='flex-row justify-between'>
            <TouchableOpacity 
              className='bg-green-600 rounded-lg py-2 px-4 flex-1 mr-2'
              onPress={async () => {
                console.log('Přidávám 100 XP...')
                const result = await addXP(100)
                console.log('Výsledek:', result)
                if (!result.success) {
                  console.error('Chyba při přidávání XP:', result.error)
                }
              }}
            >
              <Text className='text-white text-center font-semibold'>+100 XP</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className='bg-blue-600 rounded-lg py-2 px-4 flex-1 mr-2'
              onPress={async () => {
                console.log('Přidávám 500 XP...')
                const result = await addXP(500)
                console.log('Výsledek:', result)
                if (!result.success) {
                  console.error('Chyba při přidávání XP:', result.error)
                }
              }}
            >
              <Text className='text-white text-center font-semibold'>+500 XP</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className='bg-purple-600 rounded-lg py-2 px-4 flex-1'
              onPress={async () => {
                console.log('Přidávám 1000 XP...')
                const result = await addXP(1000)
                console.log('Výsledek:', result)
                if (!result.success) {
                  console.error('Chyba při přidávání XP:', result.error)
                }
              }}
            >
              <Text className='text-white text-center font-semibold'>+1000 XP</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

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
            <Text className='text-gray-200 mt-1'>
              You're level {currentLevel} with {user.xp} total XP!
            </Text>
          </View>
        </ImageBackground>
      </View>

      {/* 6) Achievements */}
      <View className='mt-4 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A]'>
        <View className='flex-row items-center justify-between'>
          <Text className='text-white font-semibold'>Achievements</Text>
          <Text className='text-gray-400 text-xs'>
            {user.achievements ? user.achievements.length : 0} unlocked
          </Text>
        </View>
        <View className='mt-3 flex-row flex-wrap -mx-1'>
          {user.achievements && user.achievements.length > 0 ? (
            user.achievements.slice(0, 3).map((achievement, index) => (
              <View key={index} className='w-1/3 px-1 mb-2'>
                <View className='bg-[#232323] rounded-xl p-3 items-center'>
                  <Ionicons 
                    name={index === 0 ? 'trophy' : index === 1 ? 'star' : 'checkmark-circle'} 
                    size={18} 
                    color={index === 0 ? '#FFD54F' : index === 1 ? '#6EC1FF' : '#7CFC98'} 
                  />
                  <Text className='text-gray-300 text-xs mt-1 text-center'>{achievement}</Text>
                </View>
              </View>
            ))
          ) : (
            <View className='w-full px-1 mb-2'>
              <View className='bg-[#232323] rounded-xl p-3 items-center'>
                <Ionicons name='medal-outline' size={18} color={'#666'} />
                <Text className='text-gray-500 text-xs mt-1 text-center'>Žádné achievementy</Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
    
  )
}

export default HeroSection