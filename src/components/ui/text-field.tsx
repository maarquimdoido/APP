import { Text, TextInput, View } from "react-native";
import { LucideIcon } from "lucide-react-native";

type TextFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "sentences" | "words";
  icon?: LucideIcon;
};

export function TextField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType = "default",
  autoCapitalize = "none",
  icon: Icon,
}: TextFieldProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm text-slate-400">{label}</Text>
      <View className="h-14 flex-row items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4">
        {Icon ? <Icon color="#94A3B8" size={18} /> : null}
        <TextInput
          autoCapitalize={autoCapitalize}
          className="flex-1 text-base text-slate-50"
          keyboardType={keyboardType}
          placeholder={placeholder}
          placeholderTextColor="#64748B"
          secureTextEntry={secureTextEntry}
          value={value}
          onChangeText={onChangeText}
        />
      </View>
    </View>
  );
}
