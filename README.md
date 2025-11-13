# 📱 Personal Journal App

A beautiful, cross-platform mobile journal application built with **Expo** and **React Native** using **TypeScript**. Record your daily thoughts, experiences, and moods in an intuitive, privacy-focused app.

## ✨ Features

- **Create & Edit Entries**: Write journal entries with titles and detailed content
- **Mood Tracking**: Select from 5 different moods to track how you're feeling
- **View History**: Browse all your journal entries in a clean, organized list
- **Entry Details**: Read full entries with formatted dates and mood indicators
- **Local Storage**: All data is stored locally on your device using AsyncStorage
- **Cross-Platform**: Works on both iOS and Android devices
- **Beautiful UI**: Modern, iOS-inspired design with smooth navigation

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or newer)
- **npm** or **yarn**
- **Expo Go** app on your mobile device (available on [App Store](https://apps.apple.com/app/expo-go/id982107779) & [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. The project is already set up! All dependencies are installed.

2. Start the Expo development server:
   ```bash
   npm start
   ```

3. You'll see a QR code in your terminal. Scan it with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

### Running on Specific Platforms

```bash
# Run on Android emulator/device
npm run android

# Run on iOS simulator (macOS only)
npm run ios

# Run in web browser
npm run web
```

## 📁 Project Structure

```
journal-app/
├── src/
│   ├── components/       # Reusable components
│   │   └── Navigation.tsx   # App navigation setup
│   ├── context/          # React Context for state management
│   │   └── JournalContext.tsx
│   ├── screens/          # App screens
│   │   ├── HomeScreen.tsx       # List of journal entries
│   │   ├── AddEntryScreen.tsx   # Create/edit entries
│   │   ├── EntryDetailScreen.tsx # View single entry
│   │   └── SettingsScreen.tsx   # App settings
│   ├── types/            # TypeScript type definitions
│   │   └── index.ts
│   └── utils/            # Utility functions
│       └── storage.ts    # AsyncStorage helpers
├── assets/               # Images, fonts, etc.
├── App.tsx              # App entry point
└── package.json         # Dependencies
```

## 🎓 Learning Journey: Web to Mobile

This project is designed to help web developers learn mobile development. Here are the key concepts:

### 1. **React Native Fundamentals**
   - Use `View` instead of `<div>`
   - Use `Text` instead of `<span>` or text nodes
   - Use `TouchableOpacity` instead of `<button>`
   - StyleSheet.create() for styling

### 2. **Navigation**
   - Stack navigation for hierarchical screens
   - Tab navigation for main app sections
   - Similar to React Router but mobile-optimized

### 3. **Local Storage**
   - AsyncStorage instead of localStorage
   - Asynchronous by nature (uses Promises)
   - Stores only strings (requires JSON serialization)

### 4. **Mobile-Specific Patterns**
   - Pull-to-refresh
   - Modal presentations
   - Native alerts
   - Keyboard-aware views

### 5. **Cross-Platform Considerations**
   - Platform-specific code with `Platform.OS`
   - Different UI conventions (iOS vs Android)
   - Safe area handling for notches/home indicators

## 🛠️ Built With

- **[Expo](https://expo.dev/)** - React Native development framework
- **[React Native](https://reactnative.dev/)** - Mobile app framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[React Navigation](https://reactnavigation.org/)** - Navigation library
- **[AsyncStorage](https://react-native-async-storage.github.io/async-storage/)** - Local data persistence
- **[Expo Vector Icons](https://icons.expo.fyi/)** - Icon library

## 📝 How to Use the App

1. **Create an Entry**: Tap the blue `+` button on the home screen
2. **Add Details**: 
   - Enter a title for your entry
   - Select your current mood (optional)
   - Write your thoughts in the content area
3. **Save**: Tap "Save Entry" button
4. **View Entry**: Tap any entry card to read the full content
5. **Edit**: Tap the pencil icon to edit an existing entry
6. **Delete**: Tap the trash icon to remove an entry

## 🎨 Customization Ideas

Want to extend this app? Try adding:

- **Photos**: Attach images to entries
- **Search**: Find entries by keywords
- **Tags**: Categorize entries with tags
- **Export**: Backup entries to files
- **Themes**: Dark mode support
- **Reminders**: Daily writing prompts
- **Analytics**: Mood trends over time
- **Cloud Sync**: Backup to cloud storage

## 🐛 Troubleshooting

### Metro bundler issues
```bash
# Clear cache and restart
npx expo start -c
```

### Dependencies not found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Can't scan QR code
- Make sure your phone and computer are on the same WiFi network
- Try using the connection method in the terminal menu

## 📚 Learning Resources

- [React Native Documentation](https://reactnavigation.org/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

This project is created for educational purposes. Feel free to use and modify as you learn!

---

**Happy Journaling!** ✍️📖