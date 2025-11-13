export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: Date;
  mood?: 'happy' | 'sad' | 'neutral' | 'excited' | 'stressed';
}

export interface JournalContextType {
  entries: JournalEntry[];
  addEntry: (entry: Omit<JournalEntry, 'id' | 'date'>) => void;
  updateEntry: (id: string, entry: Partial<JournalEntry>) => void;
  deleteEntry: (id: string) => void;
  getEntry: (id: string) => JournalEntry | undefined;
}