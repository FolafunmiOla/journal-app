import React, { useContext, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { JournalContext } from '../context/JournalContext';
import { JournalEntry } from '../types';
import { RootStackParamList } from '../components/Navigation';
import { useDebounce, useLocalStorage } from '../hooks';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { entries, deleteEntry } = useContext(JournalContext);
  
  // 🚀 Using our custom hooks for search!
  const [searchTerm, setSearchTerm] = useState('');
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>('recentSearches', []);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Filter entries based on debounced search term
  const filteredEntries = useMemo(() => {
    if (!debouncedSearchTerm.trim()) {
      return entries;
    }

    const term = debouncedSearchTerm.toLowerCase();
    return entries.filter(entry => 
      entry.title.toLowerCase().includes(term) ||
      entry.content.toLowerCase().includes(term) ||
      entry.mood?.toLowerCase().includes(term)
    );
  }, [entries, debouncedSearchTerm]);

  // Save search term when user actually searches
  React.useEffect(() => {
    if (debouncedSearchTerm.trim() && !recentSearches.includes(debouncedSearchTerm)) {
      setRecentSearches(prev => [debouncedSearchTerm, ...prev.slice(0, 4)]); // Keep only 5 recent searches
    }
  }, [debouncedSearchTerm, recentSearches, setRecentSearches]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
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

  const handleDeleteEntry = (id: string) => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this journal entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteEntry(id) },
      ]
    );
  };

  const renderEntry = ({ item }: { item: JournalEntry }) => (
    <TouchableOpacity
      style={styles.entryCard}
      onPress={() => navigation.navigate('EntryDetail', { entryId: item.id })}
    >
      <View style={styles.entryHeader}>
        <Text style={styles.entryTitle}>{item.title}</Text>
        <View style={styles.entryActions}>
          <Text style={styles.moodEmoji}>{getMoodEmoji(item.mood)}</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('AddEntry', { entryId: item.id })}
            style={styles.actionButton}
          >
            <Ionicons name="pencil" size={16} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleDeleteEntry(item.id)}
            style={styles.actionButton}
          >
            <Ionicons name="trash" size={16} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.entryDate}>{formatDate(item.date)}</Text>
      <Text style={styles.entryPreview} numberOfLines={2}>
        {item.content}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* 🚀 Search Input with Debounce */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#8E8E93" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search your journal..."
          value={searchTerm}
          onChangeText={setSearchTerm}
          placeholderTextColor="#8E8E93"
        />
        {searchTerm.length > 0 && (
          <TouchableOpacity onPress={() => setSearchTerm('')}>
            <Ionicons name="close-circle" size={20} color="#8E8E93" />
          </TouchableOpacity>
        )}
      </View>

      {/* Show search results count */}
      {debouncedSearchTerm.trim() && (
        <Text style={styles.searchResultsText}>
          Found {filteredEntries.length} entries
        </Text>
      )}

      {filteredEntries.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="book-outline" size={64} color="#C7C7CC" />
          <Text style={styles.emptyText}>No journal entries yet</Text>
          <Text style={styles.emptySubtext}>
            Start writing your thoughts and experiences
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredEntries.sort((a, b) => b.date.getTime() - a.date.getTime())}
          renderItem={renderEntry}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddEntry', {})}
      >
        <Ionicons name="add" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  listContainer: {
    padding: 16,
  },
  entryCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  entryTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  entryActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  actionButton: {
    padding: 4,
    marginLeft: 8,
  },
  entryDate: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 8,
  },
  entryPreview: {
    fontSize: 16,
    color: '#3C3C43',
    lineHeight: 22,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3C3C43',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#3C3C43',
  },
  searchResultsText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
  },
});

export default HomeScreen;