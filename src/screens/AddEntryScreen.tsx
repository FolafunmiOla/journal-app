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
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { JournalContext } from '../context/JournalContext';
import { RootStackParamList } from '../components/Navigation';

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

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<typeof MOODS[number] | undefined>(undefined);

  const entryId = route.params?.entryId;
  const isEditing = !!entryId;

  useEffect(() => {
    if (isEditing && entryId) {
      const entry = getEntry(entryId);
      if (entry) {
        setTitle(entry.title);
        setContent(entry.content);
        setMood(entry.mood);
      }
    }
  }, [isEditing, entryId]);

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    if (isEditing && entryId) {
      updateEntry(entryId, { title, content, mood });
    } else {
      addEntry({ title, content, mood });
    }

    navigation.goBack();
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

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>
              {isEditing ? 'Update Entry' : 'Save Entry'}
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
});

export default AddEntryScreen;