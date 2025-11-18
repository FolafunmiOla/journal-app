import React, { useRef } from 'react';
import { Animated, Pressable, PressableProps } from 'react-native';

/**
 * ScaleButton - Pressable with scale feedback animation
 * 
 * 🎓 LEARNING: Interactive Animations
 * - Scale down on press (feels springy)
 * - Scale up on release (bouncy feedback)
 * - Uses Animated.spring for natural motion
 * 
 * Why users love this:
 * - Immediate visual feedback
 * - Feels responsive and alive
 * - Professional polish
 * 
 * Examples: iOS buttons, Instagram likes, Twitter retweets
 */

interface ScaleButtonProps extends PressableProps {
  children: React.ReactNode;
  
  /** How much to scale down (0.9 = 90% size) */
  activeScale?: number;
  
  style?: any;
}

export const ScaleButton: React.FC<ScaleButtonProps> = ({
  children,
  activeScale = 0.95,
  style,
  onPressIn,
  onPressOut,
  ...props
}) => {
  // 🎓 LEARNING: Track scale from 1 (normal) to activeScale (pressed)
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = (event: any) => {
    // 🎓 LEARNING: Animated.spring for bouncy feel
    Animated.spring(scaleValue, {
      toValue: activeScale,
      useNativeDriver: true,
      speed: 50, // Fast response
      bounciness: 4, // Slight bounce
    }).start();
    
    onPressIn?.(event);
  };

  const handlePressOut = (event: any) => {
    // Bounce back to normal size
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
    
    onPressOut?.(event);
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      {...props}
    >
      <Animated.View style={[{ transform: [{ scale: scaleValue }] }, style]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

/**
 * 🎓 LEARNING: Usage Example
 * 
 * <ScaleButton onPress={handleSave}>
 *   <Card>
 *     <Text>Tap Me!</Text>
 *   </Card>
 * </ScaleButton>
 * 
 * Custom scale:
 * <ScaleButton activeScale={0.9} onPress={...}>
 *   <Icon name="heart" />
 * </ScaleButton>
 */
