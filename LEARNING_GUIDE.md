# 🎓 Mobile Development Learning Guide

Welcome to mobile development! This guide will help you understand the key differences between web and mobile development as you work on this Journal App.

## 📱 Key Concepts for Web Developers

### 1. Components: Web vs Mobile

| Web (HTML/CSS) | React Native |
|----------------|--------------|
| `<div>` | `<View>` |
| `<span>`, `<p>` | `<Text>` |
| `<button>` | `<TouchableOpacity>` or `<Button>` |
| `<input>` | `<TextInput>` |
| `<img>` | `<Image>` |
| `<ul>`, `<ol>` | `<FlatList>` or `<ScrollView>` |

**Important**: In React Native, ALL text must be wrapped in `<Text>` components!

```tsx
// ❌ Wrong - will cause an error
<View>Hello World</View>

// ✅ Correct
<View>
  <Text>Hello World</Text>
</View>
```

### 2. Styling: CSS vs StyleSheet

React Native uses JavaScript objects for styling, similar to inline styles in web, but with some differences:

```tsx
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,                    // Uses Flexbox (default)
    backgroundColor: '#fff',
    padding: 16,                // No units needed (defaults to dp/pt)
  },
  text: {
    fontSize: 18,               // Numbers only, no 'px'
    fontWeight: '600',          // String values for some properties
    color: '#000',
  }
});
```

**Key Differences:**
- No CSS classes or selectors
- Flexbox is the default layout (not block)
- `flex: 1` means "fill available space"
- No cascade - styles are scoped to components
- Limited CSS properties (no `border` shorthand, use `borderWidth`, `borderColor` separately)

### 3. Flexbox is Everywhere

React Native uses Flexbox for layout by default:

```tsx
<View style={styles.row}>
  <Text>Left</Text>
  <Text>Right</Text>
</View>

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',      // Default is 'column'
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});
```

### 4. Touch Interactions

Mobile apps use touch, not clicks:

```tsx
import { TouchableOpacity, Alert } from 'react-native';

// Simple button
<TouchableOpacity onPress={() => console.log('Tapped!')}>
  <Text>Tap Me</Text>
</TouchableOpacity>

// Long press
<TouchableOpacity 
  onPress={() => console.log('Tapped')}
  onLongPress={() => console.log('Long pressed')}
>
  <Text>Press & Hold</Text>
</TouchableOpacity>
```

**Common Touch Components:**
- `TouchableOpacity` - Fades on press (most common)
- `TouchableHighlight` - Highlights on press
- `Pressable` - Most flexible, newer API

### 5. Navigation: React Router vs React Navigation

Web navigation uses URLs, mobile uses screens:

```tsx
// Web (React Router)
<Link to="/profile">Profile</Link>
navigate('/home')

// Mobile (React Navigation)
<TouchableOpacity onPress={() => navigation.navigate('Profile')}>
  <Text>Profile</Text>
</TouchableOpacity>
```

**Navigation Types:**
- **Stack Navigation**: Like pushing/popping screens (most common)
- **Tab Navigation**: Bottom tabs for main sections
- **Drawer Navigation**: Side menu navigation

### 6. Lists: map() vs FlatList

For long lists, use `FlatList` instead of `.map()`:

```tsx
// ❌ Not optimal for long lists
{items.map(item => <ItemComponent key={item.id} {...item} />)}

// ✅ Better - virtualizes (only renders visible items)
<FlatList
  data={items}
  renderItem={({ item }) => <ItemComponent {...item} />}
  keyExtractor={item => item.id}
/>
```

**Why FlatList?**
- Only renders visible items
- Better performance for long lists
- Built-in pull-to-refresh
- Load more on scroll

### 7. Storage: localStorage vs AsyncStorage

Mobile storage is asynchronous:

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';

// Web localStorage (synchronous)
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');

// Mobile AsyncStorage (asynchronous)
await AsyncStorage.setItem('key', 'value');
const value = await AsyncStorage.getItem('key');

// Must stringify objects
await AsyncStorage.setItem('user', JSON.stringify(userObject));
const user = JSON.parse(await AsyncStorage.getItem('user'));
```

### 8. Platform-Specific Code

Sometimes you need different code for iOS vs Android:

```tsx
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS === 'ios' ? 20 : 0,
  }
});

// Or use Platform.select
const padding = Platform.select({
  ios: 20,
  android: 10,
  default: 0,
});
```

### 9. Keyboard Handling

Mobile keyboards cover your inputs:

```tsx
import { KeyboardAvoidingView } from 'react-native';

<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={{ flex: 1 }}
>
  <TextInput placeholder="Type here..." />
</KeyboardAvoidingView>
```

### 10. Safe Area (Notches & Rounded Corners)

Modern phones have notches and rounded corners:

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView style={{ flex: 1 }}>
  {/* Your content won't be hidden by notch */}
</SafeAreaView>
```

## 🔍 Understanding This Journal App

### App Structure

```
App.tsx (Root)
  └─ JournalProvider (Context - manages data)
      └─ AppNavigation
          ├─ Stack Navigator (handles screen transitions)
          │   ├─ MainTabs
          │   │   ├─ Home Screen (List of entries)
          │   │   └─ Settings Screen
          │   ├─ EntryDetail Screen
          │   └─ AddEntry Screen
```

### Data Flow

1. **Context API** stores all journal entries
2. **AsyncStorage** persists data to device
3. **Screens** consume context using `useContext`
4. **Navigation** moves between screens

### Key Files Explained

**App.tsx**
- Entry point of the app
- Wraps everything in `JournalProvider`
- Renders the navigation

**JournalContext.tsx**
- Manages all journal entries (state)
- Provides functions to add/edit/delete entries
- Handles AsyncStorage saving/loading

**Navigation.tsx**
- Sets up Stack and Tab navigators
- Defines all available screens
- Configures navigation options

**HomeScreen.tsx**
- Displays list of entries using FlatList
- Floating Action Button (FAB) to add new entry
- Swipe actions for edit/delete

**AddEntryScreen.tsx**
- Form to create/edit entries
- Mood selector with emoji
- Keyboard-aware scrolling

## 💡 Common Gotchas

### 1. Imports
```tsx
// ❌ Wrong
import React from 'react';
import { View } from 'react';

// ✅ Correct
import React from 'react';
import { View } from 'react-native';
```

### 2. Style Arrays
```tsx
// Multiple styles
<View style={[styles.container, styles.centered, { marginTop: 10 }]} />
```

### 3. No Web APIs
```tsx
// ❌ Won't work
window.location.href = '/home';
document.querySelector('.class');
fetch() // ✅ This works! Fetch API is available

// Use React Native equivalents
Linking.openURL('https://...');
```

### 4. Images Require Dimensions
```tsx
// Local images
<Image source={require('./image.png')} />

// Remote images need width/height
<Image 
  source={{ uri: 'https://...' }}
  style={{ width: 100, height: 100 }}
/>
```

## 🚀 Next Steps

1. **Experiment**: Change colors, text, layouts in the app
2. **Add Features**: Try adding new functionality
3. **Read Logs**: Check Expo terminal for errors
4. **Use Debugger**: Shake device → "Debug Remote JS"
5. **Read Docs**: React Native & Expo docs are excellent

## 📚 Recommended Learning Path

1. ✅ Build this journal app (you're here!)
2. Understand React Native basics
3. Learn React Navigation deeply
4. Explore native modules
5. Add native features (camera, location, etc.)
6. Learn about app deployment (App Store, Play Store)

## 🎯 Practice Exercises

1. Add a search bar to filter entries
2. Implement a dark mode toggle
3. Add a calendar view of entries
4. Create entry templates
5. Add image attachments to entries
6. Implement data export (share as text file)

---

**Remember**: Mobile development is just React with different components and considerations. You already know the hard part (React)! 🎉