
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { Palette } from "@/constants/palette";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Palette.background },
          headerTintColor: Palette.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Palette.background },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="camera" options={{ title: "Camera" }} />
        <Stack.Screen name="location" options={{ title: "Location / GPS" }} />
        <Stack.Screen name="document" options={{ title: "Document Picker" }} />
      </Stack>
    </>
  );
}
