import {Image, ScrollView, Text, View } from 'react-native';
import {images} from "@/constants/images"
import {icons} from "@/constants/icons"
import HeroSection from '../components/Home/HeroSection';
import AnalyticsSection from '../components/Home/AnalyticsSection';
import { useEffect } from 'react';

export default function Index() {
  useEffect(() => {
    console.log('🏠 (tabs)/index.tsx - Home page mounted successfully!')
    return () => {
      console.log('🏠 (tabs)/index.tsx - Home page unmounting')
    }
  }, [])

  console.log('🏠 (tabs)/index.tsx - Rendering home page')

  return (
    <>
      <View className='flex-1 bg-primary_light'>
      <Image source={images.bg} className='absolute w-full z-0'/>
      <ScrollView
        className='flex-1'
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        <View className="flex flex-col items-center justify-center" >
          <Image source={images.sudo} className='w-[15rem] h-[15rem] mt-[1.5rem]'/>
        </View>
        <HeroSection />
      </ScrollView>

      </View>
    </>
  );
}
