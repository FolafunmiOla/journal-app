import React, { useEffect, useRef } from 'react';
import { Animated, ViewProps } from 'react-native';

/**
 * FadeIn Animation Component
 * 
 * 🎓 LEARNING: React Native Animations
 * - Uses Animated API for smooth 60fps animations
 * - Animated.Value: tracks animation progress (0 to 1)
 * - Animated.timing: creates smooth transitions
 * - useEffect: triggers animation on mount
 * 
 * Real-world examples:
 * - Instagram feed posts fading in
 * - App Store cards appearing
 * - Any professional app loading content
 */

interface FadeInProps extends ViewProps {
  /** Elements to animate */
  children: React.ReactNode;
  
  /** Animation duration in milliseconds */
  duration?: number;
  
  /** Delay before animation starts */
  delay?: number;
  
  /** Starting opacity (0 = invisible) */
  from?: number;
  
  /** Ending opacity (1 = fully visible) */
  to?: number;
  
  /** Custom styles */
  style?: any;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  duration = 300,
  delay = 0,
  from = 0,
  to = 1,
  style,
  ...props
}) => {
  // 🎓 LEARNING: Create animated value
  // This tracks the animation progress from "from" to "to"
  const opacity = useRef(new Animated.Value(from)).current;

  useEffect(() => {
    // 🎓 LEARNING: Animated.timing creates smooth transitions
    // - toValue: target value to animate to
    // - duration: how long animation takes
    // - delay: wait time before starting
    // - useNativeDriver: true = 60fps performance on device
    Animated.timing(opacity, {
      toValue: to,
      duration,
      delay,
      useNativeDriver: true, // ⚡ Performance boost!
    }).start();
  }, [opacity, to, duration, delay]);

  return (
    <Animated.View style={[{ opacity }, style]} {...props}>
      {children}
    </Animated.View>
  );
};

/**
 * 🎓 LEARNING: Usage Examples
 * 
 * Basic fade in:
 * <FadeIn>
 *   <Text>Hello!</Text>
 * </FadeIn>
 * 
 * Slow fade with delay:
 * <FadeIn duration={800} delay={200}>
 *   <Card>Content</Card>
 * </FadeIn>
 * 
 * Staggered list (each item delayed):
 * {items.map((item, index) => (
 *   <FadeIn key={item.id} delay={index * 100}>
 *     <ListItem {...item} />
 *   </FadeIn>
 * ))}
 */
