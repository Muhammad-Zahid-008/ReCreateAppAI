/**
 * ReCreate - Voice-powered Journaling App
 * Integrated with React Native
 *
 * @format
 */

import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import {
  StatusBar,
  useColorScheme,
  SafeAreaView,
  StyleSheet,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { WebViewScreen } from './src/screens/WebViewScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Request microphone permission on app start
    const requestMicrophonePermission = async () => {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            {
              title: 'Microphone Permission',
              message:
                'ReCreate needs access to your microphone for voice recording.',
              buttonNeutral: 'Ask Me Later',
              buttonNegative: 'Cancel',
              buttonPositive: 'OK',
            },
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            console.log('Microphone permission granted');
          } else {
            console.log('Microphone permission denied');
          }
        } catch (err) {
          console.error('Error requesting microphone permission:', err);
        }
      }
      // iOS permissions are handled via Info.plist configuration
    };

    requestMicrophonePermission();
  }, []);

  return (
    <>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#000' : '#fff'}
      />
      <SafeAreaView style={styles.container}>
        <WebViewScreen initialUrl="https://recreateapp.lovable.app" />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
