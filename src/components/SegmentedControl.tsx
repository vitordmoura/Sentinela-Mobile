import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";

export interface Segment<T extends string> { value: T; label: string; }

export function SegmentedControl<T extends string>({ segments, value, onChange, scroll }: { segments: Segment<T>[]; value: T; onChange: (v: T) => void; scroll?: boolean }) {
  const { theme } = useTheme();
  const items = segments.map((seg) => {
    const active = seg.value === value;
    return (
      <Pressable key={seg.value} onPress={() => onChange(seg.value)} style={[styles.seg, { backgroundColor: active ? theme.colors.accent : theme.colors.surface, borderColor: active ? theme.colors.accent : theme.colors.borderMid, borderRadius: theme.radius.sm }]}>
        <Text style={[styles.label, { color: active ? theme.colors.onAccent : theme.colors.textMuted }]}>{seg.label}</Text>
      </Pressable>
    );
  });
  if (scroll) return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>{items}</ScrollView>;
  return <View style={styles.row}>{items}</View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8 },
  seg: { paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1 },
  label: { fontSize: 12, fontWeight: "700" },
});
