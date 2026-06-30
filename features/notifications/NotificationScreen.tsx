import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../components/ThemeProvider';
import { useHaptics } from '../../hooks/useHaptics';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Order Delivered!',
    message: 'Your order #12345 has been delivered successfully. Enjoy your new items!',
    time: '2h ago',
    type: 'order',
    icon: 'checkmark-circle',
    color: '#10b981',
  },
  {
    id: '2',
    title: 'Flash Sale Alert ⚡️',
    message: 'Up to 70% off on all Electronics for the next 4 hours. Don\'t miss out!',
    time: '5h ago',
    type: 'promo',
    icon: 'flash',
    color: '#7c3aed',
  },
  {
    id: '3',
    title: 'New Collection is Here',
    message: 'Check out our latest Summer Collection. Fresh styles just for you.',
    time: '1d ago',
    type: 'promo',
    icon: 'shirt',
    color: '#3b82f6',
  },
  {
    id: '4',
    title: 'Security Update',
    message: 'Your password was successfully changed. If this wasn\'t you, please contact support.',
    time: '2d ago',
    type: 'system',
    icon: 'shield-checkmark',
    color: '#f59e0b',
  },
];

export default function NotificationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const haptics = useHaptics();

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <Animated.View 
      entering={FadeInRight.delay(index * 100)}
      className="mb-3"
    >
      <TouchableOpacity 
        className="flex-row items-center bg-slate-50 dark:bg-slate-900 p-4 rounded-[24px] border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none"
        onPress={() => haptics.light()}
      >
        <View 
          className="w-12 h-12 rounded-2xl items-center justify-center mr-4"
          style={{ backgroundColor: `${item.color}15` }}
        >
          <Ionicons name={item.icon} size={24} color={item.color} />
        </View>
        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-1">
            <Text className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{item.title}</Text>
            <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.time}</Text>
          </View>
          <Text className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-4" numberOfLines={2}>
            {item.message}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View 
        style={{ paddingTop: Math.max(insets.top, 16) }}
        className="px-6 pb-4 flex-row items-center justify-between"
      >
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
        >
          <Ionicons name="chevron-back" size={20} color={isDark ? "white" : "#0f172a"} />
        </TouchableOpacity>
        <Text className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Notifications</Text>
        <TouchableOpacity 
          className="w-10 h-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
          onPress={() => haptics.medium()}
        >
          <Ionicons name="ellipsis-horizontal" size={20} color={isDark ? "white" : "#0f172a"} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={MOCK_NOTIFICATIONS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View className="flex-1 items-center justify-center pt-20">
            <Ionicons name="notifications-off-outline" size={64} color="#cbd5e1" />
            <Text className="text-slate-400 font-bold mt-4">No notifications yet</Text>
          </View>
        )}
      />
    </View>
  );
}
