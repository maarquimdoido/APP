import { Text, View } from "react-native";
import { Card } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string;
  hint: string;
};

export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <Card className="flex-1">
      <View className="gap-2">
        <Text className="text-sm text-slate-400">{label}</Text>
        <Text className="text-xl font-semibold text-slate-50">{value}</Text>
        <Text className="text-xs text-slate-500">{hint}</Text>
      </View>
    </Card>
  );
}
