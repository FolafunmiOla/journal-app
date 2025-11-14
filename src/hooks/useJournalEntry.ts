import { useState, useCallback } from 'react';
import { JournalEntry, Mood } from '../types';
import { StorageService } from '../utils/storage';

/**
 * Custom hook for managing journal entry operations
 * Provides CRUD operations and validation for journal entries
 */
export function useJournalEntry() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createEntry = useCallback(async (
    title: string,
    content: string,
    mood: Mood
  ): Promise<JournalEntry | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Validation
      if (!title.trim()) {
        throw new Error('Title is required');
      }
      if (!content.trim()) {
        throw new Error('Content is required');
      }

      const newEntry: JournalEntry = {
        id: Date.now().toString(), // Simple ID generation
        title: title.trim(),
        content: content.trim(),
        mood,
        date: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await StorageService.saveEntry(newEntry);
      return newEntry;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create entry';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateEntry = useCallback(async (
    id: string,
    updates: Partial<Pick<JournalEntry, 'title' | 'content' | 'mood'>>
  ): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const entries = await StorageService.getEntries();
      const entryIndex = entries.findIndex(entry => entry.id === id);
      
      if (entryIndex === -1) {
        throw new Error('Entry not found');
      }

      const updatedEntry: JournalEntry = {
        ...entries[entryIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      entries[entryIndex] = updatedEntry;
      await StorageService.saveAllEntries(entries);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update entry';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteEntry = useCallback(async (id: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const entries = await StorageService.getEntries();
      const filteredEntries = entries.filter(entry => entry.id !== id);
      
      if (filteredEntries.length === entries.length) {
        throw new Error('Entry not found');
      }

      await StorageService.saveAllEntries(filteredEntries);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete entry';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    createEntry,
    updateEntry,
    deleteEntry,
    isLoading,
    error,
    clearError: () => setError(null),
  };
}

// Usage example:
// const { createEntry, isLoading, error } = useJournalEntry();
// const success = await createEntry('My Day', 'Today was great!', 'happy');