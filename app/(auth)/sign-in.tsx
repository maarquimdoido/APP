import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { Link, router } from "expo-router";
import * as LocalAuthentication from "expo-local-authentication";
import { Fingerprint, LockKeyhole, Mail, MoveRight } from "lucide-react-native";
import { Screen } from "@/components/ui/screen";
import { SectionHeader } from "@/components/ui/section-header";
import { TextField } from "@/components/ui/text-field";
import { PrimaryButton } from "@/components/ui/primary-button";
import { Card } from "@/components/ui/card";
import { authService } from "@/modules/auth/auth.service";
import { setBiometricPreference } from "@/lib/storage/preferences";
import { useSessionStore } from "@/store/session.store";

export default function SignInPage() {
  const [email, setEmail] = useState("demo@pulse.finance");
  const [password, setPassword] = useState("12345678");
  const [loading, setLoading] = useState(false);
  const { biometricEnabled, setAppUnlocked, setBiometricEnabled, setDemoMode, setUser, user } = useSessionStore();

  async function handleSignIn() {
    try {
      setLoading(true);
      const auth = await authService.signIn({ email, password });
      setUser(auth.user);
      setDemoMode(auth.isDemoMode);

      const hardware = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      const shouldEnableBiometric = hardware && enrolled;

      if (shouldEnableBiometric) {
        await setBiometricPreference(true);
        setBiometricEnabled(true);
      }

      setAppUnlocked(true);
      router.replace("/(app)/(tabs)");
    } catch (error) {
      Alert.alert("Nao foi possivel entrar", "Confirma as credenciais do Supabase e tenta novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleBiometricUnlock() {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Unlock Pulse Finance",
      cancelLabel: "Cancelar",
      disableDeviceFallback: false,
    });

    if (!result.success) {
      Alert.alert("Biometria nao validada", "Tenta novamente para desbloquear a sessao.");
      return;
    }

    setAppUnlocked(true);
    router.replace("/(app)/(tabs)");
  }

  return (
    <Screen contentClassName="justify-center gap-8 pt-8">
      <View className="gap-8">
        <SectionHeader
          eyebrow="Pulse Finance"
          title="A tua central financeira privada."
          subtitle="Autenticacao segura, biometria local e uma experiencia moderna pronta para crescer."
        />

        <Card contentClassName="gap-5">
          <View className="gap-4">
            <TextField
              autoCapitalize="none"
              icon={Mail}
              keyboardType="email-address"
              label="Email"
              placeholder="voce@exemplo.com"
              value={email}
              onChangeText={setEmail}
            />
            <TextField
              icon={LockKeyhole}
              label="Password"
              placeholder="A tua password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <PrimaryButton label="Entrar com seguranca" loading={loading} icon={MoveRight} onPress={handleSignIn} />

          {user && biometricEnabled ? (
            <PrimaryButton
              label="Desbloquear com biometria"
              icon={Fingerprint}
              variant="secondary"
              onPress={handleBiometricUnlock}
            />
          ) : null}

          <Text className="text-center text-sm leading-6 text-slate-400">
            Ainda nao tens conta?{" "}
            <Link href="/(auth)/sign-up" className="font-medium text-violet-300">
              Criar conta
            </Link>
          </Text>
        </Card>

        <Text className="text-center text-xs leading-5 text-slate-500">
          Se as variaveis do Supabase nao estiverem configuradas, o app entra em modo demo local para facilitar o
          desenvolvimento inicial.
        </Text>
      </View>
    </Screen>
  );
}
