# ReCreate App - Testing Guide

## Pre-Launch Testing Checklist

### Phase 1: Installation & Build ✓

- [ ] Successfully run `npm install`
- [ ] Successfully run `pod install` (iOS)
- [ ] No build errors
- [ ] App starts without crashing

### Phase 2: Navigation Testing

**Bottom Tab Bar**

- [ ] All 4 tabs visible at bottom
- [ ] Dashboard tab selected by default
- [ ] Tap Dashboard tab loads https://recreateapp.lovable.app/dashboard
- [ ] Tap New Entry tab loads https://recreateapp.lovable.app/
- [ ] Tap ReCreate tab loads https://recreateapp.lovable.app/recreate
- [ ] Tap Profile tab loads https://recreateapp.lovable.app/profile
- [ ] Tab icons display correctly
- [ ] Active tab shows blue color (#2563eb)
- [ ] Inactive tabs show gray color (#999)

**Transitions**

- [ ] No lag when switching tabs
- [ ] Page content loads smoothly
- [ ] Tab bar remains at bottom during transitions
- [ ] Header updates with correct title

### Phase 3: WebView Functionality

**Dashboard Screen**

- [ ] Page loads completely
- [ ] All content displays
- [ ] Scrolling works
- [ ] Loading spinner shows while loading
- [ ] Loading spinner disappears when page loads

**New Entry Screen**

- [ ] Page loads with form
- [ ] "Tap to start recording" button is visible
- [ ] Voice recording permission prompt appears when tapping record (on first attempt)
- [ ] Text input works
- [ ] "Add Photos" functionality is available
- [ ] Page scrolls if content exceeds screen height

**ReCreate Screen**

- [ ] Page loads
- [ ] "Coming soon" message displays
- [ ] No errors in console

**Profile Screen**

- [ ] Page loads
- [ ] User profile information displays (if logged in)
- [ ] Settings/options are accessible

### Phase 4: Permissions Testing

**iOS**

- [ ] First time recording prompt appears
- [ ] Allow/Don't Allow options work
- [ ] Can switch to Settings to enable permissions
- [ ] Recording works after permission granted

**Android**

- [ ] Microphone permission requested
- [ ] Allow/Deny buttons appear
- [ ] Recording works with permission granted

### Phase 5: Network & Error Handling

- [ ] App handles no internet gracefully
- [ ] Displays loading state on slow connections
- [ ] Page loads correctly when connection restored
- [ ] Shows error message if web app is unreachable
- [ ] Retry functionality works (if implemented)

### Phase 6: Cross-Platform Testing

**iOS Testing**

- [ ] Test on iPhone simulator (multiple versions if possible)
- [ ] Test on actual iPhone device
- [ ] Test on iPad (if targeting tablets)
- [ ] Safe area handled correctly (notch/home indicator)
- [ ] Status bar color correct

**Android Testing**

- [ ] Test on Android emulator (API 24+)
- [ ] Test on actual Android device
- [ ] Navigation buttons (back, home) don't interfere
- [ ] Permissions system works correctly
- [ ] System status bar handled correctly

### Phase 7: Performance Testing

**Load Times**

- [ ] App startup < 3 seconds
- [ ] Tab switching < 1 second
- [ ] Page loading < 5 seconds (on good network)
- [ ] No UI freezes or jank

**Memory Usage**

- [ ] App doesn't crash after extended use
- [ ] Switching tabs multiple times doesn't cause memory issues
- [ ] Long scrolling doesn't cause crashes

**Network**

- [ ] Works on WiFi
- [ ] Works on 4G/LTE
- [ ] Works on 5G
- [ ] Handles network switching smoothly

### Phase 8: Edge Cases

- [ ] App handles device rotation (if supported)
- [ ] App recovers from crash gracefully
- [ ] Going back from app to home and returning works
- [ ] Multiple app launches work correctly
- [ ] App handles being backgrounded and restored
- [ ] Cookie/session persistence works across sessions

### Phase 9: Voice Recording & Media

- [ ] Voice recording starts and stops
- [ ] Recording indicator shows status
- [ ] Audio playback works
- [ ] Photo upload opens camera/gallery
- [ ] Photos upload successfully
- [ ] Media permissions prompt appears

### Phase 10: User Flow Testing

**Complete User Journey - iOS**

1. [ ] Open app
2. [ ] Navigate to New Entry tab
3. [ ] Tap to record voice
4. [ ] Grant permission if needed
5. [ ] Record a voice message
6. [ ] Switch to text mode
7. [ ] Add some text
8. [ ] Tap Add Photos
9. [ ] Take or select a photo
10. [ ] Submit entry
11. [ ] Navigate to Dashboard
12. [ ] Verify entry appears
13. [ ] Navigate to ReCreate tab
14. [ ] Navigate to Profile tab
15. [ ] Return to Dashboard

**Complete User Journey - Android**
(Same as above)

### Phase 11: App Store & Play Store Readiness

**iOS**

- [ ] App has proper icons (all sizes)
- [ ] App has proper launch screen
- [ ] App name is correct
- [ ] Version number is correct
- [ ] Build number is correct
- [ ] Privacy policy linked
- [ ] Screenshots prepared for App Store
- [ ] No console warnings/errors

**Android**

- [ ] App has proper icons (all sizes)
- [ ] App has proper launch screen
- [ ] App name is correct
- [ ] Version code is correct
- [ ] Version name is correct
- [ ] Privacy policy linked
- [ ] Screenshots prepared for Play Store
- [ ] No console warnings/errors

### Phase 12: Accessibility Testing

- [ ] Tab labels are readable
- [ ] Text size is readable (test with system accessibility settings)
- [ ] Touch targets are adequate (minimum 44x44 points on iOS)
- [ ] High contrast mode works
- [ ] Screen reader works with tab bar (iOS VoiceOver, Android TalkBack)

---

## Testing Commands

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run tests (if any)
npm test

# Build for iOS release
cd ios
xcodebuild -workspace ReCreate.xcworkspace -scheme ReCreate -configuration Release
cd ..

# Build for Android release
cd android
./gradlew assembleRelease
cd ..
```

---

## Issues to Watch For

### Common Issues & Solutions

**Issue**: WebView shows blank page

- **Solution**: Check internet connection, verify URL is accessible

**Issue**: App crashes on launch

- **Solution**: Run `npm install` and `pod install` again

**Issue**: Voice recording not working

- **Solution**: Check microphone permissions are granted

**Issue**: Navigation not smooth

- **Solution**: Ensure device isn't low on RAM, close other apps

**Issue**: Page content not displaying

- **Solution**: Clear WebView cache, force refresh

---

## Test Scenarios

### Scenario 1: First Time User

1. Install app from scratch
2. Grant all permissions
3. Navigate through all tabs
4. Create a test entry
5. Verify it appears in dashboard

### Scenario 2: Returning User

1. Force close app
2. Reopen app
3. Verify previous data is still there
4. Navigation works normally

### Scenario 3: Network Change

1. Start on WiFi
2. Switch to cellular data
3. App should continue working
4. No crashes or hangs

### Scenario 4: Permission Changes

1. App running with permissions granted
2. Go to settings and revoke microphone permission
3. Try to record
4. App should handle gracefully (show error or request again)

### Scenario 5: Extended Use

1. Use app for 30+ minutes continuously
2. Switch between tabs multiple times (50+)
3. Create multiple entries
4. Verify no crashes or slowdowns

---

## Bug Report Template

If you find an issue, document:

```
Device: [iPhone 15 / Samsung S24, etc]
iOS/Android Version: [14.0, etc]
App Version: 1.0.0
Screen: [Dashboard / New Entry / etc]
Steps to Reproduce:
1.
2.
3.
Expected Behavior:
Actual Behavior:
Screenshots/Videos: [if possible]
```

---

## Performance Benchmarks

**Target Metrics:**

- App Launch: < 3 seconds
- Tab Switch: < 1 second
- Page Load: < 5 seconds (good network)
- Memory Usage: < 200 MB
- CPU Usage: < 30% at idle

---

## Sign-Off Checklist

Before going live, confirm:

- [ ] All tests in Phase 1-10 passed
- [ ] No critical bugs found
- [ ] Performance meets benchmarks
- [ ] Both iOS and Android tested thoroughly
- [ ] Team sign-off obtained
- [ ] Release notes prepared
- [ ] Marketing materials ready

---

**Testing Status**: Ready for Testing  
**Last Updated**: January 2026
