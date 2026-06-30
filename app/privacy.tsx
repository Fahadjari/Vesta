import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function PrivacyScreen() {
  const router = useRouter();

  const sections = [
    { title: 'Data Collection', content: 'We collect only the necessary information to provide you with the best shopping experience.' },
    { title: 'Data Security', content: 'Your data is encrypted and stored securely using industry-standard protocols.' },
    { title: 'Third-Party Sharing', content: 'We never sell your personal information to third parties.' },
  ];

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View className="px-6 pt-16 pb-6 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="chevron-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-2xl font-black text-slate-900 dark:text-white">Privacy & Security</Text>
      </View>

      <ScrollView className="px-6 mt-4">
        <View className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[40px] mb-8 border border-slate-100 dark:border-slate-800">
          <View className="bg-primary/10 w-16 h-16 rounded-2xl items-center justify-center mb-6">
            <Ionicons name="shield-checkmark" size={32} color="#7c3aed" />
          </View>
          <Text className="text-2xl font-black text-slate-900 dark:text-white mb-4">Your Privacy Matters</Text>
          <Text className="text-slate-500 dark:text-slate-400 font-medium leading-7">
            At Vesta, we take your privacy seriously. This document outlines how we handle your data and ensure your security.
          </Text>
        </View>

        {sections.map((section, i) => (
          <View key={i} className="mb-8 px-2">
            <Text className="text-lg font-black text-slate-900 dark:text-white mb-2 uppercase tracking-widest">{section.title}</Text>
            <Text className="text-slate-500 dark:text-slate-400 font-medium leading-6">{section.content}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
