// app/(tabs)/index.tsx
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { PeriodicTable } from "@/features/periodic-table/periodic-table";
import { router } from "expo-router";
import * as ScreenOrientation from "expo-screen-orientation";
import { SettingsIcon } from "lucide-react-native";
import { useEffect } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

const COLS = 18;
const GAP = 1.5;
const H_PADDING = 16;

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
    };
  }, []);

  const cellSize = Math.max(
    20,
    Math.floor((width - H_PADDING * 2 - (COLS - 1) * GAP) / COLS),
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <ThemedText type="title" lightColor="#611c69" darkColor="#dba7e0">
            Chemverse
          </ThemedText>
          <TouchableOpacity onPress={() => router.push("/settings")}>
            <SettingsIcon size={24} color="#611c69" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tableWrapper}>
        <PeriodicTable cellSize={cellSize} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: "100%",
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 6,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  tableWrapper: {
    flex: 1,
  },
});
