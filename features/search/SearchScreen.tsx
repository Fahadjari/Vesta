import Ionicons from '@expo/vector-icons/Ionicons';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Skeleton } from '../../components/Skeleton';
import { useHaptics } from '../../hooks/useHaptics';
import { getProducts } from '../../services/products';
import FilterModal from './FilterModal';

import { ProductCard } from '../../components/ProductCard';

export default function SearchScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const router = useRouter();
  const haptics = useHaptics();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [activeFilters, setActiveFilters] = useState<any>(null);

  useEffect(() => {
    if (category) {
      setSearchQuery(category);
    }
  }, [category]);
  
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const filteredProducts = products?.filter(p => {
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       p.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!searchMatch) return false;
    if (!activeFilters) return true;

    let priceMatch = true;
    if (activeFilters.priceRange === 'Under $50') priceMatch = p.price < 50;
    else if (activeFilters.priceRange === '$50 - $200') priceMatch = p.price >= 50 && p.price <= 200;
    else if (activeFilters.priceRange === '$200 - $500') priceMatch = p.price > 200 && p.price <= 500;
    else if (activeFilters.priceRange === 'Over $500') priceMatch = p.price > 500;

    let ratingMatch = true;
    if (activeFilters.rating === '4.0+') ratingMatch = p.rating >= 4.0;
    else if (activeFilters.rating === '4.5+') ratingMatch = p.rating >= 4.5;
    else if (activeFilters.rating === '5.0') ratingMatch = p.rating === 5.0;

    return priceMatch && ratingMatch;
  }).sort((a, b) => {
    if (!activeFilters) return 0;
    if (activeFilters.sortBy === 'Price: Low to High') return a.price - b.price;
    if (activeFilters.sortBy === 'Price: High to Low') return b.price - a.price;
    if (activeFilters.sortBy === 'Popularity') return b.rating - a.rating;
    return 0;
  });

  const trendingSearches = ['Premium Watch', 'Leather Bag', 'Silk Scarf', 'Modern Lamp'];

  return (
    <View 
      style={{ paddingTop: Math.max(insets.top, 16) }}
      className="flex-1 bg-white dark:bg-black px-6"
    >
      <Text className="text-2xl font-black text-slate-900 dark:text-white mb-4">Search</Text>
      
      <View className="flex-row items-center bg-slate-50 dark:bg-slate-900 rounded-[16px] px-3 py-2.5 mb-4 border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none">
        <Ionicons name="search-outline" size={16} color="#94a3b8" />
        <TextInput 
          placeholder="Search for unique items..."
          className="flex-1 ml-2.5 text-xs text-slate-900 dark:text-white font-semibold"
          placeholderTextColor="#94a3b8"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} className="mr-2">
            <Ionicons name="close-circle" size={16} color="#94a3b8" />
          </TouchableOpacity>
        )}
        <TouchableOpacity 
          onPress={() => {
            haptics.medium();
            setIsFilterVisible(true);
          }}
          className="bg-primary/10 p-1.5 rounded-lg"
        >
          <Ionicons name="options-outline" size={16} color="#7c3aed" />
        </TouchableOpacity>
      </View>

      {searchQuery.length === 0 && (
        <View className="mb-4">
          <Text className="text-slate-400 font-bold uppercase tracking-[1.5px] text-[8px] mb-2">Trending Searches</Text>
          <View className="flex-row flex-wrap">
            {trendingSearches.map((item, i) => (
              <TouchableOpacity 
                key={i} 
                onPress={() => setSearchQuery(item)}
                className="bg-slate-50 dark:bg-slate-900 px-3 py-1.5 rounded-lg mr-2 mb-2 border border-slate-100 dark:border-slate-800"
              >
                <Text className="text-slate-600 dark:text-slate-300 font-bold text-[10px]">{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {isLoading ? (
        <FlatList
          data={[1, 2, 3, 4, 5]}
          renderItem={() => (
            <View className="flex-row items-center p-2.5 mb-2.5">
              <Skeleton width={56} height={56} borderRadius={12} />
              <View className="flex-1 ml-2.5">
                <Skeleton width="70%" height={16} className="mb-1" />
                <Skeleton width="30%" height={10} />
              </View>
            </View>
          )}
          keyExtractor={(i) => i.toString()}
        />
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={({ item, index }) => <ProductCard item={item} index={index} horizontal />}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <View className="items-center justify-center py-16">
              <View className="w-14 h-14 bg-slate-50 dark:bg-slate-900 rounded-full items-center justify-center mb-4">
                <Ionicons name="search-outline" size={20} color="#94a3b8" />
              </View>
              <Text className="text-slate-900 dark:text-white font-black text-base">No products found</Text>
              <Text className="text-slate-500 font-medium text-xs mt-1">Try searching for something else</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 150 }}
        />
      )}
      <FilterModal 
        isVisible={isFilterVisible}
        onClose={() => setIsFilterVisible(false)}
        onApply={(filters) => setActiveFilters(filters)}
      />
    </View>
  );
}
