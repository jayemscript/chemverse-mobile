import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export function useAppFonts() {
  const [fontsLoaded] = useFonts({
    "KodeMono-Regular": require("../assets/fonts/KodeMono-Regular.ttf"),
    "KodeMono-Medium": require("../assets/fonts/KodeMono-Medium.ttf"),
    "KodeMono-SemiBold": require("../assets/fonts/KodeMono-SemiBold.ttf"),
    "KodeMono-Bold": require("../assets/fonts/KodeMono-Bold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  return fontsLoaded;
}
