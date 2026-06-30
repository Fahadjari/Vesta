import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function AddressScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View className="px-6 pt-16 pb-6 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="chevron-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-2xl font-black text-slate-900 dark:text-white">Shipping Address</Text>
      </View>

      <ScrollView className="px-6 mt-4">
        <View className="bg-slate-50 dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 mb-6">
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-row items-center">
              <View className="bg-primary/10 p-2 rounded-xl mr-3">
                <Ionicons name="home-outline" size={20} color="#7c3aed" />
              </View>
              <Text className="text-lg font-black text-slate-900 dark:text-white">Home</Text>
            </View>
            <View className="bg-primary px-3 py-1 rounded-lg">
              <Text className="text-white text-[10px] font-black uppercase">Default</Text>
            </View>
          </View>
          <Text className="text-slate-500 dark:text-slate-400 font-medium leading-6">
            123 Luxury Avenue, Suite 456{"\n"}
            Beverly Hills, CA 90210{"\n"}
            United States
          </Text>
          <TouchableOpacity className="mt-6 flex-row items-center">
            <Text className="text-primary font-black text-sm uppercase tracking-widest">Edit Address</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="border-2 border-dashed border-slate-200 dark:border-slate-800 p-8 rounded-[32px] items-center justify-center">
          <Ionicons name="add-circle-outline" size={32} color="#94a3b8" />
          <Text className="text-slate-400 font-black mt-2 uppercase tracking-widest text-xs">Add New Address</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
