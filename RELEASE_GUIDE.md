# ReCreate App - Release & App Store Submission Guide

## 🎯 Pre-Release Checklist

### Code Quality

- [ ] No console errors or warnings
- [ ] All imports resolved correctly
- [ ] TypeScript compilation successful
- [ ] ESLint passes: `npm run lint`
- [ ] All screens tested and working
- [ ] No unused imports or code
- [ ] Comments and documentation up to date

### Testing Complete

- [ ] All tests passed (see TESTING_GUIDE.md)
- [ ] Tested on iOS simulator and real device
- [ ] Tested on Android emulator and real device
- [ ] Performance benchmarks met
- [ ] All permissions working
- [ ] Error handling verified
- [ ] Offline behavior tested

### App Configuration

- [ ] App name: "ReCreate"
- [ ] Version: 1.0.0
- [ ] Bundle ID (iOS): com.recreateapp.ios
- [ ] Package ID (Android): com.recreateapp
- [ ] Icons set correctly (all sizes)
- [ ] Launch screen configured
- [ ] Permissions declared

---

## 📱 iOS App Store Submission

### 1. Prepare Your App

```bash
# Build archive for App Store
cd ios
xcodebuild -workspace ReCreate.xcworkspace \
  -scheme ReCreate \
  -configuration Release \
  -archivePath ../build/ReCreate.xcarchive \
  archive
cd ..
```

### 2. TestFlight Internal Testing

```bash
# Upload to TestFlight
xcodebuild -exportArchive \
  -archivePath ../build/ReCreate.xcarchive \
  -exportOptionsPlist ExportOptions.plist \
  -exportPath ../build/
```

### 3. App Store Connect Setup

1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Create new app:
   - Name: "ReCreate"
   - Platform: iOS
   - Bundle ID: com.recreateapp.ios
3. Fill in app information:
   - Description: "Voice-powered journaling app. Create entries with voice, text, and photos. Let AI transform your memories into beautiful creations."
   - Category: Lifestyle
   - Subcategory: Journaling
4. Add screenshots:
   - Dashboard screenshot
   - New Entry screenshot
   - ReCreate screenshot
   - Profile screenshot
5. Set pricing: Free

### 4. Privacy Policy & Legal

Add privacy policy and terms of service:

- Privacy Policy URL: [Your privacy policy URL]
- Terms of Service URL: [Your terms URL]
- Minimum Age: 13+

### 5. Review Information

- Contact Email: [Your contact email]
- Phone: [Your phone]
- Demo account credentials (if needed for login)
- Notes: "This app loads content from https://recreateapp.lovable.app and requires internet connection."

### 6. Submit for Review

1. Complete all required fields
2. Select devices: iPhone
3. Submit for review
4. Wait for Apple review (typically 24-48 hours)

### iOS Requirements

```xml
<!-- Info.plist additions needed -->
<key>NSLocalNetworkUsageDescription</key>
<string>ReCreate needs to connect to the internet</string>
<key>NSBonjourServiceTypes</key>
<array>
  <string>_http._tcp</string>
  <string>_https._tcp</string>
</array>
<key>NSMicrophoneUsageDescription</key>
<string>We need microphone access for voice recording</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>We need photo library access to upload photos</string>
<key>NSCameraUsageDescription</key>
<string>We need camera access to take photos</string>
```

---

## 🤖 Android Google Play Submission

### 1. Generate Signed APK/AAB

```bash
# Build AAB for Play Store (recommended)
cd android
./gradlew bundleRelease
cd ..

# Output: android/app/build/outputs/bundle/release/app-release.aab
```

### 2. Create Signing Key

```bash
# Generate keystore (do this only once)
keytool -genkey -v -keystore ReCreate.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias recreate

# Note: Save this keystore securely, you'll need it for future updates!
```

### 3. Google Play Console Setup

1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app:
   - App name: "ReCreate"
   - Default language: English
3. Fill in app details:
   - Short description: "Voice-powered journaling"
   - Full description: "Create entries with voice, text, and photos. Let AI transform your memories into beautiful creations."
   - Category: Lifestyle
4. Add screenshots (Portrait):
   - Dashboard
   - New Entry
   - ReCreate
   - Profile
5. Add feature graphic (1024x500px)
6. Add app icon (512x512px)

### 4. Content Rating

1. Complete content rating questionnaire
2. Get content rating
3. Apply to your app

### 5. Pricing & Distribution

1. Set to Free
2. Select countries for distribution
3. Accept Google Play policies

### 6. Upload Release

1. Navigate to "Production" release track
2. Upload AAB file (app-release.aab)
3. Fill in release notes: "Initial release of ReCreate"
4. Save and review

### 7. Submit for Review

1. Complete all required fields
2. Review all information
3. Submit for review
4. Wait for approval (typically 2-4 hours)

### Android Manifest Requirements

```xml
<!-- AndroidManifest.xml -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
```

---

## 📊 Release Version Management

### Version Numbering

Use semantic versioning: MAJOR.MINOR.PATCH

**Current**: 1.0.0

**Future updates**:

- 1.0.1: Bug fixes
- 1.1.0: New features
- 2.0.0: Major overhaul

### Update Process

1. Update version in package.json
2. Update version in Xcode (General tab)
3. Update version in Android (build.gradle)
4. Build and test thoroughly
5. Follow submission process above

---

## 📝 Release Notes Template

For each release, prepare notes like:

```
Version 1.0.0 - Initial Release

Features:
✨ Voice-powered journaling
📝 Text and voice entries
📸 Photo uploads
✨ AI-powered memory transformation
👤 User profiles

Bug Fixes:
- Initial release

Known Issues:
- None

Requirements:
- iOS 14.0+
- Android 7.0+
- Internet connection required
```

---

## 🚨 Important URLs & Resources

**Web App**: https://recreateapp.lovable.app
**API**: https://recreateapp.lovable.app
**Dashboard**: https://recreateapp.lovable.app/dashboard
**New Entry**: https://recreateapp.lovable.app/
**ReCreate**: https://recreateapp.lovable.app/recreate
**Profile**: https://recreateapp.lovable.app/profile

---

## 💾 Backup & Recovery

**Before submitting:**

1. Backup your signing credentials:

   - iOS: Save your developer certificate and provisioning profiles
   - Android: Backup ReCreate.keystore (very important!)

2. Store these in a secure location (password manager, secure cloud storage)

3. Document your app credentials:
   - Apple ID
   - Google Play Console account
   - Bundle IDs
   - Signing key alias and password

---

## 🔄 Post-Release Monitoring

After launching:

- [ ] Monitor crash reports in App Store Connect
- [ ] Monitor ANR/crashes in Google Play Console
- [ ] Check user reviews daily for the first week
- [ ] Monitor performance metrics
- [ ] Be ready to release hotfixes if needed

---

## 📞 Troubleshooting

### Issue: Build fails with code signing error

```bash
# iOS: Check provisioning profile
# Reset signing: Go to Xcode > Preferences > Accounts > Manage Certificates

# Android: Verify keystore
keytool -list -v -keystore ReCreate.keystore
```

### Issue: App rejected from App Store

Common reasons:

- Missing privacy policy
- Misleading description
- Crash on launch
- Missing required permissions
- Requiring unnecessary permissions

Check Apple's App Store Review Guidelines for details

### Issue: App rejected from Google Play

Common reasons:

- Inappropriate content
- Impersonation
- Privacy policy missing
- Excessive permissions
- Performance issues

Check Google Play policies for details

---

## 📅 Timeline

**Week 1**: Prepare and test
**Week 2**: Build and sign releases
**Week 3**: Submit to stores
**Week 4**: Monitor reviews and respond to feedback

---

## ✅ Final Checklist Before Going Live

- [ ] All code reviewed and tested
- [ ] All tests passing
- [ ] App icon and screenshots ready
- [ ] Privacy policy and terms ready
- [ ] Release notes prepared
- [ ] Build signed and archived
- [ ] TestFlight build approved (iOS)
- [ ] App Store listing complete (iOS)
- [ ] AAB built (Android)
- [ ] Google Play listing complete (Android)
- [ ] Content rating obtained (Android)
- [ ] Team notification sent
- [ ] Customer support prepared for launch

---

**Ready to Launch!** 🚀

When everything is confirmed above, submit to both App Store and Google Play. Your ReCreate app will be available worldwide!

**Expected Timeline**:

- iOS: 1-3 days for review
- Android: 2-4 hours for review

---

**Last Updated**: January 2026  
**Status**: Ready for Submission
