import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { useOTAUpdate } from "@/hooks/useOTAUpdate";
import { useAppFonts } from "@/hooks/use-fonts"; 

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  useOTAUpdate();
  const colorScheme = useColorScheme();
  const fontsLoaded = useAppFonts(); 

  if (!fontsLoaded) return null; 

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </ThemeProvider>
  );
}
