import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";

export function EmptyState({ icon, title, message, actionLabel, onAction, isError }: { icon: keyof typeof Ionicons.glyphMap; title: string; message?: string; actionLabel?: string; onAction?: () => void; isError?: boolean }) {
  const { theme } = useTheme();
  return (
    <View style={styles.root}>
      <Ionicons name={icon} size={52} color={isError ? theme.colors.danger : theme.colors.textFaint} />
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      {message && <Text style={[styles.msg, { color: theme.colors.textMuted }]}>{message}</Text>}
      {actionLabel && onAction && (
        <Pressable onPress={onAction} style={[styles.btn, { borderColor: theme.colors.accent, borderRadius: theme.radius.md }]}>
          <Text style={[styles.btnText, { color: theme.colors.accent }]}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, padding: 32 },
  title: { fontSize: 17, fontWeight: "700", textAlign: "center" },
  msg: { fontSize: 13, lineHeight: 20, textAlign: "center", maxWidth: 300 },
  btn: { marginTop: 8, paddingHorizontal: 20, paddingVertical: 10, borderWidth: 1 },
  btnText: { fontSize: 13, fontWeight: "700" },
});
