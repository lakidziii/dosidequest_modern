import {Image, ScrollView, Text, View } from 'react-native';
import {images} from "@/constants/images"
import {icons} from "@/constants/icons"
import HeroSection from '../components/Home/HeroSection';
import AnalyticsSection from '../components/Home/AnalyticsSection';

export default function Index() {
  return (
    <>
      <View className='flex-1 bg-primary_light'>
      <Image source={images.bg} className='absolute w-full z-0'/>
      <HeroSection />

      </View>
    </>
  );
}
