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
import { useDebounce, useLocalStorage, useTheme } from '../hooks';
import { Card, Modal, Button, Badge, Avatar, Skeleton, Chip, FadeIn, ScaleButton } from '../components';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { entries, deleteEntry } = useContext(JournalContext);
  const { theme } = useTheme(); // 🎓 LEARNING: Get current theme colors!
  
  // 🚀 Using our custom hooks for search!
  const [searchTerm, setSearchTerm] = useState('');
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>('recentSearches', []);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  
  // 🎓 LEARNING: State for delete confirmation modal
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  // Simulate loading state
  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Filter entries based on debounced search term
  const filteredEntries = useMemo(() => {
    let results = entries;

    // Filter by search term
    if (debouncedSearchTerm.trim()) {
      const term = debouncedSearchTerm.toLowerCase();
      results = results.filter(entry => 
        entry.title.toLowerCase().includes(term) ||
        entry.content.toLowerCase().includes(term) ||
        entry.mood?.toLowerCase().includes(term)
      );
    }

    // Filter by selected mood
    if (selectedMood) {
      results = results.filter(entry => entry.mood === selectedMood);
    }

    return results;
  }, [entries, debouncedSearchTerm, selectedMood]);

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

  // 🎓 LEARNING: Instead of Alert.alert, we show our custom Modal
  const handleDeleteEntry = (id: string) => {
    setEntryToDelete(id); // Remember which entry to delete
    setDeleteModalVisible(true); // Show the modal
  };
  
  // 🎓 LEARNING: Called when user confirms delete
  const confirmDelete = () => {
    if (entryToDelete) {
      deleteEntry(entryToDelete);
      setDeleteModalVisible(false);
      setEntryToDelete(null);
    }
  };
  
  // 🎓 LEARNING: Called when user cancels
  const cancelDelete = () => {
    setDeleteModalVisible(false);
    setEntryToDelete(null);
  };

  const renderEntry = ({ item, index }: { item: JournalEntry; index: number }) => (
    <FadeIn delay={index * 50} duration={400}>
      <ScaleButton
        onPress={() => navigation.navigate('EntryDetail', { entryId: item.id })}
        activeScale={0.98}
      >
        <Card elevation="medium" padding="medium" style={styles.entryCard}>
          <View style={styles.entryHeader}>
            <Text style={[styles.entryTitle, { color: theme.text }]}>{item.title}</Text>
            <View style={styles.entryActions}>
              <Text style={styles.moodEmoji}>{getMoodEmoji(item.mood)}</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('AddEntry', { entryId: item.id })}
                style={styles.actionButton}
              >
                <Ionicons name="pencil" size={16} color={theme.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDeleteEntry(item.id)}
                style={styles.actionButton}
              >
                <Ionicons name="trash" size={16} color={theme.error} />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={[styles.entryDate, { color: theme.textSecondary }]}>{formatDate(item.date)}</Text>
          <Text style={[styles.entryPreview, { color: theme.text }]} numberOfLines={2}>
            {item.content}
          </Text>
        </Card>
      </ScaleButton>
    </FadeIn>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* 🎓 LEARNING: User profile header with Avatar component */}
      <View style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.borderLight }]}>
        <View style={styles.headerLeft}>
          <Avatar 
            initials="JD" 
            size="medium" 
            status="online"
          />
          <View style={styles.headerText}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>My Journal</Text>
            <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>Welcome back!</Text>
          </View>
        </View>
        {/* 🎓 LEARNING: Badge showing total entries count */}
        <Badge variant="primary">{entries.length}</Badge>
      </View>

      {/* 🚀 Search Input with Debounce */}
      <View style={[styles.searchContainer, { backgroundColor: theme.surface, shadowColor: theme.cardShadow }]}>
        <Ionicons name="search" size={20} color={theme.textTertiary} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search your journal..."
          value={searchTerm}
          onChangeText={setSearchTerm}
          placeholderTextColor={theme.placeholderText}
        />
        {searchTerm.length > 0 && (
          <TouchableOpacity onPress={() => setSearchTerm('')}>
            <Ionicons name="close-circle" size={20} color={theme.textTertiary} />
          </TouchableOpacity>
        )}
      </View>

      {/* 🎓 LEARNING: Mood filter chips - removable tags */}
      <View style={styles.chipsContainer}>
        <Chip 
          variant="filled" 
          color="primary"
          selected={selectedMood === 'happy'}
          onPress={() => setSelectedMood(selectedMood === 'happy' ? null : 'happy')}
        >
          😊 Happy
        </Chip>
        <Chip 
          variant="filled" 
          color="neutral"
          selected={selectedMood === 'sad'}
          onPress={() => setSelectedMood(selectedMood === 'sad' ? null : 'sad')}
        >
          😢 Sad
        </Chip>
        <Chip 
          variant="filled" 
          color="warning"
          selected={selectedMood === 'excited'}
          onPress={() => setSelectedMood(selectedMood === 'excited' ? null : 'excited')}
        >
          🤩 Excited
        </Chip>
        <Chip 
          variant="filled" 
          color="danger"
          selected={selectedMood === 'stressed'}
          onPress={() => setSelectedMood(selectedMood === 'stressed' ? null : 'stressed')}
        >
          😰 Stressed
        </Chip>
      </View>

      {/* Show search results count */}
      {(debouncedSearchTerm.trim() || selectedMood) && (
        <Text style={[styles.searchResultsText, { color: theme.textSecondary }]}>
          Found {filteredEntries.length} entries
        </Text>
      )}

      {/* 🎓 LEARNING: Skeleton loading placeholders */}
      {isLoading ? (
        <View style={styles.listContainer}>
          {[1, 2, 3].map((i) => (
            <Card key={i} elevation="medium" padding="medium" style={styles.entryCard}>
              <View style={styles.skeletonHeader}>
                <Skeleton width={200} height={20} />
                <Skeleton width={40} height={20} circle />
              </View>
              <Skeleton width={120} height={14} style={{ marginBottom: 8 }} />
              <Skeleton width="100%" height={16} />
              <Skeleton width="80%" height={16} style={{ marginTop: 4 }} />
            </Card>
          ))}
        </View>
      ) : filteredEntries.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="book-outline" size={64} color={theme.border} />
          <Text style={[styles.emptyText, { color: theme.text }]}>No journal entries yet</Text>
          <Text style={[styles.emptySubtext, { color: theme.textSecondary }]}>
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
      
      <ScaleButton
        style={[styles.fab, { backgroundColor: theme.primary }]}
        onPress={() => navigation.navigate('AddEntry', {})}
        activeScale={0.9}
      >
        <Ionicons name="add" size={28} color="white" />
      </ScaleButton>
      
      {/* 🎓 LEARNING: Our beautiful delete confirmation modal! */}
      <Modal
        isVisible={deleteModalVisible}
        onClose={cancelDelete}
        title="Delete Entry"
        size="small"
      >
        <Text style={[styles.modalText, { color: theme.text }]}>
          Are you sure you want to delete this journal entry? This action cannot be undone.
        </Text>
        
        <View style={styles.modalButtons}>
          <Button 
            variant="ghost" 
            onPress={cancelDelete}
            style={{ flex: 1, marginRight: 8 }}
          >
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onPress={confirmDelete}
            style={{ flex: 1 }}
          >
            Delete
          </Button>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor moved to inline style with theme
  },
  listContainer: {
    padding: 16,
  },
  entryCard: {
    marginBottom: 12,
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
    // color moved to inline style with theme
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
    // color moved to inline style with theme
    marginBottom: 8,
  },
  entryPreview: {
    fontSize: 16,
    // color moved to inline style with theme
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
    // color moved to inline style with theme
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    // color moved to inline style with theme
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    // backgroundColor moved to inline style with theme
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
    // backgroundColor moved to inline style with theme
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    margin: 16,
    // shadowColor moved to inline style with theme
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
    // color moved to inline style with theme
  },
  searchResultsText: {
    fontSize: 14,
    // color moved to inline style with theme
    textAlign: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  // 🎓 LEARNING: Modal content styles
  modalText: {
    fontSize: 16,
    // color moved to inline style with theme
    lineHeight: 24,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  // 🎓 LEARNING: New component styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    // backgroundColor and borderBottomColor moved to inline style with theme
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerText: {
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    // color moved to inline style with theme
  },
  headerSubtitle: {
    fontSize: 14,
    // color moved to inline style with theme
    marginTop: 2,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 8,
  },
  skeletonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
});

export default HomeScreen;