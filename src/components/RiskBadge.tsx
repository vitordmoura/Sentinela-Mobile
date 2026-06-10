/**
 * Badge de nível de risco com cor semântica e emoji.
 * É o elemento visual central do Sentinela.
 */
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { hexToRgba } from "@/theme";
import { RISK_LEVEL_EMOJI, RISK_LEVEL_LABEL } from "@/utils/constants";
import type { RiskLevel } from "@/types";

interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  size?: "sm" | "md" | "lg";
}

export function RiskBadge({ level, score, size = "md" }: RiskBadgeProps) {
  const { theme } = useTheme();
  const colorMap: Record<RiskLevel, string> = {
    low: theme.colors.riskLow,
    moderate: theme.colors.riskModerate,
    high: theme.colors.riskHigh,
    critical: theme.colors.riskCritical,
  };
  const color = colorMap[level];
  const fontSize = size === "sm" ? 10 : size === "lg" ? 13 : 11;

  return (
    <View style={[styles.badge, { backgroundColor: hexToRgba(color, 0.15), borderColor: hexToRgba(color, 0.4), borderRadius: theme.radius.pill }]}>
      <Text style={[styles.text, { fontSize, color }]}>
        {RISK_LEVEL_EMOJI[level]} {RISK_LEVEL_LABEL[level]}{score !== undefined ? ` · ${score}` : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, alignSelf: "flex-start" },
  text: { fontWeight: "700", letterSpacing: 0.3 },
});
