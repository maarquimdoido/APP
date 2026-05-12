import { create } from "zustand";
import { AuthUser } from "@/modules/auth/auth.types";

type SessionState = {
  hydrated: boolean;
  biometricEnabled: boolean;
  appUnlocked: boolean;
  isDemoMode: boolean;
  user: AuthUser | null;
  setHydrated: (value: boolean) => void;
  setBiometricEnabled: (value: boolean) => void;
  setAppUnlocked: (value: boolean) => void;
  setDemoMode: (value: boolean) => void;
  setUser: (user: AuthUser | null) => void;
  reset: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  hydrated: false,
  biometricEnabled: false,
  appUnlocked: false,
  isDemoMode: false,
  user: null,
  setHydrated: (hydrated) => set({ hydrated }),
  setBiometricEnabled: (biometricEnabled) => set({ biometricEnabled }),
  setAppUnlocked: (appUnlocked) => set({ appUnlocked }),
  setDemoMode: (isDemoMode) => set({ isDemoMode }),
  setUser: (user) => set({ user }),
  reset: () =>
    set({
      hydrated: true,
      biometricEnabled: false,
      appUnlocked: false,
      isDemoMode: false,
      user: null,
    }),
}));
