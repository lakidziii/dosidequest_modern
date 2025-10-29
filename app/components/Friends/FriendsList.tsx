import React from 'react'
import { View } from 'react-native'
import FriendsSection from './FriendsSection'
import FriendRow from './FriendRow'

const mockFriends = [
  { name: 'Alice', status: 'online', isFriend: true },
  { name: 'Bob', status: 'offline', isFriend: true },
  { name: 'Charlie', status: 'online', isFriend: true },
  { name: 'Diana', status: 'offline', isFriend: true },
  { name: 'Ethan', status: 'online', isFriend: true },
]

const FriendsList = () => {
  return (
    <FriendsSection title="Přátelé">
      <View>
        {mockFriends.map((f) => (
          <FriendRow key={f.name} name={f.name} status={f.status as 'online' | 'offline'} isFriend={f.isFriend} />
        ))}
      </View>
    </FriendsSection>
  )
}

export default FriendsList