# 🚀 Quick Start Guide

## Step 1: Install Expo Go on Your Phone

**iOS (iPhone/iPad)**
1. Open the **App Store**
2. Search for "Expo Go"
3. Install the app
4. Open it

**Android**
1. Open the **Google Play Store**
2. Search for "Expo Go"
3. Install the app
4. Open it

## Step 2: Start the Development Server

The Expo development server should already be running! Look for a QR code in the VS Code terminal.

If it's not running, you can start it:
```bash
npm start
```

## Step 3: Connect Your Phone

### Method 1: Scan QR Code (Easiest)

**On iOS:**
1. Open the **Camera** app
2. Point it at the QR code in the terminal
3. Tap the notification that appears
4. Expo Go will open automatically

**On Android:**
1. Open the **Expo Go** app
2. Tap "Scan QR Code"
3. Point your camera at the QR code in the terminal

### Method 2: Manual Connection

If QR code doesn't work:

1. Make sure your phone and computer are on the **same WiFi network**
2. In the Expo Go app, tap "Enter URL manually"
3. Copy the URL from the terminal (looks like: `exp://192.168.x.x:8081`)
4. Paste and connect

### Method 3: Tunnel (If Same WiFi Doesn't Work)

In the terminal, press `t` to switch to tunnel mode. This works even if you're on different networks (but is slower).

## Step 4: Interact with the App

Once connected, you'll see the Journal App on your phone!

### Try These Actions:

1. **Create Your First Entry**
   - Tap the blue `+` button (bottom right)
   - Enter a title like "My First Entry"
   - Select a mood (try the happy 😊 emoji)
   - Write some content
   - Tap "Save Entry"

2. **View the Entry**
   - You'll see it appear on the home screen
   - Tap on it to see the full entry

3. **Edit an Entry**
   - Tap the pencil icon ✏️ on any entry
   - Make changes
   - Tap "Update Entry"

4. **Delete an Entry**
   - Tap the trash icon 🗑️ on any entry
   - Confirm deletion

5. **Check Settings**
   - Tap the "Settings" tab at the bottom
   - See your entry count
   - Try "Clear All Entries" (you can add more after)

## Step 5: See Live Updates

Now try editing some code:

1. Open `src/screens/HomeScreen.tsx`
2. Find line 116 where it says `"No journal entries yet"`
3. Change it to `"Let's start writing!"`
4. Save the file (Ctrl+S or Cmd+S)
5. **Shake your phone** or press `r` in the terminal
6. The app will reload with your changes!

## 🐛 Troubleshooting

### "Couldn't connect to server"
- Make sure both devices are on the same WiFi
- Try restarting the Expo server: Press `r` in terminal
- Try tunnel mode: Press `t` in terminal

### App is blank/white screen
- Check the terminal for error messages
- Shake the phone → tap "Debug Remote JS"
- Check browser console for errors

### Changes not showing
- Make sure you saved the file
- Reload the app (shake phone → "Reload")
- Or press `r` in the terminal

### QR code not scanning
- Make sure your phone camera has permission
- Try typing the URL manually instead
- Ensure good lighting for the camera

## 📱 Development Commands

While the Expo server is running, you can press these keys:

- `r` - Reload the app
- `m` - Toggle menu
- `d` - Open developer menu
- `i` - Open iOS simulator (macOS only)
- `a` - Open Android emulator (if installed)
- `w` - Open in web browser
- `c` - Clear cache and restart
- `?` - Show all commands

## 🎨 Customization Ideas to Try

### Easy Changes:
1. Change the app colors in any screen's `styles` object
2. Modify the welcome message on empty state
3. Add more mood options in `AddEntryScreen.tsx`
4. Change the app title in `Navigation.tsx`

### Medium Challenges:
1. Add a character counter to entries
2. Add a date filter to show only today's entries
3. Create entry categories (work, personal, etc.)
4. Add a random writing prompt generator

### Advanced Features:
1. Add photo attachments to entries
2. Implement search functionality
3. Export entries as PDF or text file
4. Add entry reminders/notifications

## 📖 Understanding the Code

### Where to Look:

**Want to change the home screen layout?**
→ `src/screens/HomeScreen.tsx`

**Want to modify how entries are saved?**
→ `src/context/JournalContext.tsx`

**Want to add a new screen?**
1. Create file in `src/screens/`
2. Add to navigation in `src/components/Navigation.tsx`

**Want to change app-wide settings?**
→ `app.json`

## 🎯 Your First Task

Try this:
1. Go to `src/screens/HomeScreen.tsx`
2. Find the FAB (Floating Action Button) style around line 179
3. Change `backgroundColor: '#007AFF'` to `backgroundColor: '#FF3B30'`
4. Save and see the + button turn red!
5. Change it back or pick your own color!

## 🎓 Next Steps

1. ✅ Get the app running on your phone
2. ✅ Make a simple code change and see it live
3. Read `LEARNING_GUIDE.md` for deeper understanding
4. Check `README.md` for full documentation
5. Start building your own features!

---

**You're all set!** Happy coding! 🎉📱

Have questions? Check the terminal for errors, or read the React Native documentation.