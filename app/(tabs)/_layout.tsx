import { Tabs } from 'expo-router'
import React, { useEffect } from 'react'
import { ImageBackground, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { images } from "@/constants/images"
import { useSafeAreaInsets } from 'react-native-safe-area-context'


const TabIcon = ({ focused, iconName, title }: any) => {
  if (focused) {
    return (
    <ImageBackground
             source={images.highlight}
             className='flex flex-row w-full flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center
             rounded-full overflow-hidden '
            >
             <Ionicons name={iconName} size={20} color="#151312" />
             <Text className="text-secondary_light text-base font-semibold ml-2">{title}</Text>
             </ImageBackground>
  )
  }

  return (
    <View className="size-full justify-center items-center mt-4 rounded-full">
      <Ionicons name={iconName} size={20} color="#A8B5DB" />
    </View>
  )

}

const _Layout = () => {
  const insets = useSafeAreaInsets()

  useEffect(() => {
    console.log('🏠 (tabs)/_layout.tsx - Tabs layout mounted')
    return () => {
      console.log('🏠 (tabs)/_layout.tsx - Tabs layout unmounting')
    }
  }, [])

  console.log('🏠 (tabs)/_layout.tsx - Rendering tabs layout')

  return (
    <Tabs screenOptions={
      { 
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle : {
          backgroundColor: "#0f0D23",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: Math.max(insets.bottom, 20), // Respektuje Safe Area
          height: 52,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#0f0d23"
        }
       }
    }>
         <Tabs.Screen
          name="index" 
          options={{ 
           title: 'Home',
           headerShown: false,
           tabBarIcon: ({ focused }) => (
           <TabIcon
            focused={focused}
            iconName="home"
            title="Home"
            />
           )
            }} 
           />
           <Tabs.Screen name="videos" options={{ title: 'Videos', headerShown: false, tabBarIcon: ({focused})=> (
          <TabIcon
          focused={focused}
          iconName="videocam"
          title="Videos"
          />
         )}} />
         <Tabs.Screen name="friends" options={{ title: 'Friends', headerShown: false, tabBarIcon: ({focused})=> (
          <TabIcon
          focused={focused}
          iconName="people"
          title="Friends"
          />
         )}} />
         <Tabs.Screen name="more" options={{ title: 'More', headerShown: false, tabBarIcon: ({focused})=> (
          <TabIcon
          focused={focused}
          iconName="ellipsis-horizontal"
          title="More"
          />
         )}} />
    </Tabs>
  )
}

export default _Layout