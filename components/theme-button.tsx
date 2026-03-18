import { useThemeColor } from "@/hooks/use-theme-color";
import { useThemeStore, type ThemePreference } from "@/stores/theme-store";
import { Moon, Sun, SunMoon } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Option = { value: ThemePreference; label: string; Icon: typeof Sun };

const OPTIONS: Option[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: SunMoon },
];

export function ThemeButton() {
  const { preference, setPreference } = useThemeStore();

  const tint = useThemeColor({}, "tint");
  const background = useThemeColor({}, "background");
  const icon = useThemeColor({}, "icon");

  return (
    <View
      style={[
        styles.track,
        { backgroundColor: icon + "22", borderColor: icon + "33" },
      ]}
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = preference === value;
        return (
          <Pressable
            key={value}
            onPress={() => setPreference(value)}
            style={[
              styles.segment,
              active && { backgroundColor: background },
              active && styles.segmentActive,
            ]}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            accessibilityLabel={`${label} theme`}
          >
            <Icon
              size={14}
              color={active ? tint : icon}
              strokeWidth={active ? 2.5 : 1.8}
            />
            <Text
              style={[
                styles.label,
                { color: active ? tint : icon },
                active && styles.labelActive,
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: 1,
    padding: 3,
    alignSelf: "flex-start",
  },
  segment: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6, // was 10
    // margin: 5,        // ← REMOVE this, it breaks tight fit
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 9, // was 2 — needs to match track radius minus padding
    elevation: 0, // inactive: no elevation
  },
  segmentActive: {
    borderRadius: 9,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 2, // active: lift it
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    letterSpacing: 0.1,
  },
  labelActive: {
    fontWeight: "700",
  },
});
