import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { Button } from '../../components/Button';
import { useHaptics } from '../../hooks/useHaptics';
import { useCartStore } from '../../store/useCartStore';

export default function CheckoutScreen() {
  const router = useRouter();
  const haptics = useHaptics();
  const { totalPrice, clearCart } = useCartStore();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success

  const handleNext = () => {
    haptics.success();
    if (step < 3) setStep(step + 1);
    if (step === 2) clearCart();
  };

  const renderShipping = () => (
    <Animated.View entering={FadeInRight} exiting={FadeOutLeft} className="px-6">
      <Text className="text-lg font-black text-slate-900 dark:text-white mb-4 uppercase tracking-widest">Shipping Address</Text>
      <View className="bg-slate-50 dark:bg-slate-900 p-6 rounded-[24px] border border-slate-100 dark:border-slate-800 mb-6">
        <TextInput 
          placeholder="Full Name" 
          placeholderTextColor="#94a3b8"
          className="text-sm font-bold mb-5 border-b border-slate-200 dark:border-slate-700 pb-3 text-slate-900 dark:text-white" 
        />
        <TextInput 
          placeholder="Address Line" 
          placeholderTextColor="#94a3b8"
          className="text-sm font-bold mb-5 border-b border-slate-200 dark:border-slate-700 pb-3 text-slate-900 dark:text-white" 
        />
        <View className="flex-row">
          <TextInput 
            placeholder="City" 
            placeholderTextColor="#94a3b8"
            className="flex-1 text-sm font-bold mb-5 border-b border-slate-200 dark:border-slate-700 pb-3 text-slate-900 dark:text-white mr-4" 
          />
          <TextInput 
            placeholder="Zip Code" 
            placeholderTextColor="#94a3b8"
            className="w-24 text-sm font-bold mb-5 border-b border-slate-200 dark:border-slate-700 pb-3 text-slate-900 dark:text-white" 
          />
        </View>
      </View>
      <Button 
        label="Continue to Payment" 
        onPress={handleNext} 
        className="py-4 rounded-2xl shadow-lg shadow-primary/20" 
        textClassName="text-xs font-black uppercase tracking-widest"
      />
    </Animated.View>
  );

  const renderPayment = () => (
    <Animated.View entering={FadeInRight} exiting={FadeOutLeft} className="px-6">
      <Text className="text-lg font-black text-slate-900 dark:text-white mb-4 uppercase tracking-widest">Payment Method</Text>
      <View className="bg-slate-50 dark:bg-slate-900 p-6 rounded-[24px] border border-slate-100 dark:border-slate-800 mb-6">
        <View className="flex-row items-center mb-6">
          <View className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded mr-4" />
          <Text className="text-sm font-bold text-slate-900 dark:text-white">**** **** **** 4242</Text>
          <Ionicons name="checkmark-circle" size={20} color="#7c3aed" className="ml-auto" />
        </View>
        <TouchableOpacity className="flex-row items-center">
          <Ionicons name="add-circle-outline" size={20} color="#7c3aed" />
          <Text className="ml-2 text-primary font-black text-xs uppercase tracking-widest">Add New Card</Text>
        </TouchableOpacity>
      </View>
      <View className="bg-slate-900 p-6 rounded-[32px] mb-8 border border-slate-800">
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-1">Total Amount</Text>
            <Text className="text-white font-black text-xl">${totalPrice().toFixed(2)}</Text>
          </View>
          <View className="bg-primary/20 px-3 py-1 rounded-full border border-primary/30">
            <Text className="text-primary font-black text-[8px] uppercase tracking-widest">Secure Payment</Text>
          </View>
        </View>
        <Button 
          label="Place Order" 
          onPress={handleNext} 
          className="bg-primary py-4 rounded-2xl" 
          textClassName="text-xs font-black uppercase tracking-widest"
        />
      </View>
    </Animated.View>
  );

  const renderSuccess = () => (
    <Animated.View entering={FadeInRight} className="px-6 items-center justify-center pt-10">
      <View className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full items-center justify-center mb-6">
        <Ionicons name="checkmark" size={40} color="#10b981" />
      </View>
      <Text className="text-2xl font-black text-slate-900 dark:text-white mb-3 text-center tracking-tight">Order Placed!</Text>
      <Text className="text-slate-500 dark:text-slate-400 text-center mb-10 font-medium text-xs leading-5 px-4">
        Your order has been placed successfully. We'll notify you once it's shipped.
      </Text>
      <Button 
        label="Back to Home" 
        onPress={() => router.push('/(tabs)')} 
        className="w-full py-4 rounded-2xl shadow-lg shadow-primary/20" 
        textClassName="text-xs font-black uppercase tracking-widest"
      />
    </Animated.View>
  );

  return (
    <View className="flex-1 bg-white dark:bg-black pt-16">
      <View className="flex-row items-center px-6 mb-6">
        <TouchableOpacity 
          onPress={() => step > 1 ? setStep(step - 1) : router.back()} 
          className="w-10 h-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 mr-4"
        >
          <Ionicons name="chevron-back" size={20} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Checkout</Text>
      </View>

      {/* Progress Bar */}
      <View className="flex-row px-6 mb-10">
        {[1, 2, 3].map((i) => (
          <View key={i} className={`h-1 flex-1 rounded-full mx-1 ${step >= i ? 'bg-primary' : 'bg-slate-100 dark:bg-slate-800'}`} />
        ))}
      </View>

      {step === 1 && renderShipping()}
      {step === 2 && renderPayment()}
      {step === 3 && renderSuccess()}
    </View>
  );
}
