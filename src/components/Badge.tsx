import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

/**
 * Badge Component - Small status indicators and notification counters
 * 
 * 🎓 LEARNING: What is a Badge?
 * - Shows counts (like unread messages: "5")
 * - Shows status (online, offline, busy)
 * - Shows labels ("New", "Hot", "Premium")
 * 
 * Real-world examples:
 * - WhatsApp unread count bubble
 * - Instagram notification dot
 * - YouTube "LIVE" badge
 */

export type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
export type BadgeSize = 'small' | 'medium' | 'large';

interface BadgeProps {
  /** Text or number to display */
  children?: React.ReactNode;
  
  /** Color variant */
  variant?: BadgeVariant;
  
  /** Size of badge */
  size?: BadgeSize;
  
  /** Show as a dot (no content) */
  dot?: boolean;
  
  /** Custom container style */
  style?: ViewStyle;
  
  /** Custom text style */
  textStyle?: TextStyle;
  
  /** Maximum number to display (e.g., 99+) */
  max?: number;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  dot = false,
  style,
  textStyle,
  max = 99,
}) => {
  // 🎓 LEARNING: Format numbers with max limit
  // If count is 150 and max is 99, show "99+"
  const formatContent = () => {
    if (typeof children === 'number' && children > max) {
      return `${max}+`;
    }
    return children;
  };

  // 🎓 LEARNING: Different styles for dot vs text badge
  const containerStyle = [
    styles.base,
    styles[`${variant}Container` as keyof typeof styles],
    styles[`${size}Container` as keyof typeof styles],
    dot && styles.dot,
    style,
  ].filter(Boolean) as ViewStyle[];

  const textStyleCombined = [
    styles.baseText,
    styles[`${size}Text` as keyof typeof styles],
    textStyle,
  ].filter(Boolean) as TextStyle[];

  return (
    <View style={containerStyle}>
      {!dot && (
        <Text style={textStyleCombined} numberOfLines={1}>
          {formatContent()}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // 🎓 BASE: Common styles for all badges
  base: {
    borderRadius: 100, // Super rounded = pill shape
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start', // Don't stretch
  },
  baseText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  
  // 🎓 DOT MODE: Tiny circle, no text
  dot: {
    width: 8,
    height: 8,
    padding: 0,
  },

  // 🎓 SIZE VARIANTS
  smallContainer: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 18,
    height: 18,
  },
  smallText: {
    fontSize: 10,
  },
  mediumContainer: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    minWidth: 22,
    height: 22,
  },
  mediumText: {
    fontSize: 12,
  },
  largeContainer: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 26,
    height: 26,
  },
  largeText: {
    fontSize: 14,
  },

  // 🎓 COLOR VARIANTS
  primaryContainer: {
    backgroundColor: '#007AFF',
  },
  successContainer: {
    backgroundColor: '#34C759',
  },
  warningContainer: {
    backgroundColor: '#FF9500',
  },
  dangerContainer: {
    backgroundColor: '#FF3B30',
  },
  infoContainer: {
    backgroundColor: '#5856D6',
  },
  neutralContainer: {
    backgroundColor: '#8E8E93',
  },
});

// 🎓 USAGE EXAMPLES:
// 
// Notification count:
// <Badge>5</Badge>
// <Badge variant="danger">99</Badge>
// 
// Status dot:
// <Badge dot variant="success" />  // Online
// <Badge dot variant="danger" />   // Offline
// 
// Text labels:
// <Badge variant="warning">New</Badge>
// <Badge variant="success" size="large">Premium</Badge>
// 
// Large numbers:
// <Badge max={99}>150</Badge>  // Shows "99+"
