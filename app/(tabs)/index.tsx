import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { router } from "expo-router";
import { SettingsIcon } from "lucide-react-native";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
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

        <ThemedText style={styles.description}>
          Explore chemistry in a simple, interactive way. Learn about atoms,
          molecules, elements, and reactions—all in one kid-friendly app.
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  header: {
    width: "100%",
    alignItems: "flex-start",
    paddingTop: 55,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  description: {
    fontSize: 15,
    marginTop: 5,
  },
});
