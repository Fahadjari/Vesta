import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HelpScreen() {
  const router = useRouter();

  const faqs = [
    { q: 'How can I track my order?', a: 'You can track your order in the "My Orders" section of your profile.' },
    { q: 'What is your return policy?', a: 'We offer a 30-day free return policy for all unused items.' },
    { q: 'How do I change my shipping address?', a: 'You can update your address in the "Shipping Address" section before an order is shipped.' },
  ];

  return (
    <View className="flex-1 bg-white dark:bg-black">
      <View className="px-6 pt-16 pb-6 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="chevron-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-2xl font-black text-slate-900 dark:text-white">Help Center</Text>
      </View>

      <ScrollView className="px-6 mt-4">
        <View className="flex-row flex-wrap justify-between mb-8">
          {[
            { icon: 'chatbubbles-outline', label: 'Live Chat' },
            { icon: 'call-outline', label: 'Call Us' },
            { icon: 'mail-outline', label: 'Email' },
            { icon: 'logo-whatsapp', label: 'WhatsApp' },
          ].map((item, i) => (
            <TouchableOpacity key={i} className="w-[48%] bg-slate-50 dark:bg-slate-900 p-6 rounded-[32px] items-center mb-4 border border-slate-100 dark:border-slate-800">
              <View className="bg-primary/10 p-3 rounded-2xl mb-3">
                <Ionicons name={item.icon as any} size={24} color="#7c3aed" />
              </View>
              <Text className="font-black text-slate-900 dark:text-white text-xs uppercase tracking-widest">{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text className="text-xl font-black text-slate-900 dark:text-white mb-6">Frequently Asked Questions</Text>
        {faqs.map((faq, i) => (
          <View key={i} className="bg-slate-50 dark:bg-slate-900 p-6 rounded-[32px] mb-4 border border-slate-100 dark:border-slate-800">
            <Text className="font-black text-slate-900 dark:text-white mb-2">{faq.q}</Text>
            <Text className="text-slate-500 dark:text-slate-400 font-medium leading-6">{faq.a}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
