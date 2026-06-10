/** Card de cidade com os três indicadores de risco em miniatura. */
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "@/components/Card";
import { RiskBadge } from "@/components/RiskBadge";
import { useTheme } from "@/hooks/useTheme";
import { hexToRgba } from "@/theme";
import type { CityRisk } from "@/types";

interface CityRiskCardProps {
  risk: CityRisk;
  onPress: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function CityRiskCard({ risk, onPress, isFavorite, onToggleFavorite }: CityRiskCardProps) {
  const { theme } = useTheme();
  const { city, overall, environmental, dengue, respiratory, weather } = risk;

  const overallColorMap: Record<string, string> = {
    low: theme.colors.riskLow, moderate: theme.colors.riskModerate,
    high: theme.colors.riskHigh, critical: theme.colors.riskCritical,
  };
  const overallColor = overallColorMap[overall.level];

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.75 : 1 }]}>
      <Card style={{ ...styles.card, borderColor: hexToRgba(overallColor, 0.4) } as any}>
        {/* Cabeçalho */}
        <View style={styles.head}>
          <View style={styles.cityInfo}>
            <Text style={[styles.cityName, { color: theme.colors.text }]}>{city.name}</Text>
            <Text style={[styles.state, { color: theme.colors.textMuted }]}>{city.state}</Text>
          </View>
          <View style={styles.headRight}>
            {weather && (
              <Text style={[styles.temp, { color: theme.colors.textMuted }]}>{Math.round(weather.temperatureC)}°C</Text>
            )}
            {onToggleFavorite && (
              <Pressable onPress={onToggleFavorite} hitSlop={10}>
                <Ionicons name={isFavorite ? "bookmark" : "bookmark-outline"} size={18} color={isFavorite ? theme.colors.accent : theme.colors.textFaint} />
              </Pressable>
            )}
          </View>
        </View>

        {/* Score geral */}
        <View style={[styles.overallRow, { backgroundColor: hexToRgba(overallColor, 0.1), borderRadius: theme.radius.sm }]}>
          <Text style={[styles.overallScore, { color: overallColor }]}>{overall.value}</Text>
          <Text style={[styles.overallLabel, { color: overallColor }]}>Risco {overall.label}</Text>
        </View>

        {/* Mini scores */}
        <View style={styles.scores}>
          <MiniScore label="Ambiental" value={environmental.value} level={environmental.level} theme={theme} />
          <MiniScore label="Dengue" value={dengue.value} level={dengue.level} theme={theme} />
          <MiniScore label="Respiratório" value={respiratory.value} level={respiratory.level} theme={theme} />
        </View>
      </Card>
    </Pressable>
  );
}

function MiniScore({ label, value, level, theme }: { label: string; value: number; level: string; theme: any }) {
  const colorMap: Record<string, string> = {
    low: theme.colors.riskLow, moderate: theme.colors.riskModerate,
    high: theme.colors.riskHigh, critical: theme.colors.riskCritical,
  };
  const color = colorMap[level] ?? theme.colors.textMuted;
  return (
    <View style={styles.miniScore}>
      <Text style={[styles.miniValue, { color }]}>{value}</Text>
      <Text style={[styles.miniLabel, { color: theme.colors.textFaint }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, gap: 12 },
  head: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  cityInfo: { flex: 1, minWidth: 0 },
  cityName: { fontSize: 16, fontWeight: "700" },
  state: { fontSize: 12, marginTop: 1 },
  headRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  temp: { fontSize: 14, fontWeight: "600" },
  overallRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, paddingVertical: 8 },
  overallScore: { fontSize: 28, fontWeight: "800" },
  overallLabel: { fontSize: 13, fontWeight: "700" },
  scores: { flexDirection: "row", justifyContent: "space-between" },
  miniScore: { alignItems: "center", flex: 1 },
  miniValue: { fontSize: 18, fontWeight: "700" },
  miniLabel: { fontSize: 10, textTransform: "uppercase", letterSpacing: 0.3, marginTop: 2, textAlign: "center" },
});
