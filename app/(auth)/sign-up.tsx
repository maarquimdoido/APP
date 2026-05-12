import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { router } from "expo-router";
import { LockKeyhole, Mail, MoveLeft, UserRound } from "lucide-react-native";
import { Screen } from "@/components/ui/screen";
import { SectionHeader } from "@/components/ui/section-header";
import { TextField } from "@/components/ui/text-field";
import { PrimaryButton } from "@/components/ui/primary-button";
import { Card } from "@/components/ui/card";
import { authService } from "@/modules/auth/auth.service";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    try {
      setLoading(true);
      await authService.signUp({ fullName, email, password });
      Alert.alert("Conta criada", "Agora podes iniciar sessao com as tuas credenciais.");
      router.replace("/(auth)/sign-in");
    } catch (error) {
      Alert.alert("Nao foi possivel criar conta", "Valida os dados e confirma a ligacao com o Supabase.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen contentClassName="justify-center gap-8 pt-8">
      <SectionHeader
        eyebrow="Onboarding"
        title="Criar cofre financeiro."
        subtitle="Estrutura pronta para autenticacao, biometria e futuras integracoes bancarias."
      />

      <Card contentClassName="gap-6">
        <View className="gap-4">
          <TextField
            autoCapitalize="words"
            icon={UserRound}
            label="Nome completo"
            placeholder="Andre Guimaraes"
            value={fullName}
            onChangeText={setFullName}
          />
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
            placeholder="Minimo 8 caracteres"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View className="mt-6 gap-3">
          <PrimaryButton label="Criar conta" loading={loading} onPress={handleSignUp} />
          <PrimaryButton label="Voltar" icon={MoveLeft} variant="ghost" onPress={() => router.back()} />
        </View>

        <Text className="mt-5 text-center text-xs leading-5 text-slate-500">
          Em producao, recomenda-se exigir confirmacao de email, rate limiting e validacao com RLS no Supabase.
        </Text>
      </Card>
    </Screen>
  );
}
