import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { JournalEntry, JournalContextType } from '../types';
import { StorageService } from '../utils/storage';

export const JournalContext = createContext<JournalContextType>({
  entries: [],
  addEntry: () => {},
  updateEntry: () => {},
  deleteEntry: () => {},
  getEntry: () => undefined,
});

interface JournalProviderProps {
  children: ReactNode;
}

export const JournalProvider: React.FC<JournalProviderProps> = ({ children }) => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const loadedEntries = await StorageService.loadEntries();
      setEntries(loadedEntries);
    } catch (error) {
      console.error('Failed to load entries:', error);
    }
  };

  const saveEntries = async (newEntries: JournalEntry[]) => {
    try {
      await StorageService.saveEntries(newEntries);
      setEntries(newEntries);
    } catch (error) {
      console.error('Failed to save entries:', error);
    }
  };

  const addEntry = (entryData: Omit<JournalEntry, 'id' | 'date'>) => {
    const newEntry: JournalEntry = {
      ...entryData,
      id: Date.now().toString(),
      date: new Date(),
    };
    const newEntries = [...entries, newEntry];
    saveEntries(newEntries);
  };

  const updateEntry = (id: string, entryData: Partial<JournalEntry>) => {
    const newEntries = entries.map(entry =>
      entry.id === id ? { ...entry, ...entryData } : entry
    );
    saveEntries(newEntries);
  };

  const deleteEntry = (id: string) => {
    const newEntries = entries.filter(entry => entry.id !== id);
    saveEntries(newEntries);
  };

  const getEntry = (id: string) => {
    return entries.find(entry => entry.id === id);
  };

  const contextValue: JournalContextType = {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntry,
  };

  return (
    <JournalContext.Provider value={contextValue}>
      {children}
    </JournalContext.Provider>
  );
};