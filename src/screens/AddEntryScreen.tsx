import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { JournalContext } from '../context/JournalContext';
import { RootStackParamList } from '../components/Navigation';
import { useJournalEntry, useLocalStorage, useTheme } from '../hooks';
import { Input, Button } from '../components';

type AddEntryScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'AddEntry'>;
type AddEntryScreenRouteProp = RouteProp<RootStackParamList, 'AddEntry'>;

const MOODS = ['happy', 'sad', 'neutral', 'excited', 'stressed'] as const;
const MOOD_EMOJIS = {
  happy: '😊',
  sad: '😢',
  neutral: '😐',
  excited: '🤩',
  stressed: '😰',
};

const AddEntryScreen: React.FC = () => {
  const navigation = useNavigation<AddEntryScreenNavigationProp>();
  const route = useRoute<AddEntryScreenRouteProp>();
  const { addEntry, updateEntry, getEntry } = useContext(JournalContext);
  const { theme } = useTheme();
  
  // 🚀 Using our custom hooks!
  const { createEntry, updateEntry: updateEntryHook, isLoading, error, clearError } = useJournalEntry();
  const [formData, setFormData] = useLocalStorage('draftEntry', {
    title: '',
    content: '',
    mood: undefined as typeof MOODS[number] | undefined
  });

  const [title, setTitle] = useState(formData.title);
  const [content, setContent] = useState(formData.content);
  const [mood, setMood] = useState<typeof MOODS[number] | undefined>(formData.mood);

  const entryId = route.params?.entryId;
  const isEditing = !!entryId;

  // Auto-save draft as user types
  useEffect(() => {
    if (!isEditing) {
      setFormData({ title, content, mood });
    }
  }, [title, content, mood, isEditing, setFormData]); // ← Now safe because setFormData is memoized!

  useEffect(() => {
    if (isEditing && entryId) {
      const entry = getEntry(entryId);
      if (entry) {
        setTitle(entry.title);
        setContent(entry.content);
        setMood(entry.mood);
      }
    }
  }, [isEditing, entryId, getEntry]);

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Error', 'Please fill in both title and content');
      return;
    }
    
    if (!mood) {
      Alert.alert('Mood Required', 'Please select how you\'re feeling');
      return;
    }

    if (isEditing && entryId) {
      updateEntry(entryId, { title, content, mood });
    } else {
      addEntry({ title, content, mood });
      // Clear draft after successful creation
      setFormData({ title: '', content: '', mood: undefined });
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formContainer}>
          <Input
            label="Title"
            placeholder="What's on your mind?"
            value={title}
            onChangeText={setTitle}
            icon="create"
            required
          />

          <Text style={[styles.label, { color: theme.text }]}>How are you feeling?</Text>
          <View style={styles.moodContainer}>
            {MOODS.map((m) => (
              <TouchableOpacity
                key={m}
                style={[
                  styles.moodButton,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                  mood === m && [styles.moodButtonSelected, { borderColor: theme.primary, backgroundColor: theme.primaryLight + '30' }],
                ]}
                onPress={() => setMood(mood === m ? undefined : m)}
              >
                <Text style={styles.moodEmoji}>{MOOD_EMOJIS[m]}</Text>
                <Text style={[styles.moodLabel, { color: theme.text }]}>{m}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Input
            label="Your Entry"
            placeholder="Write your thoughts here..."
            value={content}
            onChangeText={setContent}
            multiline
            style={{ minHeight: 200, textAlignVertical: 'top' }}
            required
          />

          <Button
            variant="primary"
            size="large"
            fullWidth
            onPress={handleSave}
            isLoading={isLoading}
          >
            {isEditing ? 'Update Entry' : 'Save Entry'}
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor moved to inline style with theme
  },
  scrollContent: {
    flexGrow: 1,
  },
  formContainer: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    // color moved to inline style with theme
    marginBottom: 8,
    marginTop: 16,
  },
  titleInput: {
    // backgroundColor moved to inline (handled by Input component)
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    borderWidth: 1,
    // borderColor moved to inline (handled by Input component)
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moodButton: {
    // backgroundColor and borderColor moved to inline style with theme
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    minWidth: 70,
  },
  moodButtonSelected: {
    // borderColor and backgroundColor moved to inline style with theme
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 12,
    // color moved to inline style with theme
    textTransform: 'capitalize',
  },
  contentInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 200,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  saveButtonDisabled: {
    backgroundColor: '#8E8E93',
    opacity: 0.6,
  },
});

export default AddEntryScreen;