import React from 'react'
import { View, Text, TouchableOpacity, Alert } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const FriendsHeader = () => {
  return (
    <View className="px-2">
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-secondary_light text-2xl font-bold">Friends</Text>
          <Text className="text-gray-400 text-base mt-1">Spravuj přátele a žádosti</Text>
        </View>

        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={() => Alert.alert('Přidat přítele', 'Tady otevřeme dialog pro přidání.')}
            className="bg-[#151312] border border-[#2a293c] rounded-2xl px-3 py-2"
          >
            <Ionicons name="person-add" size={18} color="#A8B5DB" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => Alert.alert('Pozvat', 'Sdílej odkaz nebo QR pro pozvání.')}
            className="bg-[#151312] border border-[#2a293c] rounded-2xl px-3 py-2"
          >
            <Ionicons name="share-social" size={18} color="#A8B5DB" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default FriendsHeader