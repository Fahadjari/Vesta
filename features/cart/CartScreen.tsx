import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Platform, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInRight, Layout } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { useTheme } from '../../components/ThemeProvider';
import { useHaptics } from '../../hooks/useHaptics';
import { useCartStore } from '../../store/useCartStore';

export default function CartScreen() {
  const router = useRouter();
  const haptics = useHaptics();
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCartStore();

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <Animated.View 
      entering={FadeInRight.delay(index * 100)}
      layout={Layout.springify()}
      className="flex-row bg-white dark:bg-slate-900 rounded-[28px] p-3 mb-4 shadow-sm shadow-slate-200 dark:shadow-none border border-slate-100 dark:border-slate-800"
    >
      <View className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden">
        <Image
          source={{ uri: item.image || item.images?.[0] }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          placeholder="L6PZ9n_4.AyE_3t7t7Rj_04n9F_4"
        />
      </View>
      
      <View className="flex-1 ml-4 justify-between py-1">
        <View>
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className="text-slate-400 text-[8px] font-black uppercase tracking-[2px] mb-1">
                {item.category}
              </Text>
              <Text className="text-slate-900 dark:text-white font-bold text-sm" numberOfLines={1}>
                {item.name}
              </Text>
            </View>
            <TouchableOpacity 
              onPress={() => { haptics.warning(); removeItem(item.id); }}
              className="w-8 h-8 items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full"
            >
              <Ionicons name="trash-outline" size={14} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-row justify-between items-center">
          <Text className="text-primary font-black text-lg">${item.price}</Text>
          <View className="flex-row items-center bg-slate-50 dark:bg-slate-800 rounded-xl px-2 py-1">
            <TouchableOpacity 
              onPress={() => { haptics.light(); updateQuantity(item.id, item.quantity - 1); }}
              className="w-7 h-7 items-center justify-center bg-white dark:bg-slate-700 rounded-lg shadow-sm"
            >
              <Ionicons name="remove" size={14} color={isDark ? "white" : "#0f172a"} />
            </TouchableOpacity>
            <Text className="mx-3 font-black text-xs text-slate-900 dark:text-white">{item.quantity}</Text>
            <TouchableOpacity 
              onPress={() => { haptics.light(); updateQuantity(item.id, item.quantity + 1); }}
              className="w-7 h-7 items-center justify-center bg-white dark:bg-slate-700 rounded-lg shadow-sm"
            >
              <Ionicons name="add" size={14} color={isDark ? "white" : "#0f172a"} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );

  if (items.length === 0) {
    return (
      <View className="flex-1 bg-white dark:bg-black items-center justify-center px-8">
        <View className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full items-center justify-center mb-6">
          <Ionicons name="cart-outline" size={32} color="#94a3b8" />
        </View>
        <Text className="text-xl font-black text-slate-900 dark:text-white mb-2">Your cart is empty</Text>
        <Text className="text-slate-500 text-xs text-center mb-8 font-medium leading-5">Looks like you haven't added anything yet. Start exploring our premium collection.</Text>
        <Button label="Start Shopping" onPress={() => router.push('/(tabs)')} className="w-full py-4 rounded-2xl shadow-lg shadow-primary/20" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View 
        style={{ paddingTop: Math.max(insets.top, 16) }}
        className="px-6 pb-4"
      >
        <Text className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">My Cart</Text>
        <Text className="text-slate-500 font-bold uppercase tracking-widest text-[9px] mt-1">{totalItems()} items in your bag</Text>
      </View>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ 
          padding: 20, 
          paddingBottom: 320 // Increased to clear the checkout bar and tab bar
        }}
        showsVerticalScrollIndicator={false}
      />

      <View 
        style={{ 
          bottom: Platform.OS === 'ios' ? 90 : 70,
          paddingBottom: 20
        }}
        className="absolute left-0 right-0 bg-white/90 dark:bg-slate-900/90 px-6 pt-6 rounded-t-[40px] border-t border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-300 dark:shadow-none"
      >
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-slate-400 font-bold uppercase text-[9px] tracking-[2px]">Subtotal</Text>
          <Text className="text-slate-900 dark:text-white font-black text-base">${totalPrice().toFixed(2)}</Text>
        </View>
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-slate-400 font-bold uppercase text-[9px] tracking-[2px]">Shipping</Text>
          <Text className="text-green-500 font-black text-sm uppercase tracking-widest">Free</Text>
        </View>
        
        <View className="h-[1px] bg-slate-100 dark:bg-slate-800 mb-5" />
        
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-slate-400 font-bold uppercase text-[9px] tracking-[2px] mb-1">Total Amount</Text>
            <Text className="text-2xl font-black text-primary">${totalPrice().toFixed(2)}</Text>
          </View>
          <Button 
            label="Checkout" 
            onPress={() => { haptics.success(); router.push('/checkout'); }}
            className="px-10 py-4 rounded-2xl shadow-lg shadow-primary/20"
            textClassName="text-sm font-black uppercase tracking-widest"
          />
        </View>
      </View>
    </View>
  );
}
