
export type ThemeMode = 'light' | 'dark';

export interface Theme {
  // Background colors
  background: string;
  surface: string;
  surfaceElevated: string; // Raised cards in dark mode
  
  // Brand colors
  primary: string;
  primaryLight: string;
  primaryDark: string;
  
  // Text colors
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string; // For text on colored backgrounds
  
  // Border & divider
  border: string;
  borderLight: string;
  
  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;
  
  // Component-specific
  cardShadow: string;
  inputBackground: string;
  placeholderText: string;
  
  // Special states
  overlay: string; // Modal backdrop
  disabled: string;
  
  // Skeleton loading
  skeletonBase: string;
  skeletonHighlight: string;
}

/**
 * 🎓 LEARNING: Light Theme Colors
 * 
 * Characteristics:
 * - White/light backgrounds
 * - Dark text for contrast
 * - Subtle shadows
 * - iOS/Material Design inspired
 */
export const lightTheme: Theme = {
  // Backgrounds (light grays)
  background: '#F2F2F7',        // iOS light gray background
  surface: '#FFFFFF',           // Pure white cards
  surfaceElevated: '#FFFFFF',   // Same as surface in light mode
  
  // Brand (iOS blue)
  primary: '#007AFF',
  primaryLight: '#5AC8FA',
  primaryDark: '#0051D5',
  
  // Text (dark on light)
  text: '#000000',
  textSecondary: '#3C3C43',     // 60% opacity black
  textTertiary: '#8E8E93',      // Subtle gray
  textInverse: '#FFFFFF',       // White text on blue buttons
  
  // Borders
  border: '#C6C6C8',
  borderLight: '#E5E5EA',
  
  // Status
  success: '#34C759',           // iOS green
  warning: '#FF9500',           // iOS orange
  error: '#FF3B30',             // iOS red
  info: '#5AC8FA',              // iOS light blue
  
  // Components
  cardShadow: 'rgba(0, 0, 0, 0.1)',
  inputBackground: '#FFFFFF',
  placeholderText: '#8E8E93',
  
  // States
  overlay: 'rgba(0, 0, 0, 0.5)',
  disabled: '#D1D1D6',
  
  // Skeleton
  skeletonBase: '#E1E1E6',
  skeletonHighlight: '#F2F2F7',
};

/**
 * 🎓 LEARNING: Dark Theme Colors
 * 
 * Characteristics:
 * - Dark backgrounds (#000 or near-black)
 * - Light text for contrast
 * - Elevated surfaces are LIGHTER (opposite of light mode)
 * - Reduced saturation in colors (easier on eyes)
 * - Deeper shadows
 */
export const darkTheme: Theme = {
  // Backgrounds (dark grays/blacks)
  background: '#000000',        // Pure black (OLED-friendly)
  surface: '#1C1C1E',           // iOS dark gray
  surfaceElevated: '#2C2C2E',   // Lighter for elevated cards
  
  // Brand (slightly desaturated for dark mode)
  primary: '#0A84FF',           // iOS dark mode blue
  primaryLight: '#64D2FF',
  primaryDark: '#0051D5',
  
  // Text (light on dark)
  text: '#FFFFFF',
  textSecondary: '#EBEBF5',     // 60% opacity white
  textTertiary: '#8E8E93',      // Same gray works in both modes
  textInverse: '#000000',       // Black text on light backgrounds
  
  // Borders (lighter than background)
  border: '#38383A',
  borderLight: '#2C2C2E',
  
  // Status (desaturated for dark mode)
  success: '#30D158',           // iOS dark green
  warning: '#FF9F0A',           // iOS dark orange
  error: '#FF453A',             // iOS dark red
  info: '#64D2FF',              // iOS dark light blue
  
  // Components
  cardShadow: 'rgba(0, 0, 0, 0.5)', // Deeper shadow
  inputBackground: '#1C1C1E',
  placeholderText: '#8E8E93',
  
  // States
  overlay: 'rgba(0, 0, 0, 0.7)', // Darker overlay
  disabled: '#3A3A3C',
  
  // Skeleton (lighter in dark mode)
  skeletonBase: '#2C2C2E',
  skeletonHighlight: '#3A3A3C',
};

/**
 * 🎓 LEARNING: Helper function to get theme
 * 
 * Usage:
 * const theme = getTheme('dark');
 * backgroundColor: theme.background
 */
export const getTheme = (mode: ThemeMode): Theme => {
  return mode === 'light' ? lightTheme : darkTheme;
};
