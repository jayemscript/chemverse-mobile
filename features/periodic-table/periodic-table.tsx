// features/periodic-table/periodic-table.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from "react-native";
import { ElementCell } from "./element-cell";
import { getCategoryStyle, CATEGORY_LABELS } from "./element-utils";
import type { Element } from "@/types/element";
import elementsData from "@/data/periodic-table-detailed.json";

const COLS = 18;
const ROWS = 7;
const GAP = 1.5;
const H_PADDING = 16;

interface PeriodicTableProps {
  cellSize?: number;
}

export function PeriodicTable({ cellSize: cellSizeProp }: PeriodicTableProps) {
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const { width } = useWindowDimensions();

  const cellSize =
    cellSizeProp ??
    Math.max(20, Math.floor((width - H_PADDING * 2 - (COLS - 1) * GAP) / COLS));

  const elements = elementsData as Element[];

  const mainElements = elements.filter(
    (e) =>
      !(e.number >= 57 && e.number <= 71) &&
      !(e.number >= 89 && e.number <= 103),
  );
  const lanthanides = elements.filter((e) => e.number >= 57 && e.number <= 71);
  const actinides = elements.filter((e) => e.number >= 89 && e.number <= 103);

  const grid: (Element | null)[][] = Array.from({ length: ROWS }, () =>
    Array(COLS).fill(null),
  );
  for (const el of mainElements) {
    const r = el.ypos - 1;
    const c = el.xpos - 1;
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS) grid[r][c] = el;
  }

  const totalGridW = COLS * cellSize + (COLS - 1) * GAP;
  const uniqueCategories = [...new Set(elements.map((e) => e.category))].filter(
    (c) => CATEGORY_LABELS[c],
  );

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ padding: 8 }}
      >
        <View style={{ width: totalGridW }}>
          {/* Main grid */}
          {grid.map((row, rowIdx) => (
            <View key={rowIdx} style={styles.row}>
              {row.map((el, colIdx) => {
                if (!el && colIdx === 2 && (rowIdx === 5 || rowIdx === 6)) {
                  return (
                    <View
                      key={`ph-${rowIdx}-${colIdx}`}
                      style={[
                        styles.placeholder,
                        { width: cellSize, height: cellSize, margin: GAP / 2 },
                      ]}
                    >
                      <Text style={styles.placeholderText}>
                        {rowIdx === 5 ? "57–71" : "89–103"}
                      </Text>
                    </View>
                  );
                }
                if (!el) {
                  return (
                    <View
                      key={`empty-${rowIdx}-${colIdx}`}
                      style={{
                        width: cellSize,
                        height: cellSize,
                        margin: GAP / 2,
                      }}
                    />
                  );
                }
                return (
                  <ElementCell
                    key={el.number}
                    element={el}
                    cellSize={cellSize}
                    onPress={setSelectedElement}
                  />
                );
              })}
            </View>
          ))}

          {/* Lanthanides / Actinides */}
          <View style={{ marginTop: 6 }}>
            {[
              { label: "Lanthanides", row: lanthanides },
              { label: "Actinides", row: actinides },
            ].map(({ label, row }) => (
              <View key={label} style={styles.fRow}>
                <Text
                  style={[styles.fLabel, { width: cellSize * 3 + GAP * 2 }]}
                >
                  {label}
                </Text>
                <View style={styles.row}>
                  {row.map((el) => (
                    <ElementCell
                      key={el.number}
                      element={el}
                      cellSize={cellSize}
                      onPress={setSelectedElement}
                    />
                  ))}
                </View>
              </View>
            ))}
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            {uniqueCategories.map((cat) => {
              const s = getCategoryStyle(cat);
              return (
                <View
                  key={cat}
                  style={[
                    styles.legendItem,
                    { backgroundColor: s.bg, borderColor: s.border },
                  ]}
                >
                  <Text style={[styles.legendText, { color: s.text }]}>
                    {CATEGORY_LABELS[cat] ?? cat}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Detail modal */}
      <Modal
        transparent
        animationType="fade"
        visible={!!selectedElement}
        onRequestClose={() => setSelectedElement(null)}
      >
        <Pressable
          style={styles.overlay}
          onPress={() => setSelectedElement(null)}
        >
          <Pressable style={styles.modal} onPress={(e) => e.stopPropagation()}>
            {selectedElement &&
              (() => {
                const el = selectedElement;
                const s = getCategoryStyle(el.category);
                return (
                  <>
                    <View
                      style={[
                        styles.modalHeader,
                        { backgroundColor: s.bg, borderBottomColor: s.border },
                      ]}
                    >
                      <Text style={[styles.modalNumber, { color: s.text }]}>
                        {el.number}
                      </Text>
                      <Text style={[styles.modalSymbol, { color: s.text }]}>
                        {el.symbol}
                      </Text>
                      <Text style={[styles.modalName, { color: s.text }]}>
                        {el.name}
                      </Text>
                    </View>
                    <View style={styles.modalBody}>
                      <DetailRow
                        label="Atomic mass"
                        value={`${el.atomic_mass.toFixed(4)} u`}
                      />
                      <DetailRow
                        label="Category"
                        value={CATEGORY_LABELS[el.category] ?? el.category}
                      />
                      <DetailRow label="Phase" value={el.phase} />
                      {el.discovered_by && (
                        <DetailRow
                          label="Discovered by"
                          value={el.discovered_by}
                        />
                      )}
                      {el.electronegativity_pauling != null && (
                        <DetailRow
                          label="Electronegativity"
                          value={String(el.electronegativity_pauling)}
                        />
                      )}
                      {el.density != null && (
                        <DetailRow
                          label="Density"
                          value={`${el.density} g/cm³`}
                        />
                      )}
                      <Text style={styles.modalSummary} numberOfLines={5}>
                        {el.summary}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={styles.closeBtn}
                      onPress={() => setSelectedElement(null)}
                    >
                      <Text style={styles.closeBtnText}>Close</Text>
                    </TouchableOpacity>
                  </>
                );
              })()}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Text style={styles.detailRow}>
      {label}: <Text style={styles.detailValue}>{value}</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row" },
  placeholder: {
    borderWidth: 0.5,
    borderStyle: "dashed",
    borderColor: "#94a3b8",
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
    margin: 0.75,
  },
  placeholderText: { fontSize: 6, color: "#64748b", textAlign: "center" },
  fRow: { flexDirection: "row", alignItems: "center", marginBottom: 1.5 },
  fLabel: {
    fontSize: 7,
    color: "#64748b",
    textAlign: "right",
    paddingRight: 4,
  },
  legend: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  legendItem: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 0.5,
    marginRight: 4,
    marginBottom: 4,
  },
  legendText: { fontSize: 9, fontWeight: "500" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 14,
    width: 300,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  modalHeader: {
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  modalNumber: { fontSize: 12, fontWeight: "500", opacity: 0.7 },
  modalSymbol: { fontSize: 52, fontWeight: "800", lineHeight: 56 },
  modalName: { fontSize: 18, fontWeight: "600" },
  modalBody: { padding: 16 },
  detailRow: { fontSize: 13, color: "#64748b", marginBottom: 4 },
  detailValue: { color: "#1e293b", fontWeight: "600" },
  modalSummary: {
    fontSize: 12,
    color: "#475569",
    marginTop: 8,
    lineHeight: 18,
  },
  closeBtn: {
    backgroundColor: "#611c69",
    margin: 16,
    marginTop: 0,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  closeBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
