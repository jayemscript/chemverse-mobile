import { ThemeButton } from "@/components/theme-button";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function SettingsPage() {
  const colorScheme = useColorScheme();
  const textColor = Colors[colorScheme ?? "light"].text;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: Colors[colorScheme ?? "light"].background },
      ]}
    >
      <View style={styles.themeButton}>
        <ThemeButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  themeButton: {
    marginTop: 5,
  },
});
