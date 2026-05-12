import "react-native-gesture-handler";
import "../global.css";
import { Stack } from "expo-router";
import { AppProviders } from "@/providers/AppProviders";
import { AuthBootstrap } from "@/providers/AuthBootstrap";

export default function RootLayout() {
  return (
    <AppProviders>
      <AuthBootstrap>
        <Stack screenOptions={{ headerShown: false, animation: "fade" }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(app)" />
        </Stack>
      </AuthBootstrap>
    </AppProviders>
  );
}
