import React from 'react'
import { Image, View, ScrollView, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { images } from "@/constants/images"
import { router } from 'expo-router'

// Typ pro kartu
type MoreCard = {
  id: string
  title: string
  description: string
  icon: keyof typeof Ionicons.glyphMap
  route?: string
  onPress?: () => void
  color: string
}

const More = () => {
  // Definice karet
  const cards: MoreCard[] = [
    {
      id: 'settings',
      title: 'Nastavení',
      description: 'Upravte jazyk, vzhled a další předvolby',
      icon: 'settings',
      route: '/settings',
      color: '#8b5cf6'
    },
    {
      id: 'profile',
      title: 'Profil',
      description: 'Spravujte svůj profil a statistiky',
      icon: 'person',
      color: '#3b82f6'
    },
    {
      id: 'achievements',
      title: 'Úspěchy',
      description: 'Prohlédněte si své dosažené úspěchy',
      icon: 'trophy',
      color: '#f59e0b'
    },
    {
      id: 'help',
      title: 'Nápověda',
      description: 'Získejte pomoc a podporu',
      icon: 'help-circle',
      color: '#10b981'
    }
  ]

  const handleCardPress = (card: MoreCard) => {
    if (card.route) {
      router.push(card.route as any)
    } else if (card.onPress) {
      card.onPress()
    } else {
      // Placeholder pro budoucí funkcionality
      console.log(`Pressed ${card.title}`)
    }
  }

  return (
    <View className='flex-1 bg-primary_light'>
      <Image source={images.bg} className='absolute w-full z-0'/>
      <ScrollView className='flex-1' showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
        
        {/* Header */}
        <View className='px-6 pt-12 pb-6'>
          <View className="flex-row items-center justify-center mb-2">
            <Image source={images.sudo} className='w-24 h-24' />
          </View>
          <Text className="text-secondary_light text-2xl font-bold text-center">Více</Text>
          <Text className="text-gray-400 text-base text-center mt-1">Další možnosti a nastavení</Text>
        </View>

        {/* Cards Grid */}
        <View className='px-6 gap-4'>
          {/* První řada - 2 karty vedle sebe */}
          <View className="flex-row gap-4">
            <TouchableOpacity
              onPress={() => handleCardPress(cards[0])}
              className="flex-1 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A] active:scale-95"
              activeOpacity={0.8}
            >
              <View 
                className="w-10 h-10 rounded-full items-center justify-center mb-3"
                style={{ backgroundColor: `${cards[0].color}20` }}
              >
                <Ionicons name={cards[0].icon} size={20} color={cards[0].color} />
              </View>
              <Text className="text-white font-semibold text-base mb-1">{cards[0].title}</Text>
              <Text className="text-gray-400 text-xs leading-4">{cards[0].description}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleCardPress(cards[1])}
              className="flex-1 bg-[#1e1e1e] rounded-2xl p-4 shadow-md border border-[#2A2A2A] active:scale-95"
              activeOpacity={0.8}
            >
              <View 
                className="w-10 h-10 rounded-full items-center justify-center mb-3"
                style={{ backgroundColor: `${cards[1].color}20` }}
              >
                <Ionicons name={cards[1].icon} size={20} color={cards[1].color} />
              </View>
              <Text className="text-white font-semibold text-base mb-1">{cards[1].title}</Text>
              <Text className="text-gray-400 text-xs leading-4">{cards[1].description}</Text>
            </TouchableOpacity>
          </View>

          {/* Druhá řada - 1 karta na celou šířku */}
          <TouchableOpacity
            onPress={() => handleCardPress(cards[2])}
            className="bg-[#1e1e1e] rounded-2xl p-6 shadow-md border border-[#2A2A2A] active:scale-95"
            activeOpacity={0.8}
          >
            <View className="flex-row items-center">
              <View 
                className="w-12 h-12 rounded-full items-center justify-center mr-4"
                style={{ backgroundColor: `${cards[2].color}20` }}
              >
                <Ionicons name={cards[2].icon} size={24} color={cards[2].color} />
              </View>
              
              <View className="flex-1">
                <Text className="text-white font-semibold text-lg mb-1">{cards[2].title}</Text>
                <Text className="text-gray-400 text-sm">{cards[2].description}</Text>
              </View>
              
              <Ionicons name="chevron-forward" size={20} color="#A8B5DB" />
            </View>
          </TouchableOpacity>

          {/* Třetí řada - 1 karta na celou šířku (pokud existuje) */}
          {cards[3] && (
            <TouchableOpacity
              onPress={() => handleCardPress(cards[3])}
              className="bg-[#1e1e1e] rounded-2xl p-6 shadow-md border border-[#2A2A2A] active:scale-95"
              activeOpacity={0.8}
            >
              <View className="flex-row items-center">
                <View 
                  className="w-12 h-12 rounded-full items-center justify-center mr-4"
                  style={{ backgroundColor: `${cards[3].color}20` }}
                >
                  <Ionicons name={cards[3].icon} size={24} color={cards[3].color} />
                </View>
                
                <View className="flex-1">
                  <Text className="text-white font-semibold text-lg mb-1">{cards[3].title}</Text>
                  <Text className="text-gray-400 text-sm">{cards[3].description}</Text>
                </View>
                
                <Ionicons name="chevron-forward" size={20} color="#A8B5DB" />
              </View>
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
    </View>
  )
}

export default More