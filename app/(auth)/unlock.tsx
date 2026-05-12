import { Alert, Text, View } from "react-native";
import { router } from "expo-router";
import * as LocalAuthentication from "expo-local-authentication";
import { Fingerprint, LogOut, ShieldCheck } from "lucide-react-native";
import { Screen } from "@/components/ui/screen";
import { SectionHeader } from "@/components/ui/section-header";
import { PrimaryButton } from "@/components/ui/primary-button";
import { Card } from "@/components/ui/card";
import { authService } from "@/modules/auth/auth.service";
import { useSessionStore } from "@/store/session.store";

export default function UnlockPage() {
  const { reset, setAppUnlocked, user } = useSessionStore();

  async function handleUnlock() {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Unlock Pulse Finance",
      cancelLabel: "Cancelar",
      disableDeviceFallback: false,
    });

    if (!result.success) {
      Alert.alert("Falha na autenticacao", "Nao foi possivel confirmar a biometria.");
      return;
    }

    setAppUnlocked(true);
    router.replace("/(app)/(tabs)");
  }

  async function handleUseAnotherAccount() {
    await authService.signOut();
    reset();
    router.replace("/(auth)/sign-in");
  }

  return (
    <Screen contentClassName="justify-center gap-8 pt-8">
      <SectionHeader
        eyebrow="Seguranca"
        title="Desbloqueia o teu cofre."
        subtitle={`Sessao local encontrada para ${user?.email ?? "a tua conta"}.`}
      />

      <Card contentClassName="gap-5">
        <View className="items-center gap-4 py-4">
          <View className="rounded-[28px] bg-violet-500/15 p-5">
            <Fingerprint color="#C4B5FD" size={30} />
          </View>
          <Text className="text-center text-sm leading-6 text-slate-400">
            Usa Face ID ou impressao digital para reabrir o painel financeiro sem expor credenciais.
          </Text>
        </View>

        <View className="flex-row items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
          <ShieldCheck color="#86EFAC" size={18} />
          <Text className="flex-1 text-sm leading-6 text-emerald-100">
            Tokens persistidos em armazenamento seguro e desbloqueio local antes de mostrar dados sensiveis.
          </Text>
        </View>

        <PrimaryButton label="Desbloquear agora" icon={Fingerprint} onPress={handleUnlock} />
        <PrimaryButton label="Entrar com outra conta" icon={LogOut} variant="ghost" onPress={handleUseAnotherAccount} />
      </Card>
    </Screen>
  );
}
