import { Text, View } from "react-native";
import { ArrowDownRight, ArrowUpRight, Bell, ShieldCheck } from "lucide-react-native";
import { Card } from "@/components/ui/card";
import { Screen } from "@/components/ui/screen";
import { SectionHeader } from "@/components/ui/section-header";
import { StatCard } from "@/components/ui/stat-card";
import { SpendingDonut } from "@/components/charts/spending-donut";
import { CashflowBars } from "@/components/charts/cashflow-bars";
import { useDashboardOverview } from "@/modules/dashboard/use-dashboard-overview";
import { formatCurrency } from "@/utils/currency";
import { formatFullDate } from "@/utils/date";
import { cn } from "@/utils/cn";
import { useSessionStore } from "@/store/session.store";

export default function DashboardPage() {
  const { data } = useDashboardOverview();
  const { user, isDemoMode } = useSessionStore();

  if (!data) return null;

  return (
    <Screen contentClassName="gap-6 pt-4">
      <View className="flex-row items-start justify-between">
        <SectionHeader
          eyebrow="Dashboard"
          title={`Ola, ${user?.fullName ?? "Andre"}`}
          subtitle="Visao limpa da tua liquidez, gastos e margem de poupanca."
        />
        <View className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <Bell color="#F8FAFC" size={18} />
        </View>
      </View>

      <Card>
        <View className="gap-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm text-slate-400">Patrimonio liquido</Text>
              <Text className="mt-2 text-4xl font-semibold text-slate-50">
                {formatCurrency(data.summary.balance)}
              </Text>
            </View>
            <View className="rounded-full bg-emerald-500/15 px-3 py-2">
              <Text className="text-xs font-medium text-emerald-300">+12.4% mes</Text>
            </View>
          </View>

          <View className="flex-row gap-3">
            <StatCard
              hint="Entradas deste mes"
              label="Receitas"
              value={formatCurrency(data.summary.income)}
            />
            <StatCard
              hint="Saidas controladas"
              label="Despesas"
              value={formatCurrency(data.summary.expenses)}
            />
          </View>

          <View className="flex-row items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
            <ShieldCheck color="#86EFAC" size={18} />
            <Text className="flex-1 text-sm leading-6 text-emerald-100">
              Sessao protegida com SecureStore, fluxo preparado para RLS no Supabase e desbloqueio biometrico.
            </Text>
          </View>
        </View>
      </Card>

      <Card>
        <View className="gap-4">
          <SectionHeader
            eyebrow="Cashflow"
            title="Tendencia mensal"
            subtitle="Comparacao rapida para acompanhar consistencia financeira."
          />
          <CashflowBars items={data.cashflow} />
        </View>
      </Card>

      <Card>
        <View className="gap-4">
          <SectionHeader
            eyebrow="Categorias"
            title="Onde o dinheiro saiu"
            subtitle="Distribuicao de despesas com visual minimalista."
          />
          <SpendingDonut items={data.categorySpend} />
        </View>
      </Card>

      <Card>
        <View className="gap-4">
          <SectionHeader
            eyebrow="Historico"
            title="Transacoes recentes"
            subtitle={isDemoMode ? "Dados demo locais enquanto o Supabase nao estiver configurado." : "Dados sincronizados."}
          />

          {data.transactions.map((transaction) => (
            <View key={transaction.id} className="flex-row items-center justify-between py-2">
              <View className="flex-row items-center gap-3">
                <View
                  className={cn(
                    "rounded-2xl p-3",
                    transaction.type === "income" ? "bg-emerald-500/15" : "bg-rose-500/15",
                  )}
                >
                  {transaction.type === "income" ? (
                    <ArrowDownRight color="#86EFAC" size={18} />
                  ) : (
                    <ArrowUpRight color="#FDA4AF" size={18} />
                  )}
                </View>
                <View>
                  <Text className="text-sm font-medium text-slate-50">{transaction.title}</Text>
                  <Text className="text-xs text-slate-500">{formatFullDate(transaction.occurredAt)}</Text>
                </View>
              </View>

              <Text
                className={cn(
                  "text-sm font-semibold",
                  transaction.type === "income" ? "text-emerald-300" : "text-slate-50",
                )}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </Text>
            </View>
          ))}
        </View>
      </Card>
    </Screen>
  );
}
