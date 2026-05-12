import { Alert, Switch, Text, View } from "react-native";
import { router } from "expo-router";
import { Fingerprint, LogOut, ShieldCheck } from "lucide-react-native";
import { Screen } from "@/components/ui/screen";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { PrimaryButton } from "@/components/ui/primary-button";
import { setBiometricPreference } from "@/lib/storage/preferences";
import { authService } from "@/modules/auth/auth.service";
import { useSessionStore } from "@/store/session.store";

export default function ProfilePage() {
  const { biometricEnabled, isDemoMode, reset, setBiometricEnabled, user } = useSessionStore();

  async function handleToggleBiometric(value: boolean) {
    try {
      await setBiometricPreference(value);
      setBiometricEnabled(value);
    } catch (error) {
      Alert.alert("Nao foi possivel atualizar", "Tenta novamente dentro de instantes.");
    }
  }

  async function handleSignOut() {
    await authService.signOut();
    reset();
    router.replace("/(auth)/sign-in");
  }

  return (
    <Screen contentClassName="gap-6 pt-4">
      <SectionHeader
        eyebrow="Perfil"
        title={user?.fullName ?? "Utilizador"}
        subtitle={user?.email ?? "Sem email configurado"}
      />

      <Card>
        <View className="gap-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="rounded-2xl bg-violet-500/15 p-3">
                <Fingerprint color="#C4B5FD" size={18} />
              </View>
              <View>
                <Text className="text-sm font-medium text-slate-50">Desbloqueio biometrico</Text>
                <Text className="text-xs text-slate-500">Face ID ou impressao digital</Text>
              </View>
            </View>
            <Switch
              thumbColor="#F8FAFC"
              trackColor={{ false: "#334155", true: "#7C3AED" }}
              value={biometricEnabled}
              onValueChange={handleToggleBiometric}
            />
          </View>

          <View className="flex-row items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <ShieldCheck color="#86EFAC" size={18} />
            <Text className="flex-1 text-sm leading-6 text-slate-400">
              {isDemoMode
                ? "Modo demo ativo. Configura o Supabase para sessao real, refresh token e politicas RLS."
                : "Supabase ligado. Mantem RLS, rotacao de chaves e auditoria de acessos ativos em producao."}
            </Text>
          </View>
        </View>
      </Card>

      <PrimaryButton label="Terminar sessao" icon={LogOut} variant="secondary" onPress={handleSignOut} />
    </Screen>
  );
}
