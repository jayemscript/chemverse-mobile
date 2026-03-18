// features/periodic-table/element-cell-rn.tsx
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { getCategoryStyle } from "./element-utils";
import type { Element } from "@/types/element";

interface ElementCellProps {
  element: Element;
  cellSize: number;
  onPress?: (element: Element) => void;
}

export function ElementCell({ element, cellSize, onPress }: ElementCellProps) {
  const style = getCategoryStyle(element.category);

  const fs = {
    number: Math.max(5, cellSize * 0.22),
    symbol: Math.max(8, cellSize * 0.32),
    name: Math.max(4, cellSize * 0.16),
  };

  return (
    <TouchableOpacity
      onPress={() => onPress?.(element)}
      activeOpacity={0.75}
      style={[
        styles.cell,
        {
          width: cellSize,
          height: cellSize,
          backgroundColor: style.bg,
          borderColor: style.border,
        },
      ]}
    >
      <Text style={[styles.number, { fontSize: fs.number, color: style.text }]}>
        {element.number}
      </Text>
      <Text style={[styles.symbol, { fontSize: fs.symbol, color: style.text }]}>
        {element.symbol}
      </Text>
      <Text
        numberOfLines={1}
        style={[styles.name, { fontSize: fs.name, color: style.text }]}
      >
        {element.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cell: {
    borderWidth: 0.5,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
    padding: 1,
    margin: 0.75,
  },
  number: {
    opacity: 0.7,
    fontVariant: ["tabular-nums"],
  },
  symbol: {
    fontWeight: "700",
  },
  name: {
    textAlign: "center",
    width: "100%",
    paddingHorizontal: 1,
    opacity: 0.75,
  },
});
