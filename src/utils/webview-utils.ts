import { Linking } from 'react-native';
import CONFIG from '../config';

/**
 * Handle WebView errors with appropriate messaging
 */
export const handleWebViewError = (error: any): string => {
  if (!error) {
    return CONFIG.ERRORS.LOAD_ERROR;
  }

  const errorCode = error.code || error.errorCode;
  const errorDescription = error.description || error.message || '';

  // Handle specific error codes
  switch (errorCode) {
    case -1:
    case 'ECONNREFUSED':
    case 'ENOTFOUND':
    case 'ECONNRESET':
      return CONFIG.ERRORS.NETWORK_ERROR;
    case -6:
    case 'ETIMEDOUT':
      return CONFIG.ERRORS.TIMEOUT_ERROR;
    default:
      return `${CONFIG.ERRORS.LOAD_ERROR}\n\nError: ${errorDescription}`;
  }
};

/**
 * Validate and sanitize URLs
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return url.startsWith('https://') || url.startsWith('http://');
  } catch {
    return false;
  }
};

/**
 * Build API URL with parameters
 */
export const buildApiUrl = (
  path: string,
  params?: Record<string, any>
): string => {
  const baseUrl = CONFIG.API_URL;
  const url = new URL(path, baseUrl);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  return url.toString();
};

/**
 * Handle external links in WebView
 */
export const handleExternalLink = async (url: string): Promise<boolean> => {
  try {
    // Check if URL is from same domain
    const isSameDomain = url.startsWith(CONFIG.API_URL);

    if (!isSameDomain) {
      // Open in external browser if different domain
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return false; // Don't load in WebView
      }
    }
    return true; // Load in WebView
  } catch (error) {
    console.error('Error handling external link:', error);
    return true;
  }
};

/**
 * Get user agent string for WebView
 */
export const getUserAgentString = (): string => {
  return CONFIG.WEBVIEW.USER_AGENT;
};

/**
 * Log WebView events for debugging
 */
export const logWebViewEvent = (eventName: string, data?: any): void => {
  if (__DEV__) {
    console.log(`[WebView] ${eventName}`, data);
  }
};

/**
 * Check network connectivity
 */
export const checkNetworkConnectivity = (): Promise<boolean> => {
  return new Promise((resolve) => {
    // This would typically use react-native-netinfo
    // For now, we'll do a simple fetch check
    fetch(CONFIG.API_URL, { method: 'HEAD' })
      .then(() => resolve(true))
      .catch(() => resolve(false));
  });
};

/**
 * Retry logic for failed loads
 */
export const createRetryableRequest = async (
  url: string,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<boolean> => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        CONFIG.TIMEOUTS.API_TIMEOUT
      );

      const response = await fetch(url, {
        method: 'HEAD',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return response.ok;
    } catch (error) {
      if (i < maxRetries - 1) {
        await new Promise<void>((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  return false;
};

export default {
  handleWebViewError,
  isValidUrl,
  buildApiUrl,
  handleExternalLink,
  getUserAgentString,
  logWebViewEvent,
  checkNetworkConnectivity,
  createRetryableRequest,
};
