import { useColorScheme as useSystemColorScheme } from "react-native";
import { useThemeStore } from "@/stores/theme-store";

export function useColorScheme() {
  const systemScheme = useSystemColorScheme();
  const { preference } = useThemeStore();

  if (preference === "system") return systemScheme ?? "light";
  return preference;
}
