import Ionicons from '@expo/vector-icons/Ionicons';
import { useQuery } from '@tanstack/react-query';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProductCard } from '../../components/ProductCard';
import { Skeleton } from '../../components/Skeleton';
import { useTheme } from '../../components/ThemeProvider';
import { useHaptics } from '../../hooks/useHaptics';
import { CATEGORIES, getProducts } from '../../services/products';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const haptics = useHaptics();
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const renderHeader = () => (
    <View className="bg-white dark:bg-black">
      {/* Top Bar */}
      <View 
        style={{ paddingTop: Math.max(insets.top, 16) }}
        className="px-6 pb-2 flex-row justify-between items-center"
      >
        <View>
          <Text className="text-primary text-[9px] font-black uppercase tracking-[4px] mb-0.5">Vesta</Text>
          <Text className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">New Arrivals</Text>
        </View>
        <TouchableOpacity 
          className="w-10 h-10 bg-slate-50 dark:bg-slate-900 rounded-xl items-center justify-center border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none"
          onPress={() => {
            haptics.light();
            router.push('/notifications');
          }}
        >
          <Ionicons name="notifications-outline" size={20} color={isDark ? "white" : "#0f172a"} />
          <View className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-black" />
        </TouchableOpacity>
      </View>

      {/* Featured Banners Carousel */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="mt-4"
        contentContainerStyle={{ paddingHorizontal: 24 }}
        snapToInterval={width * 0.85 + 12}
        decelerationRate="fast"
      >
        {[
          { 
            title: 'Grand Festival Sale', 
            subtitle: 'UP TO 70% OFF', 
            desc: 'Limited time exclusive deals',
            color: '#0f172a', 
            image: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=1000&auto=format&fit=crop',
            tag: 'Limited'
          },
          { 
            title: 'Summer Collection', 
            subtitle: 'Up to 50% Off', 
            desc: 'Fresh styles for the season',
            color: '#7c3aed', 
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop' 
          },
          { 
            title: 'Tech Essentials', 
            subtitle: 'Latest Gadgets', 
            desc: 'Upgrade your lifestyle',
            color: '#3b82f6', 
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop' 
          },
        ].map((campaign, i) => (
          <View key={i} className="mr-3" style={{ width: width * 0.85 }}>
            <TouchableOpacity 
              activeOpacity={0.9}
              className="h-48 rounded-[40px] overflow-hidden relative shadow-2xl shadow-slate-300 dark:shadow-none" 
              style={{ backgroundColor: campaign.color }}
            >
              <Image 
                source={{ uri: campaign.image }}
                className="w-full h-full opacity-50"
                contentFit="cover"
                placeholder="L6PZ9n_4.AyE_3t7t7Rj_04n9F_4"
              />
              <View className="absolute inset-0 p-8 justify-center">
                <View className="flex-row items-center mb-2">
                  <Text className="text-white text-[10px] font-bold uppercase tracking-[3px]">{campaign.title}</Text>
                  {campaign.tag && (
                    <View className="ml-3 bg-red-500 px-2 py-0.5 rounded-full">
                      <Text className="text-white text-[7px] font-black uppercase tracking-widest">{campaign.tag}</Text>
                    </View>
                  )}
                </View>
                <Text className="text-white text-3xl font-black mb-2 tracking-tight">{campaign.subtitle}</Text>
                <Text className="text-white/80 text-xs font-medium mb-6">{campaign.desc}</Text>
                <View className="bg-white self-start px-8 py-3 rounded-2xl shadow-lg">
                  <Text className="text-slate-900 font-black text-[10px] uppercase tracking-widest">Shop Now</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Search Bar */}
      <View className="px-6 mt-8">
        <TouchableOpacity 
          className="flex-row items-center bg-slate-50 dark:bg-slate-900 rounded-[24px] px-5 py-4 border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none"
          onPress={() => router.push('/search')}
        >
          <Ionicons name="search-outline" size={20} color="#94a3b8" />
          <Text className="flex-1 ml-4 text-sm text-slate-400 font-bold">Search unique items...</Text>
          <View className="bg-primary/10 p-2 rounded-xl">
            <Ionicons name="options-outline" size={18} color="#7c3aed" />
          </View>
        </TouchableOpacity>
      </View>

      {/* Shop by Category */}
      <View className="mt-10">
        <View className="px-6 flex-row justify-between items-center mb-5">
          <Text className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Shop by Category</Text>
          <TouchableOpacity onPress={() => router.push('/search')}>
            <Text className="text-primary font-bold text-[11px] uppercase tracking-widest">View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 10 }}
        >
          {CATEGORIES.filter(c => c.name !== 'All').map((cat) => (
            <TouchableOpacity 
              key={cat.id}
              className="mr-6 items-center"
              style={{ width: 80 }}
              onPress={() => {
                haptics.light();
                router.push(`/category/${cat.name}`);
              }}
            >
              <View 
                style={{ width: 80, height: 80 }}
                className="rounded-[32px] overflow-hidden border-2 p-1.5 shadow-lg border-transparent bg-white dark:bg-slate-900 shadow-slate-200 dark:shadow-none"
              >
                <View className="w-full h-full rounded-[24px] overflow-hidden bg-slate-50 dark:bg-slate-800">
                  <Image 
                    source={{ uri: cat.image }}
                    style={{ width: '100%', height: '100%' }}
                    contentFit="cover"
                    transition={500}
                  />
                </View>
              </View>
              <Text 
                numberOfLines={1}
                className="mt-3 text-[10px] font-black uppercase tracking-widest text-center text-slate-500 dark:text-slate-400"
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Discover Section Title */}
      <View className="px-6 mt-10 mb-4">
        <Text className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Discover Products</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <FlatList
        data={isLoading ? ([1, 2, 3, 4] as any) : products}
        ListHeaderComponent={renderHeader}
        numColumns={2}
        keyExtractor={(item, index) => (isLoading ? index.toString() : item.id)}
        renderItem={isLoading ? () => (
          <View className="flex-1 m-2">
            <Skeleton height={200} borderRadius={32} className="mb-4" />
            <Skeleton height={20} width="70%" className="mb-2" />
            <Skeleton height={25} width="40%" />
          </View>
        ) : ({ item, index }) => <ProductCard item={item} index={index} />}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
