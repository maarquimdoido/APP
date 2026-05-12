import { Text, View } from "react-native";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <View className="gap-1">
      {eyebrow ? <Text className="text-xs uppercase tracking-[2px] text-violet-300">{eyebrow}</Text> : null}
      <Text className="text-2xl font-semibold text-slate-50">{title}</Text>
      {subtitle ? <Text className="text-sm leading-6 text-slate-400">{subtitle}</Text> : null}
    </View>
  );
}
