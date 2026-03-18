import FontAwesome from "@expo/vector-icons/FontAwesome";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { ComponentProps } from "react";
import { OpaqueColorValue, Platform, StyleProp, TextStyle } from "react-native";

// Only the SF Symbols you care about
type IconSymbolName =
  | "house.fill"
  | "paperplane.fill"
  | "chevron.left.forwardslash.chevron.right"
  | "book.fill"
  | "questionmark.circle.fill"
  | "gamecontroller.circle.fill"
  | "flask.fill"
  | "chevron.right";

type IconMappingEntry = {
  material?: ComponentProps<typeof MaterialIcons>["name"];
  fontAwesome?: ComponentProps<typeof FontAwesome>["name"];
  ionicons?: ComponentProps<typeof Ionicons>["name"];
};

type IconMapping = Record<IconSymbolName, IconMappingEntry>;

// Map SF Symbols → icon sets
const MAPPING: IconMapping = {
  "house.fill": { material: "home", fontAwesome: "home", ionicons: "home" },
  "paperplane.fill": {
    material: "send",
    fontAwesome: "send",
    ionicons: "send",
  },
  "chevron.left.forwardslash.chevron.right": {
    material: "code",
    fontAwesome: "code",
    ionicons: "code-slash",
  },
  "chevron.right": {
    material: "code",
    fontAwesome: "code",
    ionicons: "code-slash",
  },
  "book.fill": { material: "book", fontAwesome: "book", ionicons: "book" },
  "questionmark.circle.fill": {
    material: "help",
    fontAwesome: "question-circle",
    ionicons: "help-circle",
  },
  "gamecontroller.circle.fill": {
    material: "gamepad",
    fontAwesome: "gamepad",
    ionicons: "game-controller",
  },
  "flask.fill": {
    material: "science",
    fontAwesome: "flask",
    ionicons: "flask",
  },
};

// Cross-platform icon component
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  type = "auto",
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  type?: "material" | "fontAwesome" | "ionicons" | "auto";
}) {
  let IconComponent: React.ComponentType<any>;
  let iconName: string | undefined;

  if (type !== "auto") {
    IconComponent =
      type === "fontAwesome"
        ? FontAwesome
        : type === "ionicons"
          ? Ionicons
          : MaterialIcons;
    iconName = MAPPING[name][type];
  } else if (Platform.OS === "ios") {
    IconComponent = MaterialIcons; // could replace with SF Symbols library if needed
    iconName = MAPPING[name].material;
  } else {
    IconComponent = MaterialIcons; // Android/web default
    iconName = MAPPING[name].material;
  }

  if (!iconName) return null;

  return (
    <IconComponent name={iconName} size={size} color={color} style={style} />
  );
}
