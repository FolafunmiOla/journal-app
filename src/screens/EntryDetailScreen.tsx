import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { JournalContext } from '../context/JournalContext';
import { useTheme } from '../hooks';
import { RootStackParamList } from '../components/Navigation';

type EntryDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'EntryDetail'>;
type EntryDetailScreenRouteProp = RouteProp<RootStackParamList, 'EntryDetail'>;

const EntryDetailScreen: React.FC = () => {
  const navigation = useNavigation<EntryDetailScreenNavigationProp>();
  const route = useRoute<EntryDetailScreenRouteProp>();
  const { getEntry } = useContext(JournalContext);
  const { theme } = useTheme();

  const entry = getEntry(route.params.entryId);

  if (!entry) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.textSecondary }]}>Entry not found</Text>
      </View>
    );
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getMoodEmoji = (mood?: string) => {
    switch (mood) {
      case 'happy': return '😊';
      case 'sad': return '😢';
      case 'excited': return '🤩';
      case 'stressed': return '😰';
      default: return '😐';
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.content, { backgroundColor: theme.surface, shadowColor: theme.cardShadow }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>{entry.title}</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('AddEntry', { entryId: entry.id })}
            style={styles.editButton}
          >
            <Ionicons name="pencil" size={20} color={theme.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.metaContainer}>
          <Text style={[styles.date, { color: theme.textSecondary }]}>{formatDate(entry.date)}</Text>
          {entry.mood && (
            <View style={[styles.moodBadge, { backgroundColor: theme.background }]}>
              <Text style={styles.moodEmoji}>{getMoodEmoji(entry.mood)}</Text>
              <Text style={[styles.moodText, { color: theme.text }]}>{entry.mood}</Text>
            </View>
          )}
        </View>

        <View style={[styles.divider, { backgroundColor: theme.borderLight }]} />

        <Text style={[styles.contentText, { color: theme.text }]}>{entry.content}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor moved to inline style with theme
  },
  content: {
    padding: 20,
    // backgroundColor moved to inline style with theme
    margin: 16,
    borderRadius: 12,
    // shadowColor moved to inline style with theme
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    // color moved to inline style with theme
    flex: 1,
    marginRight: 12,
  },
  editButton: {
    padding: 8,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  date: {
    fontSize: 14,
    // color moved to inline style with theme
  },
  moodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor moved to inline style with theme
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  moodEmoji: {
    fontSize: 18,
    marginRight: 6,
  },
  moodText: {
    fontSize: 14,
    // color moved to inline style with theme
    textTransform: 'capitalize',
  },
  divider: {
    height: 1,
    // backgroundColor moved to inline style with theme
    marginBottom: 20,
  },
  contentText: {
    fontSize: 18,
    lineHeight: 28,
    // color moved to inline style with theme
  },
  errorText: {
    fontSize: 18,
    // color moved to inline style with theme
    textAlign: 'center',
    marginTop: 40,
  },
});

export default EntryDetailScreen;