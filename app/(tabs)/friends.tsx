import React from 'react'
import { View, Image, ScrollView } from 'react-native'
import { images } from "@/constants/images"
import FriendsHeader from '../components/Friends/FriendsHeader'
import FriendSearchBar from '../components/Friends/FriendSearchBar'
import FriendsList from '../components/Friends/FriendsList'
import RequestsSection from '../components/Friends/RequestsSection'
import FriendsLogo from '../components/Friends/FriendsLogo'
import SuggestedFriendsSection from '../components/Friends/SuggestedFriendsSection'

const Friends = () => {
  return (
    <View className='flex-1 bg-primary_light'>
      <Image source={images.bg} className='absolute w-full z-0'/>
      <ScrollView className='flex-1' showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
        <View className='px-4 pt-12 gap-6'>
          <FriendsLogo />
          <FriendsHeader />
          <FriendSearchBar />
          <FriendsList />
          <SuggestedFriendsSection />
          <RequestsSection />
        </View>
      </ScrollView>
    </View>
  )
}

export default Friends