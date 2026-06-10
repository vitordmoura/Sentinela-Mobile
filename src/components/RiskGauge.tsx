import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import type { RiskLevel } from "@/types";

interface RiskGaugeProps {
  value: number;
  level: RiskLevel;
  label: string;
  caption?: string;
}

export function RiskGauge({ value, level, label, caption }: RiskGaugeProps) {
  const { theme } = useTheme();
  const anim = useRef(new Animated.Value(0)).current;

  const colorMap: Record<RiskLevel, string> = {
    low: theme.colors.riskLow, moderate: theme.colors.riskModerate,
    high: theme.colors.riskHigh, critical: theme.colors.riskCritical,
  };
  const color = colorMap[level];
  const clamped = Math.max(0, Math.min(1, value / 100));

  useEffect(() => {
    Animated.timing(anim, { toValue: clamped, duration: 1000, useNativeDriver: false }).start();
  }, [anim, clamped]);

  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });

  return (
    <View style={styles.root}>
      <View style={styles.head}>
        <Text style={[styles.label, { color: theme.colors.textMuted }]}>{label}</Text>
        <Text style={[styles.score, { color }]}>{Math.round(value)}<Text style={[styles.max, { color: theme.colors.textFaint }]}>/100</Text></Text>
      </View>
      <View style={[styles.track, { backgroundColor: theme.colors.surface2 }]}>
        <Animated.View style={[styles.fill, { width, backgroundColor: color }]} />
        {/* Marcadores de faixa */}
        {[30, 55, 75].map((pct) => (
          <View key={pct} style={[styles.marker, { left: `${pct}%` as any, backgroundColor: theme.colors.border }]} />
        ))}
      </View>
      {caption && <Text style={[styles.caption, { color: theme.colors.textFaint }]}>{caption}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: 8 },
  head: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  label: { fontSize: 12, letterSpacing: 0.5, textTransform: "uppercase" },
  score: { fontSize: 26, fontWeight: "800" },
  max: { fontSize: 12, fontWeight: "400" },
  track: { height: 10, borderRadius: 5, overflow: "hidden", position: "relative" },
  fill: { position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 5 },
  marker: { position: "absolute", top: 0, bottom: 0, width: 1 },
  caption: { fontSize: 12, lineHeight: 17 },
});
