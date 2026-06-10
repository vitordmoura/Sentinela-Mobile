/**
 * Card de alerta personalizado. Usa gradiente de cor conforme a severidade.
 */
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { hexToRgba } from "@/theme";
import type { Alert, AlertSeverity } from "@/types";
import { formatRelative } from "@/utils/format";

const SEVERITY_ICON: Record<AlertSeverity, keyof typeof Ionicons.glyphMap> = {
  info: "information-circle",
  warning: "warning",
  danger: "alert-circle",
  critical: "nuclear",
};

interface AlertCardProps {
  alert: Alert;
  onPress?: () => void;
}

export function AlertCard({ alert, onPress }: AlertCardProps) {
  const { theme } = useTheme();
  const colorMap: Record<AlertSeverity, string> = {
    info: theme.colors.accent,
    warning: theme.colors.riskModerate,
    danger: theme.colors.riskHigh,
    critical: theme.colors.riskCritical,
  };
  const color = colorMap[alert.severity];

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}>
      <View style={[styles.root, { backgroundColor: hexToRgba(color, 0.08), borderColor: hexToRgba(color, 0.3), borderRadius: theme.radius.lg }]}>
        {!alert.read && <View style={[styles.unread, { backgroundColor: color }]} />}
        <View style={[styles.iconWrap, { backgroundColor: hexToRgba(color, 0.15), borderRadius: theme.radius.sm }]}>
          <Ionicons name={SEVERITY_ICON[alert.severity]} size={20} color={color} />
        </View>
        <View style={styles.body}>
          <View style={styles.topRow}>
            <Text style={[styles.title, { color: theme.colors.text }]} numberOfLines={1}>{alert.title}</Text>
            <Text style={[styles.time, { color: theme.colors.textFaint }]}>{formatRelative(alert.createdAt)}</Text>
          </View>
          <Text style={[styles.message, { color: theme.colors.textMuted }]} numberOfLines={3}>{alert.message}</Text>
          <Text style={[styles.city, { color }]}>📍 {alert.cityName}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "row", padding: 14, gap: 12, borderWidth: 1, alignItems: "flex-start" },
  unread: { position: "absolute", top: 14, right: 14, width: 8, height: 8, borderRadius: 4 },
  iconWrap: { width: 40, height: 40, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  body: { flex: 1, minWidth: 0, gap: 4 },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 14, fontWeight: "700", flex: 1, minWidth: 0 },
  time: { fontSize: 11, marginLeft: 8 },
  message: { fontSize: 13, lineHeight: 19 },
  city: { fontSize: 11, fontWeight: "700", marginTop: 2 },
});
