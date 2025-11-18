import React from 'react';
import { View, StyleSheet, ViewProps, ViewStyle } from 'react-native';
import { useTheme } from '../hooks';

/**
 * Card Component - Container with elevation and rounded corners
 * Perfect for grouping related content
 * 
 * 🎓 LEARNING: Theme-aware component
 * - Automatically uses theme.surface for background
 * - Shadow color adapts to light/dark mode
 * - No manual color management needed!
 */

export type CardElevation = 'none' | 'low' | 'medium' | 'high';
export type CardPadding = 'none' | 'small' | 'medium' | 'large';

interface CardProps extends ViewProps {
  /** Children elements */
  children: React.ReactNode;
  /** Shadow/elevation level */
  elevation?: CardElevation;
  /** Internal padding */
  padding?: CardPadding;
  /** Custom container style */
  style?: ViewStyle;
  /** Background color */
  backgroundColor?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  elevation = 'medium',
  padding = 'medium',
  style,
  backgroundColor,
  ...props
}) => {
  const { theme } = useTheme(); // 🎓 Get theme colors
  
  // Use provided backgroundColor or default to theme surface
  const bgColor = backgroundColor || theme.surface;
  
  const containerStyle = [
    styles.base,
    styles[`elevation${elevation.charAt(0).toUpperCase() + elevation.slice(1)}` as keyof typeof styles],
    styles[`padding${padding.charAt(0).toUpperCase() + padding.slice(1)}` as keyof typeof styles],
    { 
      backgroundColor: bgColor,
      shadowColor: theme.cardShadow, // 🎓 Theme-aware shadow
    },
    style,
  ];

  return (
    <View style={containerStyle} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    overflow: 'hidden',
  },

  // Elevation styles
  elevationNone: {
    shadowOpacity: 0,
    elevation: 0,
  },
  elevationLow: {
    // shadowColor now comes from theme
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  elevationMedium: {
    // shadowColor now comes from theme
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  elevationHigh: {
    // shadowColor now comes from theme
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },

  // Padding styles
  paddingNone: {
    padding: 0,
  },
  paddingSmall: {
    padding: 8,
  },
  paddingMedium: {
    padding: 16,
  },
  paddingLarge: {
    padding: 24,
  },
});

// Usage examples:
// <Card elevation="low" padding="small">...</Card>
// <Card elevation="high" backgroundColor="#F9F9F9">...</Card>
