import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, ImageSourcePropType } from 'react-native';

/**
 * Avatar Component - User profile images with fallbacks
 * 
 * 🎓 LEARNING: What is an Avatar?
 * - Shows user profile picture
 * - Falls back to initials if no image
 * - Can show online/offline status
 * - Different sizes for different contexts
 * 
 * Real-world examples:
 * - Slack profile pictures
 * - Twitter avatars
 * - Chat app user icons
 */

export type AvatarSize = 'small' | 'medium' | 'large' | 'xlarge';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

interface AvatarProps {
  /** Image source (URL or require()) */
  source?: ImageSourcePropType;
  
  /** Initials to show if no image (e.g., "JD") */
  initials?: string;
  
  /** Size of avatar */
  size?: AvatarSize;
  
  /** Online status indicator */
  status?: AvatarStatus;
  
  /** Background color for initials */
  backgroundColor?: string;
  
  /** Custom container style */
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  initials,
  size = 'medium',
  status,
  backgroundColor = '#007AFF',
  style,
}) => {
  // 🎓 LEARNING: Get size dimensions
  const sizeValue = SIZE_MAP[size];
  
  const containerStyle = [
    styles.container,
    { width: sizeValue, height: sizeValue, borderRadius: sizeValue / 2 },
    !source && { backgroundColor },
    style,
  ];

  // 🎓 LEARNING: Status dot color
  const statusColor = status ? STATUS_COLORS[status] : undefined;

  return (
    <View style={styles.wrapper}>
      <View style={containerStyle}>
        {source ? (
          // 🎓 Show image if provided
          <Image 
            source={source} 
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          // 🎓 Show initials as fallback
          <Text style={[styles.initials, { fontSize: sizeValue / 2.5 }]}>
            {initials?.substring(0, 2).toUpperCase() || '?'}
          </Text>
        )}
      </View>
      
      {/* 🎓 LEARNING: Status indicator dot */}
      {status && (
        <View 
          style={[
            styles.statusDot,
            { 
              backgroundColor: statusColor,
              width: sizeValue / 3.5,
              height: sizeValue / 3.5,
              borderRadius: sizeValue / 7,
              right: sizeValue * 0.05,
              bottom: sizeValue * 0.05,
            }
          ]} 
        />
      )}
    </View>
  );
};

// 🎓 LEARNING: Size mapping (in pixels)
const SIZE_MAP = {
  small: 32,
  medium: 48,
  large: 64,
  xlarge: 96,
};

// 🎓 LEARNING: Status color mapping
const STATUS_COLORS = {
  online: '#34C759',  // Green
  offline: '#8E8E93', // Gray
  busy: '#FF3B30',    // Red
  away: '#FF9500',    // Orange
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  initials: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  statusDot: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});

// 🎓 USAGE EXAMPLES:
// 
// With image:
// <Avatar source={{ uri: 'https://...' }} size="large" />
// 
// With initials:
// <Avatar initials="JD" size="medium" />
// 
// With status:
// <Avatar initials="AB" status="online" />
// <Avatar source={image} status="busy" size="xlarge" />
// 
// Custom color:
// <Avatar initials="XY" backgroundColor="#FF3B30" />
