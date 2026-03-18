// hooks/useOTAUpdate.ts
import { useEffect } from "react";
import { Alert } from "react-native";

export function useOTAUpdate() {
  useEffect(() => {
    if (__DEV__) return; //  exits before any import happens

    async function checkForUpdate() {
      try {
        const Updates = await import("expo-updates"); //  lazy, only runs in prod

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
