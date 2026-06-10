import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "@/components/Card";
import { useTheme } from "@/hooks/useTheme";

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
  tone?: string;
  onPress?: () => void;
}

export function StatCard({ icon, value, label, tone, onPress }: StatCardProps) {
  const { theme } = useTheme();
  const color = tone ?? theme.colors.accent;
  const inner = (
    <Card accentLeft style={styles.card}>
      <Ionicons name={icon} size={18} color={color} style={styles.icon} />
      <Text style={[styles.value, { color: theme.colors.text }]} numberOfLines={1}>{value}</Text>
      <Text style={[styles.label, { color: theme.colors.textMuted }]} numberOfLines={2}>{label}</Text>
    </Card>
  );
  if (!onPress) return inner;
  return <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1, minWidth: 0 }]}>{inner}</Pressable>;
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, padding: 14, paddingLeft: 18, gap: 4, minHeight: 96 },
  icon: { marginBottom: 4 },
  value: { fontSize: 22, fontWeight: "800" },
  label: { fontSize: 11, letterSpacing: 0.3, textTransform: "uppercase" },
});
