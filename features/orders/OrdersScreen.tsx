import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const MOCK_ORDERS = [
  {
    id: 'ORD-1234',
    date: 'Oct 12, 2023',
    status: 'Delivered',
    total: 299.00,
    items: 2,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'ORD-5678',
    date: 'Oct 05, 2023',
    status: 'Shipped',
    total: 120.50,
    items: 1,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop',
  },
];

export default function OrdersScreen() {
  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 100)}>
      <TouchableOpacity 
        className="bg-white dark:bg-slate-900 rounded-[32px] p-5 mb-4 border border-slate-50 dark:border-slate-800 shadow-sm"
      >
        <View className="flex-row items-center mb-4">
          <Image source={item.image} className="w-16 h-16 rounded-2xl" contentFit="cover" />
          <View className="flex-1 ml-4">
            <Text className="text-slate-900 dark:text-white font-black text-lg">{item.id}</Text>
            <Text className="text-slate-400 font-bold text-xs">{item.date} • {item.items} items</Text>
          </View>
          <View className={cn(
            "px-3 py-1.5 rounded-xl",
            item.status === 'Delivered' ? "bg-green-50 dark:bg-green-900/20" : "bg-blue-50 dark:bg-blue-900/20"
          )}>
            <Text className={cn(
              "text-[10px] font-black uppercase tracking-widest",
              item.status === 'Delivered' ? "text-green-600" : "text-blue-600"
            )}>{item.status}</Text>
          </View>
        </View>
        <View className="flex-row justify-between items-center pt-4 border-t border-slate-50 dark:border-slate-800">
          <Text className="text-slate-500 font-bold">Total Amount</Text>
          <Text className="text-slate-900 dark:text-white font-black text-xl">${item.total.toFixed(2)}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View className="flex-1 bg-white dark:bg-black px-6 pt-16">
      <View className="flex-row items-center mb-8">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="chevron-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-2xl font-black text-slate-900 dark:text-white">My Orders</Text>
      </View>

      <FlatList
        data={MOCK_ORDERS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

import { router } from 'expo-router';
import { cn } from '../../utils/cn';

