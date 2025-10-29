import React, { useState } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import FriendsSection from './FriendsSection'
import { Ionicons } from '@expo/vector-icons'

const initialRequests = [
  { id: 'r1', name: 'Frank' },
  { id: 'r2', name: 'Grace' },
]

const RequestsSection = () => {
  const [requests, setRequests] = useState(initialRequests)

  const accept = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
  }

  const decline = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <FriendsSection title="Žádosti o přátelství">
      <View>
        {requests.length === 0 ? (
          <Text className="text-gray-500">Žádné nové žádosti</Text>
        ) : (
          requests.map((r) => (
            <View key={r.id} className="flex-row items-center justify-between py-2">
              <View className="flex-row items-center gap-3">
                <Ionicons name="person-add" size={22} color="#A8B5DB" />
                <Text className="text-gray-200 text-base">{r.name}</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <TouchableOpacity onPress={() => accept(r.id)} className="px-3 py-1 rounded-xl bg-[#6EC1FF]">
                  <Text className="text-[#151312] font-semibold text-sm">Přijmout</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => decline(r.id)} className="px-3 py-1 rounded-xl bg-[#2a293c]">
                  <Text className="text-gray-200 text-sm">Odmítnout</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>
    </FriendsSection>
  )
}

export default RequestsSection