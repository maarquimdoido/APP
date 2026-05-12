import { Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";

type SpendingDonutProps = {
  items: Array<{ name: string; total: number; color: string }>;
};

export function SpendingDonut({ items }: SpendingDonutProps) {
  const pieData = items.map((item) => ({
    value: item.total,
    color: item.color,
    text: "",
  }));

  return (
    <View className="items-center gap-4">
      <PieChart
        data={pieData}
        donut
        innerRadius={54}
        radius={86}
        centerLabelComponent={() => (
          <View className="items-center">
            <Text className="text-xs text-slate-400">Despesas</Text>
            <Text className="text-lg font-semibold text-slate-50">Top categorias</Text>
          </View>
        )}
      />
      <View className="w-full gap-3">
        {items.map((item) => (
          <View key={item.name} className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
              <Text className="text-sm text-slate-300">{item.name}</Text>
            </View>
            <Text className="text-sm font-medium text-slate-50">{item.total.toFixed(0)} EUR</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
