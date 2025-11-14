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
import { useJournalEntry, useLocalStorage } from '../hooks';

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
  }, [title, content, mood, isEditing, setFormData]);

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

  const handleSave = async () => {
    clearError();
    
    if (!mood) {
      Alert.alert('Mood Required', 'Please select how you\'re feeling');
      return;
    }

    let success = false;

    if (isEditing && entryId) {
      success = await updateEntryHook(entryId, { title, content, mood });
    } else {
      const newEntry = await createEntry(title, content, mood);
      success = !!newEntry;
      
      // Clear draft after successful creation
      if (success) {
        setFormData({ title: '', content: '', mood: undefined });
      }
    }

    if (success) {
      // Refresh the context (you might want to improve this)
      if (isEditing) {
        updateEntry(entryId, { title, content, mood });
      } else {
        addEntry({ title, content, mood });
      }
      navigation.goBack();
    } else if (error) {
      Alert.alert('Error', error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.titleInput}
            placeholder="What's on your mind?"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#C7C7CC"
          />

          <Text style={styles.label}>How are you feeling?</Text>
          <View style={styles.moodContainer}>
            {MOODS.map((m) => (
              <TouchableOpacity
                key={m}
                style={[
                  styles.moodButton,
                  mood === m && styles.moodButtonSelected,
                ]}
                onPress={() => setMood(mood === m ? undefined : m)}
              >
                <Text style={styles.moodEmoji}>{MOOD_EMOJIS[m]}</Text>
                <Text style={styles.moodLabel}>{m}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Your Entry</Text>
          <TextInput
            style={styles.contentInput}
            placeholder="Write your thoughts here..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
            placeholderTextColor="#C7C7CC"
          />

          <TouchableOpacity 
            style={[styles.saveButton, isLoading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={isLoading}
          >
            <Text style={styles.saveButtonText}>
              {isLoading 
                ? 'Saving...' 
                : isEditing 
                  ? 'Update Entry' 
                  : 'Save Entry'
              }
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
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
    color: '#3C3C43',
    marginBottom: 8,
    marginTop: 16,
  },
  titleInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moodButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
    minWidth: 70,
  },
  moodButtonSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FF',
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 12,
    color: '#3C3C43',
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