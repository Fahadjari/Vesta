import Ionicons from '@expo/vector-icons/Ionicons';
import { useQuery } from '@tanstack/react-query';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, FlatList, Text, TouchableOpacity, View } from 'react-native';
import Animated, { Extrapolate, FadeInUp, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Skeleton } from '../../components/Skeleton';
import { useTheme } from '../../components/ThemeProvider';
import { useToast } from '../../components/ToastProvider';
import { useHaptics } from '../../hooks/useHaptics';
import { getProductById } from '../../services/products';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';

const { width } = Dimensions.get('window');

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const haptics = useHaptics();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const { items, addItem, updateQuantity, removeItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const [selectedImage, setSelectedImage] = useState(0);

  const cartItem = items.find(item => item.id === id);
  const [quantity, setQuantity] = useState(cartItem ? cartItem.quantity : 0);

  const HEADER_HEIGHT = insets.top + 60;

  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const headerBgStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, 100], [0, 1], Extrapolate.CLAMP);
    return {
      backgroundColor: isDark ? `rgba(0,0,0,${opacity})` : `rgba(255,255,255,${opacity})`,
      borderBottomColor: isDark ? `rgba(30,41,59,${opacity})` : `rgba(241,245,249,${opacity})`,
      borderBottomWidth: opacity > 0.5 ? 1 : 0,
    };
  });

  const headerTitleStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [150, 200], [0, 1], Extrapolate.CLAMP);
    const translateY = interpolate(scrollY.value, [150, 200], [10, 0], Extrapolate.CLAMP);
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id as string),
    enabled: !!id,
  });



  if (isLoading) {
    return (
      <View className="flex-1 bg-white dark:bg-black">
        <Skeleton height={350} width="100%" />
        <View className="p-5">
          <Skeleton height={24} width="70%" className="mb-2" />
          <Skeleton height={12} width="30%" className="mb-4" />
          <Skeleton height={80} width="100%" className="mb-4" />
          <Skeleton height={50} width="100%" borderRadius={16} />
        </View>
      </View>
    );
  }

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    haptics.success();
    showToast(`${quantity} ${product.name} added to cart!`, 'success');
  };

  const handleBuyNow = () => {
    const buyQuantity = Math.max(1, quantity);
    for (let i = 0; i < buyQuantity; i++) {
      addItem(product);
    }
    haptics.success();
    router.push('/checkout');
  };

  return (
    <View className="flex-1 bg-white dark:bg-black">
      {/* Proper Header */}
      <Animated.View 
        style={[headerBgStyle, { height: HEADER_HEIGHT, paddingTop: insets.top }]}
        className="absolute top-0 left-0 right-0 z-50 px-6 flex-row justify-between items-center backdrop-blur-xl"
      >
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-xl bg-slate-50/80 dark:bg-slate-900/80 shadow-sm border border-slate-100/50 dark:border-slate-800/50"
        >
          <Ionicons name="chevron-back" size={20} color={isDark ? "white" : "#0f172a"} />
        </TouchableOpacity>

        <Animated.View style={headerTitleStyle} className="flex-1 items-center px-4">
          <Text className="text-sm font-black text-slate-900 dark:text-white tracking-tight" numberOfLines={1}>
            {product.name}
          </Text>
        </Animated.View>

        <TouchableOpacity 
          onPress={() => {
            haptics.medium();
            toggleItem(product);
          }}
          className="w-10 h-10 items-center justify-center rounded-xl bg-slate-50/80 dark:bg-slate-900/80 shadow-sm border border-slate-100/50 dark:border-slate-800/50"
        >
          <Ionicons 
            name={isInWishlist(product.id) ? "heart" : "heart-outline"} 
            size={20} 
            color={isInWishlist(product.id) ? "#ef4444" : (isDark ? "white" : "#0f172a")} 
          />
        </TouchableOpacity>
      </Animated.View>

      <Animated.ScrollView 
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 160 }}
      >
        {/* Image Gallery Carousel */}
        <View className="relative">
          <FlatList
            data={product.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setSelectedImage(index);
            }}
            renderItem={({ item }) => (
              <View style={{ width, height: 450 }} className="bg-slate-50 dark:bg-slate-900/50 items-center justify-center">
                <Image
                  source={{ uri: item }}
                  style={{ width: '100%', height: '100%' }}
                  contentFit="cover"
                  placeholder="L6PZ9n_4.AyE_3t7t7Rj_04n9F_4"
                />
              </View>
            )}
            keyExtractor={(_, index) => index.toString()}
          />

          {/* Image Indicators */}
          {product.images.length > 1 && (
            <View className="absolute bottom-8 left-0 right-0 flex-row justify-center">
              {product.images.map((_, index) => (
                <View
                  key={index}
                  className={`h-1.5 rounded-full mx-1 transition-all duration-300 ${
                    selectedImage === index ? 'bg-primary w-6' : 'bg-slate-300/60 w-1.5'
                  }`}
                />
              ))}
            </View>
          )}
        </View>

        <Animated.View entering={FadeInUp.delay(200)} className="p-5 -mt-6 bg-white dark:bg-black rounded-t-[32px]">
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1 mr-4">
              <Text className="text-slate-400 font-bold uppercase tracking-[1.5px] text-[8px] mb-0.5">
                {product.category}
              </Text>
              <Text className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                {product.name}
              </Text>
            </View>
            <View className="bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-lg items-center flex-row">
              <Ionicons name="star" size={12} color="#fbbf24" />
              <Text className="text-[10px] font-bold text-amber-700 dark:text-amber-500 ml-1">
                {product.rating}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mb-6">
            <Text className="text-2xl font-black text-primary mr-2">${product.price}</Text>
            {product.oldPrice && (
              <Text className="text-lg text-slate-300 line-through font-bold">${product.oldPrice}</Text>
            )}
            <View className="ml-auto bg-primary/10 px-2 py-1 rounded-lg">
              <Text className="text-primary font-bold text-[8px] uppercase tracking-widest">In Stock</Text>
            </View>
          </View>

          <Text className="text-sm font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-[1px]">The Story</Text>
          <Text className="text-slate-500 dark:text-slate-400 leading-5 text-xs font-medium mb-6">
            {product.description}
          </Text>

          {/* Additional Specs (Mock) */}
          <View className="flex-row flex-wrap mb-4">
            {['Premium Quality', 'Eco-Friendly', 'Fast Shipping', 'Free Returns'].map((spec, i) => (
              <View key={i} className="flex-row items-center bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 rounded-lg mr-2 mb-2 border border-slate-100 dark:border-slate-800">
                <Ionicons name="checkmark-circle" size={12} color="#7c3aed" />
                <Text className="ml-1 text-slate-600 dark:text-slate-300 font-bold text-[9px]">{spec}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      </Animated.ScrollView>

      {/* Sticky Bottom Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white/95 dark:bg-black/95 px-6 pt-4 pb-10 border-t border-slate-100 dark:border-slate-800">
        <View className="flex-row items-center gap-4">
          {quantity === 0 ? (
            <TouchableOpacity 
              onPress={() => {
                setQuantity(1);
                addItem(product);
                haptics.success();
                showToast(`${product.name} added to cart!`, 'success');
              }}
              className="flex-1 bg-slate-100 dark:bg-slate-800 py-4 rounded-2xl items-center justify-center border border-slate-200 dark:border-slate-700"
            >
              <Text className="text-slate-900 dark:text-white font-black text-xs uppercase tracking-widest">Add to Cart</Text>
            </TouchableOpacity>
          ) : (
            <View className="flex-1 flex-row items-center bg-slate-50 dark:bg-slate-900 rounded-2xl p-1 border border-slate-100 dark:border-slate-800">
              <TouchableOpacity 
                onPress={() => { 
                  haptics.light(); 
                  const newQty = quantity - 1;
                  setQuantity(newQty);
                  if (newQty === 0) {
                    removeItem(product.id);
                  } else {
                    updateQuantity(product.id, newQty);
                  }
                }}
                className="w-10 h-10 items-center justify-center bg-white dark:bg-slate-800 rounded-xl shadow-sm"
              >
                <Ionicons name="remove" size={18} color={isDark ? "white" : "#0f172a"} />
              </TouchableOpacity>
              <Text className="flex-1 text-center font-black text-base text-slate-900 dark:text-white">{quantity}</Text>
              <TouchableOpacity 
                onPress={() => { 
                  haptics.light(); 
                  const newQty = quantity + 1;
                  setQuantity(newQty);
                  addItem(product);
                }}
                className="w-10 h-10 items-center justify-center bg-white dark:bg-slate-800 rounded-xl shadow-sm"
              >
                <Ionicons name="add" size={18} color={isDark ? "white" : "#0f172a"} />
              </TouchableOpacity>
            </View>
          )}
          
          <TouchableOpacity 
            onPress={handleBuyNow}
            className="flex-[1.5] bg-primary py-4 rounded-2xl items-center justify-center shadow-lg shadow-primary/30"
          >
            <Text className="text-white font-black text-xs uppercase tracking-widest">Buy Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
