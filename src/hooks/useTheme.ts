import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

/**
 * useTheme Hook - Easy theme access in any component
 * 
 * 🎓 LEARNING: Custom Hook Pattern
 * 
 * Without this hook:
 * const context = useContext(ThemeContext);
 * if (!context) throw new Error('...');
 * const { theme, toggleTheme } = context;
 * 
 * With this hook:
 * const { theme, toggleTheme } = useTheme(); ✨
 * 
 * Benefits:
 * - Cleaner code
 * - Type safety
 * - Error handling built-in
 * - Consistent usage across app
 */

export const useTheme = () => {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  
  return context;
};
