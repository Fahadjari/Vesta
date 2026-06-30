import Ionicons from "@expo/vector-icons/Ionicons";
import { zodResolver } from "@hookform/resolvers/zod";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import * as z from "zod";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { useTheme } from "../../components/ThemeProvider";
import { useHaptics } from "../../hooks/useHaptics";
import { useAuthStore } from "../../store/useAuthStore";

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
  const router = useRouter();
  const haptics = useHaptics();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { isDark } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const mockUser = { id: "1", email: data.email, name: data.name };
      const mockToken = "mock-jwt-token";
      await setAuth(mockUser, mockToken);
      haptics.success();
      router.replace("/(tabs)");
    } catch (error) {
      haptics.error();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white dark:bg-black"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="h-[25%] bg-primary relative overflow-hidden rounded-b-[50px]">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop",
            }}
            className="absolute inset-0 w-full h-full"
            contentFit="cover"
          />
          <View className="absolute inset-0 bg-black/40" />
          <View className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

          <Animated.View
            entering={FadeInUp.delay(200)}
            className="absolute bottom-10 left-10 right-10"
          >
            <Text className="text-4xl font-black text-white mb-1 tracking-tighter">
              Join Vesta
            </Text>
            <Text className="text-white/80 text-[10px] font-bold uppercase tracking-[3px]">
              Start Your Journey
            </Text>
          </Animated.View>
        </View>

        <Animated.View
          entering={FadeInDown.delay(400)}
          className="px-10 -mt-8 bg-white dark:bg-black rounded-t-[40px] pt-8 pb-12"
        >
          <Text className="text-xl font-black text-slate-900 dark:text-white mb-1 tracking-tight">
            Create Account
          </Text>
          <Text className="text-slate-500 dark:text-slate-400 font-medium text-[10px] mb-6">
            Join our community of premium shoppers
          </Text>

          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Full Name"
                placeholder="John Doe"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.name?.message}
                className="rounded-xl border-slate-100 dark:border-slate-800 py-3 text-sm"
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Email Address"
                placeholder="name@example.com"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.email?.message}
                keyboardType="email-address"
                autoCapitalize="none"
                className="rounded-xl border-slate-100 dark:border-slate-800 py-3 text-sm"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Password"
                placeholder="••••••••"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.password?.message}
                secureTextEntry
                className="rounded-xl border-slate-100 dark:border-slate-800 py-3 text-sm"
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Confirm Password"
                placeholder="••••••••"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors.confirmPassword?.message}
                secureTextEntry
                className="rounded-xl border-slate-100 dark:border-slate-800 py-3 text-sm"
              />
            )}
          />

          <Button
            label="Create Account"
            onPress={handleSubmit(onSubmit)}
            isLoading={isLoading}
            className="py-3.5 rounded-xl shadow-md shadow-primary/10 mt-4 mb-8"
            textClassName="text-[10px] font-bold uppercase tracking-[2px]"
          />

          <View className="flex-row items-center mb-8">
            <View className="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800" />
            <Text className="mx-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
              Or sign up with
            </Text>
            <View className="flex-1 h-[1px] bg-slate-100 dark:bg-slate-800" />
          </View>

          <View className="flex-row justify-between gap-4 mb-10">
            <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-slate-50 dark:bg-slate-900 py-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <Ionicons name="logo-google" size={16} color="#ef4444" />
              <Text className="ml-2 font-bold text-[9px] uppercase tracking-[2px] text-slate-700 dark:text-slate-200">
                Google
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-slate-50 dark:bg-slate-900 py-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <Ionicons
                name="logo-apple"
                size={16}
                color={isDark ? "white" : "black"}
              />
              <Text className="ml-2 font-bold text-[9px] uppercase tracking-[2px] text-slate-700 dark:text-slate-200">
                Apple
              </Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-center items-center">
            <Text className="text-slate-400 font-bold text-xs mr-2">
              Already have an account?
            </Text>
            <Link href="/login" asChild>
              <TouchableOpacity>
                <Text className="text-primary font-bold text-[10px] uppercase tracking-[2px]">
                  Sign In
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
