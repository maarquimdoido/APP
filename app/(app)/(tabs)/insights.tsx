import { Text, View } from "react-native";
import { BrainCircuit, Shield, TrendingUp } from "lucide-react-native";
import { Screen } from "@/components/ui/screen";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";

const insights = [
  {
    id: "1",
    title: "Taxa de poupanca forte",
    body: "Mantens mais de 60% do rendimento mensal preservado. Bom ponto de partida para automacoes futuras.",
    icon: TrendingUp,
  },
  {
    id: "2",
    title: "Camada de risco pronta",
    body: "A estrutura separa autenticacao, armazenamento seguro e regras de negocio para facilitar auditoria.",
    icon: Shield,
  },
  {
    id: "3",
    title: "Base para IA financeira",
    body: "A modularizacao permite encaixar depois previsao de fluxo, scoring e categorizacao automatica.",
    icon: BrainCircuit,
  },
];

export default function InsightsPage() {
  return (
    <Screen contentClassName="gap-6 pt-4">
      <SectionHeader
        eyebrow="Insights"
        title="Leituras do teu comportamento."
        subtitle="Espaco preparado para analytics, alertas inteligentes e recomendacoes futuras."
      />

      {insights.map((insight) => {
        const Icon = insight.icon;
        return (
          <Card key={insight.id}>
            <View className="gap-4">
              <View className="flex-row items-center gap-3">
                <View className="rounded-2xl bg-white/5 p-3">
                  <Icon color="#C4B5FD" size={18} />
                </View>
                <Text className="text-lg font-semibold text-slate-50">{insight.title}</Text>
              </View>
              <Text className="text-sm leading-6 text-slate-400">{insight.body}</Text>
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}
