import { StatusBar } from 'expo-status-bar';
import { JournalProvider } from './src/context/JournalContext';
import AppNavigation from './src/components/Navigation';

export default function App() {
  return (
    <JournalProvider>
      <AppNavigation />
      <StatusBar style="auto" />
    </JournalProvider>
  );
}
