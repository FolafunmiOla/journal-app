import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * Chip Component - Removable tags and filter buttons
 * 
 * 🎓 LEARNING: What is a Chip?
 * - Small labeled element (tag, filter, category)
 * - Can be clicked/selected
 * - Can be removed (X button)
 * - Used for filters, tags, categories
 * 
 * Real-world examples:
 * - Gmail labels ("Work", "Personal")
 * - Amazon filters ("Prime", "Free Shipping")
 * - Hashtags in social media
 * - Selected items ("JavaScript", "React")
 */

export type ChipVariant = 'filled' | 'outlined';
export type ChipColor = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

interface ChipProps {
  /** Label text */
  children: string;
  
  /** Visual variant */
  variant?: ChipVariant;
  
  /** Color scheme */
  color?: ChipColor;
  
  /** Icon name (from Ionicons) */
  icon?: keyof typeof Ionicons.glyphMap;
  
  /** Show remove button? */
  removable?: boolean;
  
  /** Called when chip is clicked */
  onPress?: () => void;
  
  /** Called when remove button is clicked */
  onRemove?: () => void;
  
  /** Is chip selected/active? */
  selected?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom container style */
  style?: ViewStyle;
  
  /** Custom text style */
  textStyle?: TextStyle;
}

export const Chip: React.FC<ChipProps> = ({
  children,
  variant = 'filled',
  color = 'primary',
  icon,
  removable = false,
  onPress,
  onRemove,
  selected = false,
  disabled = false,
  style,
  textStyle,
}) => {
  // 🎓 LEARNING: Determine if chip is interactive
  const isInteractive = !!(onPress || removable);
  
  // 🎓 LEARNING: Build style array based on props
  const containerStyle: ViewStyle[] = [
    styles.base,
    variant === 'filled' && (styles[`${color}Filled` as keyof typeof styles] as ViewStyle),
    variant === 'outlined' && styles.outlined,
    variant === 'outlined' && (styles[`${color}Outlined` as keyof typeof styles] as ViewStyle),
    selected && styles.selected,
    disabled && styles.disabled,
    style,
  ].filter(Boolean) as ViewStyle[];

  const textStyleCombined: TextStyle[] = [
    styles.text,
    variant === 'filled' && styles.textFilled,
    variant === 'outlined' && (styles[`${color}TextOutlined` as keyof typeof styles] as TextStyle),
    selected && styles.textSelected,
    disabled && styles.textDisabled,
    textStyle,
  ].filter(Boolean) as TextStyle[];

  // 🎓 LEARNING: Get text color for icons
  const getIconColor = () => {
    if (disabled) return '#C7C7CC';
    if (variant === 'filled') return '#FFFFFF';
    return COLOR_MAP[color];
  };

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={disabled || !isInteractive}
      activeOpacity={isInteractive ? 0.7 : 1}
    >
      {/* 🎓 Icon (optional) */}
      {icon && (
        <Ionicons 
          name={icon} 
          size={16} 
          color={getIconColor()} 
          style={styles.icon}
        />
      )}
      
      {/* 🎓 Label text */}
      <Text style={textStyleCombined} numberOfLines={1}>
        {children}
      </Text>
      
      {/* 🎓 Remove button (optional) */}
      {removable && (
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation(); // Don't trigger chip onPress
            onRemove?.();
          }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.removeButton}
        >
          <Ionicons 
            name="close-circle" 
            size={16} 
            color={getIconColor()} 
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

// 🎓 LEARNING: Color mapping
const COLOR_MAP = {
  primary: '#007AFF',
  success: '#34C759',
  warning: '#FF9500',
  danger: '#FF3B30',
  neutral: '#8E8E93',
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  icon: {
    marginRight: 4,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
  removeButton: {
    marginLeft: 4,
  },

  // 🎓 FILLED VARIANTS
  primaryFilled: {
    backgroundColor: '#007AFF',
  },
  successFilled: {
    backgroundColor: '#34C759',
  },
  warningFilled: {
    backgroundColor: '#FF9500',
  },
  dangerFilled: {
    backgroundColor: '#FF3B30',
  },
  neutralFilled: {
    backgroundColor: '#8E8E93',
  },
  textFilled: {
    color: '#FFFFFF',
  },

  // 🎓 OUTLINED VARIANTS
  outlined: {
    backgroundColor: 'transparent',
  },
  primaryOutlined: {
    borderColor: '#007AFF',
  },
  successOutlined: {
    borderColor: '#34C759',
  },
  warningOutlined: {
    borderColor: '#FF9500',
  },
  dangerOutlined: {
    borderColor: '#FF3B30',
  },
  neutralOutlined: {
    borderColor: '#8E8E93',
  },
  primaryTextOutlined: {
    color: '#007AFF',
  },
  successTextOutlined: {
    color: '#34C759',
  },
  warningTextOutlined: {
    color: '#FF9500',
  },
  dangerTextOutlined: {
    color: '#FF3B30',
  },
  neutralTextOutlined: {
    color: '#8E8E93',
  },

  // 🎓 STATES
  selected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  textSelected: {
    color: '#FFFFFF',
  },
  disabled: {
    opacity: 0.5,
  },
  textDisabled: {
    color: '#C7C7CC',
  },
});

// 🎓 USAGE EXAMPLES:
// 
// Basic tag:
// <Chip>Design</Chip>
// <Chip color="success">Active</Chip>
// 
// With icon:
// <Chip icon="star" color="warning">Featured</Chip>
// 
// Removable:
// <Chip removable onRemove={() => removeTag('design')}>Design</Chip>
// 
// Interactive filter:
// <Chip onPress={() => toggleFilter('react')} selected={isSelected}>
//   React
// </Chip>
// 
// Outlined variant:
// <Chip variant="outlined" color="primary">JavaScript</Chip>
