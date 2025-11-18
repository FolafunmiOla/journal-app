import React, { useEffect, useRef } from 'react';
import { Animated, ViewProps } from 'react-native';

/**
 * SlideIn Animation Component
 * 
 * 🎓 LEARNING: Transform Animations
 * - translateY: moves element up/down
 * - translateX: moves element left/right
 * - Combined with opacity for smooth entrance
 * 
 * Common patterns:
 * - Slide up from bottom (cards, modals)
 * - Slide in from left/right (navigation)
 * - Slide down from top (notifications)
 */

type Direction = 'up' | 'down' | 'left' | 'right';

interface SlideInProps extends ViewProps {
  children: React.ReactNode;
  
  /** Direction to slide from */
  direction?: Direction;
  
  /** Distance to slide (pixels) */
  distance?: number;
  
  /** Animation duration */
  duration?: number;
  
  /** Delay before starting */
  delay?: number;
  
  /** Also fade in while sliding */
  fade?: boolean;
  
  style?: any;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = 'up',
  distance = 20,
  duration = 300,
  delay = 0,
  fade = true,
  style,
  ...props
}) => {
  // 🎓 LEARNING: Multiple animated values
  const translateValue = useRef(new Animated.Value(distance)).current;
  const opacity = useRef(new Animated.Value(fade ? 0 : 1)).current;

  useEffect(() => {
    // 🎓 LEARNING: Animated.parallel runs animations together
    Animated.parallel([
      Animated.timing(translateValue, {
        toValue: 0,
        duration,
        delay,
        useNativeDriver: true,
      }),
      fade ? Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        useNativeDriver: true,
      }) : Animated.timing(opacity, { toValue: 1, duration: 0, useNativeDriver: true }),
    ]).start();
  }, [translateValue, opacity, duration, delay, fade]);

  // 🎓 LEARNING: Map direction to transform property
  const getTransform = () => {
    switch (direction) {
      case 'up':
        return [{ translateY: translateValue }];
      case 'down':
        return [{ translateY: translateValue.interpolate({
          inputRange: [0, distance],
          outputRange: [0, -distance], // Negative for down
        })}];
      case 'left':
        return [{ translateX: translateValue }];
      case 'right':
        return [{ translateX: translateValue.interpolate({
          inputRange: [0, distance],
          outputRange: [0, -distance], // Negative for right
        })}];
      default:
        return [{ translateY: translateValue }];
    }
  };

  return (
    <Animated.View
      style={[
        { opacity },
        { transform: getTransform() },
        style,
      ]}
      {...props}
    >
      {children}
    </Animated.View>
  );
};
