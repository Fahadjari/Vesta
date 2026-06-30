import React, { useState } from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { useTheme } from '../../components/ThemeProvider';
import { useHaptics } from '../../hooks/useHaptics';

interface FilterModalProps {
  isVisible: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
}

export default function FilterModal({ isVisible, onClose, onApply }: FilterModalProps) {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const haptics = useHaptics();

  const [priceRange, setPriceRange] = useState('All');
  const [rating, setRating] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  const priceOptions = ['All', 'Under $50', '$50 - $200', '$200 - $500', 'Over $500'];
  const ratingOptions = ['All', '4.0+', '4.5+', '5.0'];
  const sortOptions = ['Newest', 'Price: Low to High', 'Price: High to Low', 'Popularity'];

  const handleApply = () => {
    haptics.success();
    onApply({ priceRange, rating, sortBy });
    onClose();
  };

  const handleReset = () => {
    haptics.medium();
    setPriceRange('All');
    setRating('All');
    setSortBy('Newest');
  };

  const FilterSection = ({ title, options, value, onChange }: any) => (
    <View className="mb-6">
      <Text className="text-xs font-black text-slate-400 uppercase tracking-[2px] mb-3">{title}</Text>
      <View className="flex-row flex-wrap">
        {options.map((option: string) => (
          <TouchableOpacity
            key={option}
            onPress={() => {
              haptics.light();
              onChange(option);
            }}
            className={`px-4 py-2 rounded-xl mr-2 mb-2 border ${
              value === option 
                ? 'bg-primary border-primary' 
                : 'bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800'
            }`}
          >
            <Text className={`text-[10px] font-bold uppercase tracking-widest ${
              value === option ? 'text-white' : 'text-slate-500 dark:text-slate-400'
            }`}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/50">
        <View 
          className="bg-white dark:bg-black rounded-t-[40px] px-6 pb-10"
          style={{ paddingBottom: Math.max(insets.bottom, 40) }}
        >
          <View className="w-12 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full self-center my-4" />
          
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Filters</Text>
            <TouchableOpacity 
              onPress={handleReset}
              className="bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-100 dark:border-slate-800"
            >
              <Text className="text-[10px] font-bold text-primary uppercase tracking-widest">Reset</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <FilterSection 
              title="Sort By" 
              options={sortOptions} 
              value={sortBy} 
              onChange={setSortBy} 
            />
            <FilterSection 
              title="Price Range" 
              options={priceOptions} 
              value={priceRange} 
              onChange={setPriceRange} 
            />
            <FilterSection 
              title="Minimum Rating" 
              options={ratingOptions} 
              value={rating} 
              onChange={setRating} 
            />
          </ScrollView>

          <View className="flex-row mt-4">
            <TouchableOpacity 
              onPress={onClose}
              className="flex-1 h-14 items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-900 mr-3 border border-slate-100 dark:border-slate-800"
            >
              <Text className="text-slate-900 dark:text-white font-bold uppercase tracking-widest text-xs">Cancel</Text>
            </TouchableOpacity>
            <Button 
              label="Apply Filters" 
              onPress={handleApply}
              className="flex-[2] h-14 rounded-2xl"
              textClassName="font-bold uppercase tracking-widest text-xs"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}
