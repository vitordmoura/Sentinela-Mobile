import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/useTheme";

interface HeaderProps {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}

export function Header({ title, subtitle, right }: HeaderProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { borderBottomColor: theme.colors.border, paddingTop: insets.top + 10, backgroundColor: theme.colors.surface }]}>
      <View style={[styles.pulse, { backgroundColor: theme.colors.accent }]} />
      <View style={styles.copy}>
        <Text style={[styles.title, { color: theme.colors.accent }]}>{title}</Text>
        {subtitle && <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>{subtitle}</Text>}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 14, borderBottomWidth: 1, gap: 12 },
  pulse: { width: 8, height: 8, borderRadius: 4 },
  copy: { flex: 1, minWidth: 0 },
  title: { fontSize: 20, fontWeight: "800", letterSpacing: 0.5 },
  subtitle: { fontSize: 11, marginTop: 2, letterSpacing: 0.3 },
});
