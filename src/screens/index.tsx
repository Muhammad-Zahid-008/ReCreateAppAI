import React from 'react';
import { WebViewScreen } from './WebViewScreen';

const RECREATE_API_URL = 'https://recreateapp.lovable.app';

export const DashboardScreen: React.FC = () => {
  return <WebViewScreen initialUrl={`${RECREATE_API_URL}/dashboard`} />;
};

export const InputsScreen: React.FC = () => {
  return <WebViewScreen initialUrl={`${RECREATE_API_URL}/`} />;
};

export const RecreateScreen: React.FC = () => {
  return <WebViewScreen initialUrl={`${RECREATE_API_URL}/recreate`} />;
};

export const ProfileScreen: React.FC = () => {
  return <WebViewScreen initialUrl={`${RECREATE_API_URL}/profile`} />;
};
