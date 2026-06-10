import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";

export function SearchBar({ value, onChangeText, placeholder = "Buscar cidade…" }: { value: string; onChangeText: (t: string) => void; placeholder?: string }) {
  const { theme } = useTheme();
  return (
    <View style={[styles.root, { backgroundColor: theme.colors.surface, borderColor: theme.colors.borderMid, borderRadius: theme.radius.md }]}>
      <Ionicons name="search" size={16} color={theme.colors.textMuted} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={theme.colors.textFaint} style={[styles.input, { color: theme.colors.text }]} autoCorrect={false} autoCapitalize="none" />
      {value.length > 0 && <Pressable onPress={() => onChangeText("")} hitSlop={8}><Ionicons name="close-circle" size={18} color={theme.colors.textMuted} /></Pressable>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, height: 44, borderWidth: 1 },
  input: { flex: 1, fontSize: 14, padding: 0 },
});
