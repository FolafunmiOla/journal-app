import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ViewStyle } from 'react-native';

/**
 * Skeleton Component - Animated loading placeholders
 * 
 * 🎓 LEARNING: What is a Skeleton?
 * - Shows a "ghost" of content while loading
 * - Better UX than spinners (users see layout)
 * - Shimmer animation makes it feel alive
 * 
 * Real-world examples:
 * - Facebook's gray content boxes
 * - LinkedIn loading cards
 * - YouTube video thumbnails loading
 * 
 * Why better than spinners?
 * - Users see the page structure
 * - Feels faster (something is there!)
 * - Less anxiety ("it's loading, not broken")
 */

interface SkeletonProps {
  /** Width of skeleton (number or string like "100%") */
  width?: number | string;
  
  /** Height of skeleton */
  height?: number | string;
  
  /** Make it circular (for avatars) */
  circle?: boolean;
  
  /** Custom border radius */
  borderRadius?: number;
  
  /** Show shimmer animation? */
  animated?: boolean;
  
  /** Custom style */
  style?: ViewStyle;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  circle = false,
  borderRadius = 8,
  animated = true,
  style,
}) => {
  // 🎓 LEARNING: Animation value (0 to 1, repeats forever)
  const shimmerAnimation = useRef(new Animated.Value(0)).current;

  // 🎓 LEARNING: Start animation when component mounts
  useEffect(() => {
    if (animated) {
      // Create a looping animation
      Animated.loop(
        Animated.sequence([
          // Fade from 0.3 to 1 (darker to lighter)
          Animated.timing(shimmerAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true, // Better performance!
          }),
          // Fade back from 1 to 0.3
          Animated.timing(shimmerAnimation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start(); // Start the loop
    }
  }, [animated, shimmerAnimation]);

  // 🎓 LEARNING: Calculate dimensions
  const dimensions = circle && typeof height === 'number' 
    ? { width: height, height: height }
    : { width, height };

  const calculatedBorderRadius = circle 
    ? (typeof height === 'number' ? height / 2 : 100)
    : borderRadius;

  // 🎓 LEARNING: Interpolate animation value to opacity
  // When shimmerAnimation is 0 → opacity is 0.3
  // When shimmerAnimation is 1 → opacity is 1
  const animatedOpacity = shimmerAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 1],
  });

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { 
          width: dimensions.width as any,
          height: dimensions.height as any,
          borderRadius: calculatedBorderRadius,
          opacity: animated ? animatedOpacity : 0.3,
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#E1E1E6',
    overflow: 'hidden',
  },
});

// 🎓 USAGE EXAMPLES:
// 
// Text line:
// <Skeleton width={200} height={16} />
// 
// Full width block:
// <Skeleton width="100%" height={100} />
// 
// Avatar:
// <Skeleton circle height={48} />
// 
// Card:
// <View>
//   <Skeleton circle height={48} />
//   <Skeleton width="80%" height={16} style={{ marginTop: 8 }} />
//   <Skeleton width="60%" height={16} style={{ marginTop: 4 }} />
// </View>
// 
// Without animation:
// <Skeleton width={100} height={20} animated={false} />
