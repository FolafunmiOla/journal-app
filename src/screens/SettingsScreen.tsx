import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { JournalContext } from '../context/JournalContext';
import { useTheme } from '../hooks';
import { StorageService } from '../utils/storage';
import { getAppVersion } from '../utils/version';
import { AnalyticsDashboard } from '../components';

const SettingsScreen: React.FC = () => {
  const { entries } = useContext(JournalContext);
  const { theme, mode, toggleTheme } = useTheme(); // 🎓 LEARNING: Get theme controls!

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Entries',
      'Are you sure you want to delete all journal entries? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            await StorageService.clearEntries();
            Alert.alert('Success', 'All entries have been deleted.');
            // Note: In a real app, you'd want to reload the context here
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* 🎓 LEARNING: Analytics Dashboard Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Your Analytics</Text>
        <AnalyticsDashboard />
      </View>

      {/* 🎓 LEARNING: Theme Section with Toggle */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Appearance</Text>
        <View style={[styles.card, { backgroundColor: theme.surface, shadowColor: theme.cardShadow }]}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons 
                name={mode === 'dark' ? 'moon' : 'sunny'} 
                size={24} 
                color={theme.primary} 
              />
              <View style={styles.settingTextContainer}>
                <Text style={[styles.settingLabel, { color: theme.text }]}>Dark Mode</Text>
                <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                  {mode === 'dark' ? 'Enabled - Easy on the eyes' : 'Disabled - Bright and clear'}
                </Text>
              </View>
            </View>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.disabled, true: theme.primaryLight }}
              thumbColor={mode === 'dark' ? theme.primary : '#f4f3f4'}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Statistics</Text>
        <View style={[styles.card, { backgroundColor: theme.surface, shadowColor: theme.cardShadow }]}>
          <View style={styles.statRow}>
            <Ionicons name="book" size={24} color={theme.primary} />
            <Text style={[styles.statLabel, { color: theme.text }]}>Total Entries</Text>
            <Text style={[styles.statValue, { color: theme.primary }]}>{entries.length}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Data Management</Text>
        <TouchableOpacity 
          style={[styles.dangerCard, { backgroundColor: theme.surface, shadowColor: theme.cardShadow }]} 
          onPress={handleClearAll}
        >
          <Ionicons name="trash-outline" size={24} color={theme.error} />
          <Text style={[styles.dangerText, { color: theme.error }]}>Clear All Entries</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>About</Text>
        <View style={[styles.card, { backgroundColor: theme.surface, shadowColor: theme.cardShadow }]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: theme.text }]}>App Name</Text>
            <Text style={[styles.infoValue, { color: theme.textSecondary }]}>Personal Journal</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.borderLight }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: theme.text }]}>Version</Text>
            <Text style={[styles.infoValue, { color: theme.textSecondary }]}>
              {getAppVersion()}
            </Text>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.borderLight }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: theme.text }]}>Built with</Text>
            <Text style={[styles.infoValue, { color: theme.textSecondary }]}>Expo & React Native</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
          Your journal entries are stored locally on your device.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor moved to inline style with theme
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    // color moved to inline style with theme
    marginBottom: 12,
  },
  card: {
    // backgroundColor moved to inline style with theme
    borderRadius: 12,
    padding: 16,
    // shadowColor moved to inline style with theme
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  // 🎓 LEARNING: New setting row styles for theme toggle
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    // color moved to inline style with theme
  },
  settingDescription: {
    fontSize: 14,
    // color moved to inline style with theme
    marginTop: 2,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statLabel: {
    flex: 1,
    fontSize: 16,
    // color moved to inline style with theme
    marginLeft: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '600',
    // color moved to inline style with theme
  },
  dangerCard: {
    // backgroundColor moved to inline style with theme
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    // shadowColor moved to inline style with theme
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dangerText: {
    fontSize: 16,
    // color moved to inline style with theme
    marginLeft: 12,
    fontWeight: '500',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 16,
    // color moved to inline style with theme
  },
  infoValue: {
    fontSize: 16,
    // color moved to inline style with theme
  },
  divider: {
    height: 1,
    // backgroundColor moved to inline style with theme
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    // color moved to inline style with theme
    textAlign: 'center',
  },
});

export default SettingsScreen;