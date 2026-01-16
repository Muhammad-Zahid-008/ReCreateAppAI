import React, { useRef, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { WebView, type WebViewNavigation } from 'react-native-webview';

interface WebViewScreenProps {
  initialUrl: string;
}

interface WebViewErrorEvent {
  nativeEvent: {
    description: string;
    domain?: string;
    code: number;
  };
}

export const WebViewScreen: React.FC<WebViewScreenProps> = ({ initialUrl }) => {
  const webViewRef = useRef<WebView>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Inject JS to fix zoom issue on iOS
  const injectedJS = `
    (function() {
      // Set input font-size to 16px
      const style = document.createElement('style');
      style.innerHTML = \`
        input, textarea, select { font-size: 16px !important; }
      \`;
      document.head.appendChild(style);

      // Add viewport meta tag
      if (!document.querySelector('meta[name="viewport"]')) {
        const meta = document.createElement('meta');
        meta.name = "viewport";
        meta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
        document.head.appendChild(meta);
      }
    })();
    true; // note: required for Android
  `;

  const handleLoadStart = () => setIsLoading(true);
  const handleLoadEnd = () => setIsLoading(false);
  const handleError = (event: WebViewErrorEvent) => {
    console.error(`WebView error: ${event.nativeEvent.description}`);
    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: initialUrl }}
        style={styles.webView}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        startInLoadingState={true}
        javaScriptEnabled={true}
        javaScriptCanOpenWindowsAutomatically={true}
        domStorageEnabled={true}
        cacheEnabled={true}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        allowFileAccess={true}
        geolocationEnabled={true}
        scalesPageToFit={false}
        scrollEnabled={true}
        keyboardDisplayRequiresUserAction={false}
        textZoom={100}
        automaticallyAdjustContentInsets={false}
        contentInsetAdjustmentBehavior="never"
        pinchZoomEnabled={false}
        scrollsToTop={false}
        showsVerticalScrollIndicator={true}
        showsHorizontalScrollIndicator={false}
        decelerationRate="normal"
        injectedJavaScript={Platform.OS === 'ios' ? injectedJS : undefined}
      />
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webView: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
});
