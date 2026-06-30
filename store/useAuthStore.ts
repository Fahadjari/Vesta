import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';
import { STORAGE_KEYS } from '../constants/Config';

interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    setAuth: (user: User, token: string) => Promise<void>;
    logout: () => Promise<void>;
    initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,

    setAuth: async (user, token) => {
        await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKEN, token);
        set({ user, token, isAuthenticated: true, isLoading: false });
    },

    logout: async () => {
        await SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKEN);
        set({ user: null, token: null, isAuthenticated: false, isLoading: false });
    },

    initAuth: async () => {
        try {
            const token = await SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKEN);
            if (token) {
                // In a real app, you'd verify the token or fetch user profile here
                // For now, we'll assume it's valid if it exists (mocking)
                set({ token, isAuthenticated: true, isLoading: false });
            } else {
                set({ isLoading: false });
            }
        } catch (error) {
            set({ isLoading: false });
        }
    },
}));
