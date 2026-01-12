/**
 * Production configuration for ReCreate App
 */

export const CONFIG = {
  // API and Web URLs
  API_URL: 'https://recreateapp.lovable.app',
  
  // App version
  APP_VERSION: '1.0.0',
  
  // Feature flags
  FEATURES: {
    VOICE_RECORDING: true,
    PHOTO_UPLOAD: true,
    SHARING: true,
    RECREATE_GENERATION: true,
  },
  
  // WebView settings
  WEBVIEW: {
    USER_AGENT: 'ReCreateApp/1.0',
    ENABLE_COOKIES: true,
    ENABLE_DOM_STORAGE: true,
    ENABLE_CACHE: true,
    CACHE_MODE: 'LOAD_DEFAULT',
  },
  
  // Timeout settings
  TIMEOUTS: {
    LOAD_TIMEOUT: 30000, // 30 seconds
    API_TIMEOUT: 15000, // 15 seconds
  },
  
  // Error handling
  ERRORS: {
    NETWORK_ERROR: 'Unable to connect. Please check your internet connection.',
    LOAD_ERROR: 'Failed to load the page. Please try again.',
    TIMEOUT_ERROR: 'Request timed out. Please try again.',
  },
};

export default CONFIG;
