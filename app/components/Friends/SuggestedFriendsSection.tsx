import React from 'react'
import { View } from 'react-native'
import FriendsSection from './FriendsSection'
import FriendRow from './FriendRow'

const suggestions = [
  { name: 'Iveta', status: 'online', isFriend: false },
  { name: 'Jakub', status: 'offline', isFriend: false },
  { name: 'Nina', status: 'online', isFriend: false },
]

const SuggestedFriendsSection = () => {
  return (
    <FriendsSection title="Doporučení">
      <View>
        {suggestions.map((s) => (
          <FriendRow key={s.name} name={s.name} status={s.status as 'online' | 'offline'} isFriend={s.isFriend} />
        ))}
      </View>
    </FriendsSection>
  )
}

export default SuggestedFriendsSection