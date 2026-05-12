import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const KEYCHAIN_SERVICE = "pulse-finance";

function getWebStorage() {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

export async function secureSetItem(key: string, value: string) {
  if (Platform.OS === "web") {
    getWebStorage()?.setItem(key, value);
    return;
  }

  return SecureStore.setItemAsync(key, value, {
    keychainService: KEYCHAIN_SERVICE,
  });
}

export async function secureGetItem(key: string) {
  if (Platform.OS === "web") {
    return getWebStorage()?.getItem(key) ?? null;
  }

  return SecureStore.getItemAsync(key, {
    keychainService: KEYCHAIN_SERVICE,
  });
}

export async function secureDeleteItem(key: string) {
  if (Platform.OS === "web") {
    getWebStorage()?.removeItem(key);
    return;
  }

  return SecureStore.deleteItemAsync(key, {
    keychainService: KEYCHAIN_SERVICE,
  });
}
