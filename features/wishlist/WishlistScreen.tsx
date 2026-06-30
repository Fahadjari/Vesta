import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { ProductCard } from '../../components/ProductCard';
import { useWishlistStore } from '../../store/useWishlistStore';

export default function WishlistScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items } = useWishlistStore();

  if (items.length === 0) {
    return (
      <View className="flex-1 bg-white dark:bg-black items-center justify-center px-8">
        <View className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-full items-center justify-center mb-4">
          <Ionicons name="heart-outline" size={28} color="#94a3b8" />
        </View>
        <Text className="text-lg font-black text-slate-900 dark:text-white mb-1 text-center">Your wishlist is empty</Text>
        <Text className="text-slate-500 text-[10px] text-center mb-6 font-medium">Save items you love to find them easily later.</Text>
        <Button label="Explore Products" onPress={() => router.push('/(tabs)')} className="w-full py-3.5 rounded-xl" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View 
        style={{ paddingTop: Math.max(insets.top, 16) }}
        className="px-6 pb-3"
      >
        <Text className="text-2xl font-black text-slate-900 dark:text-white">Saved Items</Text>
        <Text className="text-slate-500 font-bold uppercase tracking-widest text-[9px] mt-0.5">{items.length} products</Text>
      </View>

      <FlatList
        data={items}
        numColumns={2}
        renderItem={({ item, index }) => <ProductCard item={item} index={index} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
