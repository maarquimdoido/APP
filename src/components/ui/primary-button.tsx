import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { LucideIcon } from "lucide-react-native";
import { cn } from "@/utils/cn";

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  icon?: LucideIcon;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "ghost";
};

export function PrimaryButton({
  label,
  onPress,
  icon: Icon,
  disabled,
  loading,
  variant = "primary",
}: PrimaryButtonProps) {
  const palette = {
    primary: "bg-violet-600 border-violet-500",
    secondary: "bg-white/10 border-white/10",
    ghost: "bg-transparent border-white/10",
  }[variant];

  return (
    <Pressable
      className={cn(
        "h-14 flex-row items-center justify-center rounded-2xl border",
        palette,
        disabled && "opacity-50",
      )}
      disabled={disabled || loading}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="#F8FAFC" />
      ) : (
        <View className="flex-row items-center gap-2">
          {Icon ? <Icon color="#F8FAFC" size={18} /> : null}
          <Text className="text-base font-semibold text-slate-50">{label}</Text>
        </View>
      )}
    </Pressable>
  );
}
