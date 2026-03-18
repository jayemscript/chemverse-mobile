// hooks/useOTAUpdate.ts
import * as Updates from "expo-updates";
import { useEffect } from "react";
import { Alert } from "react-native";
import Constants, { ExecutionEnvironment } from "expo-constants";

// expo-updates native module doesn't exist in Expo Go
const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

export function useOTAUpdate() {
  useEffect(() => {
    if (__DEV__ || isExpoGo) return; // skip in Expo Go and dev Metro

    async function checkForUpdate() {
      try {
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          await Updates.fetchUpdateAsync();
          Alert.alert(
            "Update Available",
            "A new version is ready. Restart to apply?",
            [
              { text: "Later", style: "cancel" },
              { text: "Restart", onPress: () => Updates.reloadAsync() },
            ],
          );
        }
      } catch (e) {
        console.warn("OTA check failed:", e);
      }
    }

    checkForUpdate();
  }, []);
}
