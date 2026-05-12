import { View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

type CashflowBarsProps = {
  items: Array<{ label: string; value: number }>;
};

export function CashflowBars({ items }: CashflowBarsProps) {
  return (
    <View className="overflow-hidden">
      <BarChart
        barBorderTopLeftRadius={10}
        barBorderTopRightRadius={10}
        barWidth={24}
        data={items.map((item) => ({
          value: item.value,
          label: item.label,
          frontColor: "#7C3AED",
        }))}
        height={180}
        hideRules
        noOfSections={4}
        spacing={24}
        xAxisColor="#1E293B"
        yAxisColor="#1E293B"
        yAxisTextStyle={{ color: "#64748B" }}
      />
    </View>
  );
}
