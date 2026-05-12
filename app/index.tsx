import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useSessionStore } from "@/store/session.store";
import { Screen } from "@/components/ui/screen";

export default function IndexPage() {
  const { appUnlocked, hydrated, user } = useSessionStore();

  if (!hydrated) {
    return (
      <Screen scrollable={false} contentClassName="items-center justify-center">
        <View className="items-center gap-4">
          <ActivityIndicator color="#A78BFA" size="large" />
        </View>
      </Screen>
    );
  }

  if (!user) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  if (!appUnlocked) {
    return <Redirect href="/(auth)/unlock" />;
  }

  return <Redirect href="/(app)/(tabs)" />;
}
