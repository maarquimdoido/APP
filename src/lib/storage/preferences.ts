import { secureDeleteItem, secureGetItem, secureSetItem } from "@/lib/storage/secure-storage";

const BIOMETRIC_KEY = "biometric-enabled";

export async function getBiometricPreference() {
  const value = await secureGetItem(BIOMETRIC_KEY);
  return value === "true";
}

export async function setBiometricPreference(enabled: boolean) {
  if (enabled) {
    return secureSetItem(BIOMETRIC_KEY, "true");
  }

  return secureDeleteItem(BIOMETRIC_KEY);
}
