# ReCreate App - Quick Start Guide

## 📱 What's Been Set Up

Your ReCreate web app (https://recreateapp.lovable.app) is now fully integrated into React Native with:

✅ **4-Tab Navigation**

- 📊 Dashboard - View all your journal entries
- ✍️ New Entry - Create voice/text entries
- ✨ ReCreate - AI transformation feature
- 👤 Profile - User settings

✅ **Advanced WebView Integration**

- Voice recording support
- Photo upload capability
- Cookies & session persistence
- Media playback
- Geolocation support

✅ **Production Ready**

- Error handling & recovery
- Loading states
- Network connectivity checks
- Deep linking support
- Performance optimization

---

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 2: Install iOS Pods (Mac only)

```bash
cd ios
pod install
cd ..
```

### Step 3: Run the App

**On iOS:**

```bash
npm run ios
```

**On Android:**

```bash
npm run android
```

---

## 🔧 Project Structure

```
ReCreate/
├── src/
│   ├── screens/
│   │   ├── WebViewScreen.tsx       # WebView component
│   │   └── index.tsx               # All screens
│   ├── utils/
│   │   └── webview-utils.ts        # Helper functions
│   └── config.ts                   # Configuration
├── App.tsx                         # Main app with navigation
├── .env.production                 # Production settings
├── DEPLOYMENT_GUIDE.md             # Full deployment guide
└── package.json                    # Dependencies
```

---

## 📋 Pre-Launch Checklist

- [ ] Run `npm install` successfully
- [ ] iOS pods installed (`cd ios && pod install && cd ..`)
- [ ] App runs on iOS simulator
- [ ] App runs on Android emulator
- [ ] Test Dashboard tab loads correctly
- [ ] Test New Entry tab loads correctly
- [ ] Test ReCreate tab loads correctly
- [ ] Test Profile tab loads correctly
- [ ] Verify voice recording permission prompt works
- [ ] Test tab switching is smooth
- [ ] Test on physical iOS device
- [ ] Test on physical Android device
- [ ] Verify internet connection is stable during testing

---

## 📦 New Dependencies Added

```json
{
  "react-native-webview": "^13.8.5", // WebView component
  "@react-navigation/native": "^6.1.10", // Navigation
  "@react-navigation/bottom-tabs": "^6.5.11", // Bottom tab bar
  "react-native-screens": "^3.29.0", // Navigation optimization
  "react-native-gesture-handler": "^2.14.1" // Gesture support
}
```

---

## 🔗 Web URLs

All screens connect to your web app:

| Screen    | URL                                       |
| --------- | ----------------------------------------- |
| Dashboard | https://recreateapp.lovable.app/dashboard |
| New Entry | https://recreateapp.lovable.app/          |
| ReCreate  | https://recreateapp.lovable.app/recreate  |
| Profile   | https://recreateapp.lovable.app/profile   |

---

## ⚠️ Important Notes

1. **Internet Required**: The app loads web content, so an active internet connection is needed
2. **CORS**: Make sure your web app allows cross-origin requests from mobile clients
3. **Permissions**:
   - iOS: Microphone permission for voice recording
   - Android: RECORD_AUDIO, INTERNET permissions
4. **Performance**: WebView performs best with good network conditions
5. **Updates**: Web app updates are live - no app rebuild needed for web content changes

---

## 🛠️ Troubleshooting

### App won't start

```bash
# Clear cache and reinstall
npm install
cd ios && pod install && cd ..
```

### WebView loads blank page

- Check internet connection
- Verify URL is accessible: https://recreateapp.lovable.app
- Check browser console for errors

### Permission errors

- Grant required permissions when prompted
- iOS: Settings > ReCreate > Microphone: Allow
- Android: Settings > Apps > ReCreate > Permissions

### Navigation not working

- Ensure gesture-handler is imported in App.tsx ✓
- Check that all screens are exported from src/screens/index.tsx ✓

---

## 📞 Support

For issues with the web app, visit: https://recreateapp.lovable.app
For React Native issues, check: https://reactnative.dev/docs

---

## ✅ You're Ready to Launch!

Your app is fully configured and ready for production. Follow the deployment guide for App Store and Google Play releases.

**Build & Deploy:**

- See `DEPLOYMENT_GUIDE.md` for complete build instructions
- Follow iOS App Store requirements
- Follow Google Play Store requirements

---

**Version**: 1.0.0  
**React Native**: 0.83.1  
**Last Updated**: January 2026
