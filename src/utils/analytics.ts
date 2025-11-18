import { JournalEntry } from '../types';

/**
 * Analytics Utilities - Calculate stats and insights from journal entries
 * 
 * 🎓 LEARNING: Data Analytics Basics
 * - Transform raw data into meaningful insights
 * - Aggregations: count, sum, average, group by
 * - Date calculations: streaks, ranges, comparisons
 * - Percentages and distributions
 */

/**
 * 🎓 LEARNING: Calculate Writing Streak
 * 
 * A "streak" is consecutive days with entries.
 * Algorithm:
 * 1. Sort entries by date (newest first)
 * 2. Check if each day follows the previous
 * 3. Break when gap > 1 day
 * 4. Return count
 */
export const calculateStreak = (entries: JournalEntry[]): number => {
  if (entries.length === 0) return 0;

  // Sort by date descending
  const sorted = [...entries].sort((a, b) => b.date.getTime() - a.date.getTime());
  
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const entry of sorted) {
    const entryDate = new Date(entry.date);
    entryDate.setHours(0, 0, 0, 0);
    
    const daysDiff = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
    
    // If entry is today or yesterday, continue streak
    if (daysDiff === streak) {
      streak++;
    } else if (daysDiff > streak) {
      // Gap in streak, stop counting
      break;
    }
  }

  return streak;
};

/**
 * 🎓 LEARNING: Count Total Words
 * 
 * Split content by spaces, count non-empty strings
 */
export const calculateTotalWords = (entries: JournalEntry[]): number => {
  return entries.reduce((total, entry) => {
    const words = entry.content.trim().split(/\s+/).filter(word => word.length > 0);
    return total + words.length;
  }, 0);
};

/**
 * 🎓 LEARNING: Find Most Common Mood
 * 
 * Algorithm:
 * 1. Count each mood occurrence
 * 2. Find mood with highest count
 * 3. Return mood and percentage
 */
export const getMoodDistribution = (entries: JournalEntry[]): {
  [key: string]: { count: number; percentage: number };
} => {
  const moodCounts: { [key: string]: number } = {};
  
  // Count each mood
  entries.forEach(entry => {
    if (entry.mood) {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    }
  });

  // Calculate percentages
  const total = entries.length;
  const distribution: { [key: string]: { count: number; percentage: number } } = {};
  
  Object.entries(moodCounts).forEach(([mood, count]) => {
    distribution[mood] = {
      count,
      percentage: Math.round((count / total) * 100),
    };
  });

  return distribution;
};

/**
 * 🎓 LEARNING: Get Most Common Mood
 */
export const getMostCommonMood = (entries: JournalEntry[]): string | null => {
  const distribution = getMoodDistribution(entries);
  
  let maxMood: string | null = null;
  let maxCount = 0;

  Object.entries(distribution).forEach(([mood, data]) => {
    if (data.count > maxCount) {
      maxCount = data.count;
      maxMood = mood;
    }
  });

  return maxMood;
};

/**
 * 🎓 LEARNING: Get Mood Trend Data
 * 
 * Returns mood counts for last N days for charting
 * Format: { date: 'Mon', happy: 2, sad: 1, ... }
 */
export const getMoodTrendData = (entries: JournalEntry[], days: number = 7): {
  labels: string[];
  datasets: { [mood: string]: number[] };
} => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Create array of last N days
  const dateLabels: string[] = [];
  const dateKeys: string[] = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dateKeys.push(date.toDateString());
    
    // Short label (Mon, Tue, etc)
    const label = date.toLocaleDateString('en-US', { weekday: 'short' });
    dateLabels.push(label);
  }

  // Group entries by date and mood
  const moodsByDate: { [date: string]: { [mood: string]: number } } = {};
  
  entries.forEach(entry => {
    const entryDate = new Date(entry.date);
    entryDate.setHours(0, 0, 0, 0);
    const dateKey = entryDate.toDateString();
    
    if (dateKeys.includes(dateKey) && entry.mood) {
      if (!moodsByDate[dateKey]) {
        moodsByDate[dateKey] = {};
      }
      moodsByDate[dateKey][entry.mood] = (moodsByDate[dateKey][entry.mood] || 0) + 1;
    }
  });

  // Organize data for each mood
  const moods = ['happy', 'sad', 'excited', 'stressed', 'neutral'];
  const datasets: { [mood: string]: number[] } = {};

  moods.forEach(mood => {
    datasets[mood] = dateKeys.map(dateKey => {
      return moodsByDate[dateKey]?.[mood] || 0;
    });
  });

  return { labels: dateLabels, datasets };
};

/**
 * 🎓 LEARNING: Get Average Entry Length
 */
export const getAverageEntryLength = (entries: JournalEntry[]): number => {
  if (entries.length === 0) return 0;
  
  const totalWords = calculateTotalWords(entries);
  return Math.round(totalWords / entries.length);
};

/**
 * 🎓 LEARNING: Get Entries Per Day of Week
 * 
 * Find which day user writes most
 */
export const getEntriesByDayOfWeek = (entries: JournalEntry[]): {
  [day: string]: number;
} => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const counts: { [day: string]: number } = {};
  
  days.forEach(day => counts[day] = 0);

  entries.forEach(entry => {
    const dayOfWeek = new Date(entry.date).getDay();
    counts[days[dayOfWeek]]++;
  });

  return counts;
};

/**
 * 🎓 LEARNING: Get Most Active Day
 */
export const getMostActiveDay = (entries: JournalEntry[]): string | null => {
  const dayData = getEntriesByDayOfWeek(entries);
  
  let maxDay: string | null = null;
  let maxCount = 0;

  Object.entries(dayData).forEach(([day, count]) => {
    if (count > maxCount) {
      maxCount = count;
      maxDay = day;
    }
  });

  return maxDay;
};
