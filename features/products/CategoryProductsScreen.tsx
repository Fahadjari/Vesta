import Ionicons from '@expo/vector-icons/Ionicons';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProductCard } from '../../components/ProductCard';
import { Skeleton } from '../../components/Skeleton';
import { useTheme } from '../../components/ThemeProvider';
import { useHaptics } from '../../hooks/useHaptics';
import { getProducts } from '../../services/products';

export default function CategoryProductsScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const router = useRouter();
  const haptics = useHaptics();
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', name],
    queryFn: getProducts,
  });

  const filteredProducts = products?.filter(p => p.category === name);

  return (
    <View className="flex-1 bg-white dark:bg-black">
      {/* Header */}
      <View 
        style={{ paddingTop: Math.max(insets.top, 16) }}
        className="px-6 pb-4 flex-row items-center"
      >
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
        >
          <Ionicons name="chevron-back" size={20} color={isDark ? "white" : "#0f172a"} />
        </TouchableOpacity>
        <View className="ml-4">
          <Text className="text-slate-400 text-[8px] font-black uppercase tracking-[3px] mb-0.5">Category</Text>
          <Text className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{name}</Text>
        </View>
      </View>

      {isLoading ? (
        <FlatList
          data={[1, 2, 3, 4, 5, 6]}
          numColumns={2}
          renderItem={() => (
            <View className="flex-1 m-2">
              <Skeleton height={200} borderRadius={32} className="mb-4" />
              <Skeleton height={20} width="70%" className="mb-2" />
              <Skeleton height={25} width="40%" />
            </View>
          )}
          keyExtractor={(i) => i.toString()}
          contentContainerStyle={{ padding: 12 }}
        />
      ) : (
        <FlatList
          data={filteredProducts}
          numColumns={2}
          renderItem={({ item, index }) => <ProductCard item={item} index={index} />}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <View className="items-center justify-center py-20 px-10">
              <View className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full items-center justify-center mb-6">
                <Ionicons name="cube-outline" size={32} color="#94a3b8" />
              </View>
              <Text className="text-slate-900 dark:text-white font-black text-lg text-center">No products found</Text>
              <Text className="text-slate-500 font-medium text-xs text-center mt-2">We couldn't find any products in this category yet.</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 12, paddingBottom: 100 }}
        />
      )}
    </View>
  );
}
