import React, { useContext } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Ionicons } from '@expo/vector-icons';
import { JournalContext } from '../context/JournalContext';
import { useTheme } from '../hooks';
import {
  calculateStreak,
  calculateTotalWords,
  getMostCommonMood,
  getAverageEntryLength,
  getMostActiveDay,
  getMoodDistribution,
} from '../utils/analytics';
import { Card } from './Card';

/**
 * Analytics Dashboard - Show journal statistics and insights
 * 
 * 🎓 LEARNING: Data Visualization Component
 * - Uses react-native-chart-kit for charts
 * - Calculates real-time stats from entries
 * - Responsive layout with ScrollView
 * - Theme-aware colors
 */

const MOOD_EMOJIS: { [key: string]: string } = {
  happy: '😊',
  sad: '😢',
  neutral: '😐',
  excited: '🤩',
  stressed: '😰',
};

const MOOD_COLORS: { [key: string]: string } = {
  happy: '#34C759',    // Green
  sad: '#5AC8FA',      // Blue
  excited: '#FF9500',  // Orange
  stressed: '#FF3B30', // Red
  neutral: '#8E8E93',  // Gray
};

export const AnalyticsDashboard: React.FC = () => {
  const { entries } = useContext(JournalContext);
  const { theme, mode } = useTheme();

  // Calculate all stats
  const streak = calculateStreak(entries);
  const totalWords = calculateTotalWords(entries);
  const avgLength = getAverageEntryLength(entries);
  const mostCommonMood = getMostCommonMood(entries);
  const mostActiveDay = getMostActiveDay(entries);
  const moodDistribution = getMoodDistribution(entries);

  const screenWidth = Dimensions.get('window').width;

  // Prepare mood distribution data for simple display
  const moodStats = Object.entries(moodDistribution)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 3); // Top 3 moods

  if (entries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="bar-chart-outline" size={64} color={theme.border} />
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          Start writing to see your analytics!
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* 🎓 LEARNING: Stats Grid */}
      <View style={styles.statsGrid}>
        {/* Total Entries */}
        <Card elevation="medium" padding="medium" style={styles.statCard}>
          <Ionicons name="book" size={28} color={theme.primary} />
          <Text style={[styles.statValue, { color: theme.text }]}>{entries.length}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Total Entries</Text>
        </Card>

        {/* Writing Streak */}
        <Card elevation="medium" padding="medium" style={styles.statCard}>
          <Ionicons name="flame" size={28} color={MOOD_COLORS.excited} />
          <Text style={[styles.statValue, { color: theme.text }]}>{streak}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Day Streak</Text>
        </Card>

        {/* Total Words */}
        <Card elevation="medium" padding="medium" style={styles.statCard}>
          <Ionicons name="text" size={28} color={MOOD_COLORS.happy} />
          <Text style={[styles.statValue, { color: theme.text }]}>{totalWords.toLocaleString()}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Words Written</Text>
        </Card>

        {/* Average Length */}
        <Card elevation="medium" padding="medium" style={styles.statCard}>
          <Ionicons name="analytics" size={28} color={MOOD_COLORS.sad} />
          <Text style={[styles.statValue, { color: theme.text }]}>{avgLength}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Avg Words/Entry</Text>
        </Card>
      </View>

      {/* 🎓 LEARNING: Insights Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Insights</Text>

        {/* Most Common Mood */}
        {mostCommonMood && (
          <Card elevation="medium" padding="medium" style={styles.insightCard}>
            <View style={styles.insightRow}>
              <View style={styles.insightLeft}>
                <Text style={styles.insightEmoji}>{MOOD_EMOJIS[mostCommonMood]}</Text>
                <View>
                  <Text style={[styles.insightTitle, { color: theme.text }]}>Most Common Mood</Text>
                  <Text style={[styles.insightSubtitle, { color: theme.textSecondary }]}>
                    You feel {mostCommonMood} most often
                  </Text>
                </View>
              </View>
              <Text style={[styles.insightPercentage, { color: MOOD_COLORS[mostCommonMood] }]}>
                {moodDistribution[mostCommonMood]?.percentage}%
              </Text>
            </View>
          </Card>
        )}

        {/* Most Active Day */}
        {mostActiveDay && (
          <Card elevation="medium" padding="medium" style={styles.insightCard}>
            <View style={styles.insightRow}>
              <View style={styles.insightLeft}>
                <Ionicons name="calendar" size={32} color={theme.primary} />
                <View style={{ marginLeft: 12 }}>
                  <Text style={[styles.insightTitle, { color: theme.text }]}>Most Active Day</Text>
                  <Text style={[styles.insightSubtitle, { color: theme.textSecondary }]}>
                    You write most on {mostActiveDay}s
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        )}
      </View>

      {/* 🎓 LEARNING: Mood Distribution */}
      {moodStats.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Mood Distribution</Text>
          <Card elevation="medium" padding="medium">
            {moodStats.map(([mood, data], index) => (
              <View key={mood}>
                <View style={styles.moodRow}>
                  <View style={styles.moodLeft}>
                    <Text style={styles.moodEmoji}>{MOOD_EMOJIS[mood]}</Text>
                    <Text style={[styles.moodName, { color: theme.text }]}>
                      {mood.charAt(0).toUpperCase() + mood.slice(1)}
                    </Text>
                  </View>
                  <Text style={[styles.moodCount, { color: theme.textSecondary }]}>
                    {data.count} entries ({data.percentage}%)
                  </Text>
                </View>
                {index < moodStats.length - 1 && (
                  <View style={[styles.divider, { backgroundColor: theme.borderLight }]} />
                )}
              </View>
            ))}
          </Card>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    gap: 8,
  },
  statCard: {
    flex: 1,
    minWidth: '47%',
    alignItems: 'center',
    paddingVertical: 20,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  insightCard: {
    marginBottom: 12,
  },
  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  insightLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  insightEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  insightSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  insightPercentage: {
    fontSize: 24,
    fontWeight: '700',
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  moodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  moodName: {
    fontSize: 16,
    fontWeight: '500',
  },
  moodCount: {
    fontSize: 14,
  },
  divider: {
    height: 1,
  },
});
