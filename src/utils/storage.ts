import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry } from '../types';

const STORAGE_KEY = '@journal_entries';

export const StorageService = {
  async saveEntries(entries: JournalEntry[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(entries);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving entries:', error);
      throw error;
    }
  },

  async loadEntries(): Promise<JournalEntry[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        const entries = JSON.parse(jsonValue);
        // Convert date strings back to Date objects
        return entries.map((entry: any) => ({
          ...entry,
          date: new Date(entry.date)
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading entries:', error);
      return [];
    }
  },

  async clearEntries(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing entries:', error);
      throw error;
    }
  }
};