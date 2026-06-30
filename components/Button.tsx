import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { useHaptics } from '../hooks/useHaptics';
import { cn } from '../utils/cn';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  className?: string;
  textClassName?: string;
}

export const Button = ({
  label,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  textClassName,
  onPress,
  disabled,
  ...props
}: ButtonProps) => {
  const haptics = useHaptics();

  const variants = {
    primary: 'bg-primary',
    secondary: 'bg-slate-100 dark:bg-slate-800',
    outline: 'border border-primary bg-transparent',
    ghost: 'bg-transparent',
    danger: 'bg-red-500',
  };

  const sizes = {
    sm: 'px-4 py-2',
    md: 'px-6 py-4',
    lg: 'px-8 py-5',
  };

  const textVariants = {
    primary: 'text-white',
    secondary: 'text-slate-900 dark:text-white',
    outline: 'text-primary',
    ghost: 'text-primary',
    danger: 'text-white',
  };

  const handlePress = (e: any) => {
    if (!isLoading && !disabled) {
      haptics.light();
      onPress?.(e);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={isLoading || disabled}
      className={cn(
        'flex-row items-center justify-center rounded-xl active:opacity-80',
        variants[variant],
        sizes[size],
        (isLoading || disabled) && 'opacity-50',
        variant === 'primary' && 'shadow-sm shadow-primary/20',
        className
      )}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? '#7c3aed' : 'white'} />
      ) : (
        <Text className={cn('font-bold uppercase tracking-widest text-xs', textVariants[variant], textClassName)}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};
