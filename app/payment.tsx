import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function PaymentScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View className="px-6 pt-16 pb-6 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="chevron-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-2xl font-black text-slate-900 dark:text-white">Payment Methods</Text>
      </View>

      <ScrollView className="px-6 mt-4">
        <View className="bg-slate-900 p-8 rounded-[40px] mb-8 relative overflow-hidden">
          <View className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full" />
          <View className="flex-row justify-between items-start mb-12">
            <Ionicons name="card" size={32} color="white" />
            <Text className="text-white font-black text-lg">VISA</Text>
          </View>
          <Text className="text-white text-2xl font-black tracking-[4px] mb-8">**** **** **** 4242</Text>
          <View className="flex-row justify-between items-end">
            <View>
              <Text className="text-slate-400 text-[10px] font-black uppercase mb-1">Card Holder</Text>
              <Text className="text-white font-black">JOHN DOE</Text>
            </View>
            <View>
              <Text className="text-slate-400 text-[10px] font-black uppercase mb-1">Expires</Text>
              <Text className="text-white font-black">12/25</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity className="border-2 border-dashed border-slate-200 dark:border-slate-800 p-8 rounded-[32px] items-center justify-center">
          <Ionicons name="add-circle-outline" size={32} color="#94a3b8" />
          <Text className="text-slate-400 font-black mt-2 uppercase tracking-widest text-xs">Add New Card</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
