import { PropsWithChildren } from "react";
import { ScrollView, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { cn } from "@/utils/cn";

type ScreenProps = PropsWithChildren<{
  scrollable?: boolean;
  contentClassName?: string;
}>;

export function Screen({ children, scrollable = true, contentClassName }: ScreenProps) {
  const content = (
    <View className={cn("flex-1 px-5 pb-8", contentClassName)}>
      {children}
    </View>
  );

  return (
    <LinearGradient colors={["#050816", "#0B1120", "#050816"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top", "left", "right"]} className="flex-1">
        {scrollable ? <ScrollView showsVerticalScrollIndicator={false}>{content}</ScrollView> : content}
      </SafeAreaView>
    </LinearGradient>
  );
}
