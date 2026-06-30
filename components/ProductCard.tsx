import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useHaptics } from '../hooks/useHaptics';
import { useWishlistStore } from '../store/useWishlistStore';
import { Product } from '../types/product';
import { useTheme } from './ThemeProvider';

interface ProductCardProps {
  item: Product;
  index: number;
  horizontal?: boolean;
}

export const ProductCard = ({ item, index, horizontal = false }: ProductCardProps) => {
  const router = useRouter();
  const haptics = useHaptics();
  const { isDark } = useTheme();
  const { toggleItem, isInWishlist } = useWishlistStore();

  const handlePress = () => {
    haptics.light();
    router.push(`/product/${item.id}`);
  };

  const handleWishlist = () => {
    haptics.medium();
    toggleItem(item);
  };

  if (horizontal) {
    return (
      <Animated.View 
        entering={FadeInDown.delay(index * 50)}
        className="flex-row bg-white dark:bg-slate-900 rounded-[24px] p-3 mb-3 border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none"
      >
        <TouchableOpacity onPress={handlePress} activeOpacity={0.9} className="relative">
          <View className="w-24 h-24 bg-slate-50 dark:bg-slate-800/30 rounded-2xl overflow-hidden">
            <Image
              source={{ uri: item.image || item.images?.[0] }}
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
              placeholder="L6PZ9n_4.AyE_3t7t7Rj_04n9F_4"
            />
          </View>
          {item.isNew && (
            <View className="absolute top-2 left-2 bg-primary px-1.5 py-0.5 rounded-md">
              <Text className="text-white text-[6px] font-black uppercase tracking-widest">New</Text>
            </View>
          )}
        </TouchableOpacity>
        
        <View className="flex-1 ml-4 justify-between py-1">
          <View>
            <View className="flex-row justify-between items-start">
              <Text className="text-slate-400 text-[8px] font-bold uppercase tracking-[1.5px] mb-1">{item.category}</Text>
              <TouchableOpacity onPress={handleWishlist}>
                <Ionicons 
                  name={isInWishlist(item.id) ? "heart" : "heart-outline"} 
                  size={18} 
                  color={isInWishlist(item.id) ? "#ef4444" : (isDark ? "white" : "#1f2937")} 
                />
              </TouchableOpacity>
            </View>
            <Text className="text-slate-900 dark:text-white font-bold text-sm mb-1" numberOfLines={1}>
              {item.name}
            </Text>
            <View className="flex-row items-center">
              <Ionicons name="star" size={10} color="#fbbf24" />
              <Text className="ml-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">{item.rating}</Text>
              <Text className="ml-1 text-[10px] text-slate-400 font-medium">({item.reviews} reviews)</Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-baseline">
              <Text className="text-primary font-black text-lg">${item.price}</Text>
              {item.oldPrice && (
                <Text className="ml-2 text-slate-400 text-[10px] font-bold line-through">${item.oldPrice}</Text>
              )}
            </View>
            <TouchableOpacity 
              onPress={handlePress}
              className="bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg"
            >
              <Text className="text-slate-600 dark:text-slate-300 text-[8px] font-black uppercase tracking-widest">View</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    );
  }

  return (
    <Animated.View 
      entering={FadeInDown.delay(index * 100)}
      className="flex-1 m-2"
    >
      <TouchableOpacity
        activeOpacity={0.9}
        className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none"
        onPress={handlePress}
      >
        <View className="relative bg-slate-50 dark:bg-slate-800/30 aspect-square">
          <Image
            source={{ uri: item.image || item.images?.[0] }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
            placeholder="L6PZ9n_4.AyE_3t7t7Rj_04n9F_4"
          />
          
          <TouchableOpacity 
            className="absolute top-4 right-4 w-9 h-9 bg-white/90 dark:bg-black/40 rounded-full items-center justify-center backdrop-blur-md shadow-sm"
            onPress={handleWishlist}
          >
            <Ionicons 
              name={isInWishlist(item.id) ? "heart" : "heart-outline"} 
              size={18} 
              color={isInWishlist(item.id) ? "#ef4444" : (isDark ? "white" : "#1f2937")} 
            />
          </TouchableOpacity>

          {item.isNew && (
            <View className="absolute top-4 left-4 bg-primary px-2.5 py-1 rounded-lg shadow-sm">
              <Text className="text-white text-[7px] font-black uppercase tracking-widest">New</Text>
            </View>
          )}
        </View>
        
        <View className="p-4">
          <Text className="text-slate-400 text-[8px] font-bold uppercase tracking-[1.5px] mb-1.5">{item.category}</Text>
          <Text className="text-slate-900 dark:text-white font-bold text-sm mb-3" numberOfLines={1}>
            {item.name}
          </Text>
          
          <View className="flex-row items-center justify-between">
            <View>
              <View className="flex-row items-baseline">
                <Text className="text-slate-900 dark:text-white font-black text-base">${item.price}</Text>
                {item.oldPrice && (
                  <Text className="ml-1.5 text-slate-400 text-[8px] font-bold line-through">${item.oldPrice}</Text>
                )}
              </View>
              <View className="flex-row items-center mt-1">
                <Ionicons name="star" size={8} color="#fbbf24" />
                <Text className="ml-1 text-[9px] font-black text-amber-700 dark:text-amber-500">{item.rating}</Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};
