import { PropsWithChildren } from "react";
import { View } from "react-native";
import { BlurView } from "expo-blur";
import { cn } from "@/utils/cn";

type CardProps = PropsWithChildren<{
  className?: string;
  contentClassName?: string;
}>;

export function Card({ children, className, contentClassName }: CardProps) {
  return (
    <View className={cn("overflow-hidden rounded-3xl border border-white/10 bg-white/5", className)}>
      <BlurView intensity={18} tint="dark">
        <View className={cn("p-4", contentClassName)}>{children}</View>
      </BlurView>
    </View>
  );
}
