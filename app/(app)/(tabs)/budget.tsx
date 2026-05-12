import { Text, View } from "react-native";
import { CreditCard, PiggyBank, WalletCards } from "lucide-react-native";
import { Screen } from "@/components/ui/screen";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { PrimaryButton } from "@/components/ui/primary-button";
import { formatCurrency } from "@/utils/currency";

const accounts = [
  { id: "1", label: "Conta Principal", value: 12440.12, icon: WalletCards },
  { id: "2", label: "Reserva de Emergencia", value: 4800, icon: PiggyBank },
  { id: "3", label: "Cartao Black", value: 1180.32, icon: CreditCard },
];

export default function BudgetPage() {
  return (
    <Screen contentClassName="gap-6 pt-4">
      <SectionHeader
        eyebrow="Carteira"
        title="Contas, saldos e alocacao."
        subtitle="Camada pensada para futuras ligacoes com Open Finance ou APIs bancarias."
      />

      {accounts.map((account) => {
        const Icon = account.icon;
        return (
          <Card key={account.id}>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <View className="rounded-2xl bg-violet-500/15 p-3">
                  <Icon color="#C4B5FD" size={18} />
                </View>
                <View>
                  <Text className="text-sm text-slate-400">{account.label}</Text>
                  <Text className="mt-1 text-xl font-semibold text-slate-50">{formatCurrency(account.value)}</Text>
                </View>
              </View>
              <Text className="text-xs uppercase tracking-[2px] text-slate-500">Seguro</Text>
            </View>
          </Card>
        );
      })}

      <PrimaryButton label="Adicionar conta" variant="secondary" onPress={() => undefined} />
    </Screen>
  );
}
