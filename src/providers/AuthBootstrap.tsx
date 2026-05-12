import { PropsWithChildren, useEffect } from "react";
import * as LocalAuthentication from "expo-local-authentication";
import { authService } from "@/modules/auth/auth.service";
import { getBiometricPreference } from "@/lib/storage/preferences";
import { useSessionStore } from "@/store/session.store";

export function AuthBootstrap({ children }: PropsWithChildren) {
  const {
    biometricEnabled,
    hydrated,
    setAppUnlocked,
    setBiometricEnabled,
    setDemoMode,
    setHydrated,
    setUser,
  } = useSessionStore();

  useEffect(() => {
    async function bootstrap() {
      const [prefersBiometric, session] = await Promise.all([
        getBiometricPreference(),
        authService.getSession(),
      ]);

      setBiometricEnabled(prefersBiometric);
      setDemoMode(session.isDemoMode);
      setUser(session.user);
      setAppUnlocked(!prefersBiometric || !session.user);
      setHydrated(true);
    }

    bootstrap();

    const { data } = authService.onAuthStateChange((nextSession) => {
      if (!nextSession?.user?.email) {
        setUser(null);
        setAppUnlocked(false);
        return;
      }

      setUser({
        id: nextSession.user.id,
        email: nextSession.user.email,
        fullName:
          (nextSession.user.user_metadata.full_name as string | undefined) ??
          (nextSession.user.user_metadata.name as string | undefined) ??
          "User",
      });
    });

    return () => data.subscription.unsubscribe();
  }, [setAppUnlocked, setBiometricEnabled, setDemoMode, setHydrated, setUser]);

  useEffect(() => {
    if (!hydrated || !biometricEnabled) return;
    if (!useSessionStore.getState().user) return;

    async function unlock() {
      const hardware = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hardware || !enrolled) {
        setAppUnlocked(true);
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Unlock Pulse Finance",
        cancelLabel: "Later",
        disableDeviceFallback: false,
      });

      setAppUnlocked(result.success);
    }

    unlock();
  }, [biometricEnabled, hydrated, setAppUnlocked]);

  return <>{children}</>;
}
