import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USER_KEY = 'currentUser';

const isWeb = Platform.OS === 'web';

// NOTE: On web, tokens are stored in localStorage, which is NOT encrypted.
// This is acceptable for local development/testing but is a known trade-off.
// Native platforms (iOS/Android) use SecureStore, which IS encrypted (Keychain/Keystore).

export const saveTokens = async (accessToken, refreshToken) => {
  if (isWeb) {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  } else {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
  }
};

export const getAccessToken = async () => {
  if (isWeb) {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }
  return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
};

export const getRefreshToken = async () => {
  if (isWeb) {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }
  return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
};

export const saveUser = async (user) => {
  const userJson = JSON.stringify(user);
  if (isWeb) {
    localStorage.setItem(USER_KEY, userJson);
  } else {
    await SecureStore.setItemAsync(USER_KEY, userJson);
  }
};

export const getUser = async () => {
  let userJson;
  if (isWeb) {
    userJson = localStorage.getItem(USER_KEY);
  } else {
    userJson = await SecureStore.getItemAsync(USER_KEY);
  }
  return userJson ? JSON.parse(userJson) : null;
};

export const clearTokens = async () => {
  if (isWeb) {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } else {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
    await SecureStore.deleteItemAsync(USER_KEY);
  }
};
