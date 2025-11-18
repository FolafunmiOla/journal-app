import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme, ThemeMode, getTheme } from '../utils/theme';

/**
 * Theme Context - Global theme state management
 * 
 * 🎓 LEARNING: Why use Context for themes?
 * - EVERY component needs theme colors
 * - Passing theme as props through 10+ levels = nightmare
 * - Context = global state accessible anywhere
 * - Changes propagate to entire app instantly
 * 
 * Pattern:
 * 1. Create Context (this file)
 * 2. Wrap app in Provider (App.tsx)
 * 3. Use hook to access (useTheme)
 */

interface ThemeContextValue {
  /** Current theme mode ('light' or 'dark') */
  mode: ThemeMode;
  
  /** Current theme colors */
  theme: Theme;
  
  /** Toggle between light/dark */
  toggleTheme: () => void;
  
  /** Set specific theme mode */
  setThemeMode: (mode: ThemeMode) => void;
  
  /** Whether theme is loading from storage */
  isLoading: boolean;
}

// 🎓 LEARNING: Create context with undefined default
// We'll provide real value in the Provider below
export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_STORAGE_KEY = '@journal_theme_mode';

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * 🎓 LEARNING: ThemeProvider Component
 * 
 * Responsibilities:
 * 1. Load saved theme from AsyncStorage
 * 2. Provide current theme to all children
 * 3. Handle theme toggling
 * 4. Save theme preference
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [isLoading, setIsLoading] = useState(true);
  
  // 🎓 LEARNING: Load saved theme on mount
  useEffect(() => {
    loadTheme();
  }, []);
  
  const loadTheme = async () => {
    try {
      const savedMode = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedMode === 'light' || savedMode === 'dark') {
        setMode(savedMode);
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  /**
   * 🎓 LEARNING: Save theme to storage
   * 
   * Why AsyncStorage?
   * - Persists across app restarts
   * - User's preference remembered
   * - Works on mobile & web
   */
  const saveTheme = async (newMode: ThemeMode) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newMode);
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  };
  
  /**
   * 🎓 LEARNING: Toggle function
   * 
   * Called when user taps dark mode switch
   * Updates state AND saves to storage
   */
  const toggleTheme = () => {
    const newMode: ThemeMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    saveTheme(newMode);
  };
  
  const setThemeMode = (newMode: ThemeMode) => {
    setMode(newMode);
    saveTheme(newMode);
  };
  
  // 🎓 LEARNING: Get actual theme colors based on mode
  const theme = getTheme(mode);
  
  // 🎓 LEARNING: Context value - what children can access
  const value: ThemeContextValue = {
    mode,
    theme,
    toggleTheme,
    setThemeMode,
    isLoading,
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
