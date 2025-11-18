import { StatusBar } from 'expo-status-bar';
import { JournalProvider } from './src/context/JournalContext';
import { ThemeProvider } from './src/context/ThemeContext';
import AppNavigation from './src/components/Navigation';

export default function App() {
  return (
    <ThemeProvider>
      <JournalProvider>
        <AppNavigation />
        <StatusBar style="auto" />
      </JournalProvider>
    </ThemeProvider>
  );
}
