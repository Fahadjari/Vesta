import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { useTheme } from '../../components/ThemeProvider';
import { useHaptics } from '../../hooks/useHaptics';
import { useAuthStore } from '../../store/useAuthStore';
import { cn } from '../../utils/cn';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();
  const { toggleTheme, isDark } = useTheme();
  const haptics = useHaptics();

  const handleLogout = () => {
    haptics.warning();
    logout();
  };

  const menuItems = [
    { icon: 'receipt-outline', label: 'My Orders', color: '#7c3aed', route: '/orders' },
    { icon: 'location-outline', label: 'Shipping Address', color: '#3b82f6', route: '/address' },
    { icon: 'card-outline', label: 'Payment Methods', color: '#10b981', route: '/payment' },
    { icon: 'notifications-outline', label: 'Notifications', color: '#f59e0b' },
    { icon: 'shield-checkmark-outline', label: 'Privacy & Security', color: '#ef4444', route: '/privacy' },
    { icon: 'help-circle-outline', label: 'Help Center', color: '#6366f1', route: '/help' },
  ];

  return (
    <ScrollView className="flex-1 bg-white dark:bg-black" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View 
        style={{ paddingTop: Math.max(insets.top, 24) }}
        className="pb-10 bg-slate-50 dark:bg-slate-900 rounded-b-[56px] relative overflow-hidden border-b border-slate-100 dark:border-slate-800"
      >
        <View className={cn(
          "absolute -top-24 -left-24 w-80 h-80 rounded-full blur-[100px] opacity-20",
          isDark ? "bg-primary/40" : "bg-primary/20"
        )} />
        <View className={cn(
          "absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-[100px] opacity-10",
          isDark ? "bg-primary/20" : "bg-primary/10"
        )} />

        {/* Top Bar */}
        <View className="px-6 flex-row justify-between items-center mb-8">
          <Text className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Profile</Text>
          <TouchableOpacity 
            className="w-10 h-10 items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700"
            onPress={() => {
              haptics.light();
              // In a real app, this would navigate to an edit profile screen
              console.log('Navigate to Edit Profile');
            }}
          >
            <Ionicons name="create-outline" size={20} color={isDark ? "white" : "#0f172a"} />
          </TouchableOpacity>
        </View>
        
        {/* User Info */}
        <View className="px-8 flex-row items-center">
          <View className="relative">
            <View className="absolute inset-0 bg-primary/20 rounded-[32px] scale-110 blur-xl" />
            <Image
              source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }}
              className="w-24 h-24 rounded-[32px] border-4 border-white dark:border-slate-800 shadow-xl"
              contentFit="cover"
              transition={500}
            />

          </View>

          <View className="ml-6 flex-1">
            <Text className="text-2xl font-black text-slate-900 dark:text-white leading-tight">
              {user?.name || 'Guest User'}
            </Text>
            <Text className="text-slate-500 dark:text-slate-400 font-bold text-xs mt-1">
              {user?.email || 'guest@vesta.com'}
            </Text>

          </View>
        </View>
      </View>

      <View className="px-6 mt-6">
        {/* Dark Mode Toggle */}
        <View className="bg-slate-50 dark:bg-slate-900 rounded-[20px] p-4 mb-4 flex-row items-center justify-between border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none">
          <View className="flex-row items-center">
            <View className="bg-primary/10 p-2 rounded-lg">
              <Ionicons name={isDark ? "moon" : "sunny"} size={16} color="#7c3aed" />
            </View>
            <Text className="ml-2.5 text-sm font-bold text-slate-900 dark:text-white">Dark Mode</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={() => {
              haptics.light();
              toggleTheme();
            }}
            trackColor={{ false: '#e2e8f0', true: '#7c3aed' }}
            thumbColor="white"
            style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
          />
        </View>

        {/* Menu Items */}
        <View className="bg-slate-50 dark:bg-slate-900 rounded-[24px] p-2 mb-4 border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200 dark:shadow-none">
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index}
              className={cn(
                "flex-row items-center justify-between py-3 px-2.5",
                index !== menuItems.length - 1 && "border-b border-slate-100 dark:border-slate-800"
              )}
              onPress={() => {
                haptics.light();
                if (item.route) router.push(item.route as any);
              }}
            >
              <View className="flex-row items-center">
                <View className="w-8 h-8 rounded-lg items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                  <Ionicons name={item.icon as any} size={16} color={item.color} />
                </View>
                <Text className="ml-2.5 text-xs font-bold text-slate-700 dark:text-slate-200">{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={14} color="#94a3b8" />
            </TouchableOpacity>
          ))}
        </View>

        <Button
          label="Sign Out"
          variant="outline"
          onPress={handleLogout}
          className="mb-20 border-red-100 dark:border-red-900/30 py-3.5 rounded-[20px]"
          textClassName="text-red-500 font-bold uppercase tracking-[2px] text-xs"
        />
      </View>
    </ScrollView>
  );
}
