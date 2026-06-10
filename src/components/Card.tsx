import React from "react";
import { StyleSheet, View, type ViewStyle } from "react-native";
import { useTheme } from "@/hooks/useTheme";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  accentLeft?: boolean;
}

export function Card({ children, style, accentLeft }: CardProps) {
  const { theme } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.lg }, style]}>
      {accentLeft && <View style={[styles.accentBar, { backgroundColor: theme.colors.accent }]} />}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, overflow: "hidden" },
  accentBar: { position: "absolute", left: 0, top: 0, bottom: 0, width: 3 },
});
