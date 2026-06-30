import React, { useEffect } from 'react';
import { Animated } from 'react-native';
import { cn } from '../utils/cn';

interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  className?: string;
}

export const Skeleton = ({
  width,
  height,
  borderRadius = 8,
  className,
}: SkeletonProps) => {
  const opacity = new Animated.Value(0.3);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={{
        width: width as any,
        height: height as any,
        borderRadius,
        opacity,
      }}
      className={cn('bg-gray-200 dark:bg-gray-700', className)}
    />
  );
};
