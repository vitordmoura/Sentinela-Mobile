import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useLayoutEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { AlertCard } from "@/components/AlertCard";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { RiskBadge } from "@/components/RiskBadge";
import { RiskGauge } from "@/components/RiskGauge";
import { Skeleton } from "@/components/Skeleton";
import { useCityRisk } from "@/hooks/useCityRisk";
import { useFavorites } from "@/hooks/useFavorites";
import { useProfile } from "@/hooks/useProfile";
import { useTheme } from "@/hooks/useTheme";
import type { RootStackParamList } from "@/navigation/types";
import { getCityById } from "@/utils/cities";
import { AQI_LABEL, WEATHER_CODE_LABEL } from "@/utils/constants";
import { formatRelative } from "@/utils/format";
import { generateAlerts } from "@/utils/alertGenerator";

type Nav = NativeStackNavigationProp<RootStackParamList>;
type DetailRoute = RouteProp<RootStackParamList, "CityDetail">;

export function CityDetailScreen() {
  const { theme } = useTheme();
  const nav = useNavigation<Nav>();
  const { cityId, preloaded } = useRoute<DetailRoute>().params;
  const city = getCityById(cityId);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { profile } = useProfile();

  const { risk, loading, error, refresh } = useCityRisk(city ?? getCityById("sao-paulo")!);
  const activeRisk = risk ?? preloaded ?? null;
  const fav = city ? isFavorite(city.id) : false;

  const alerts = activeRisk ? generateAlerts(activeRisk, profile) : [];
  const wcode = activeRisk?.weather ? (WEATHER_CODE_LABEL[activeRisk.weather.weatherCode] ?? { label: "—", icon: "🌡️" }) : null;

  useLayoutEffect(() => {
    nav.setOptions({
      title: city?.name ?? "Cidade",
      headerRight: () => city ? (
        <Pressable onPress={() => toggleFavorite(city)} hitSlop={10}>
          <Ionicons name={fav ? "bookmark" : "bookmark-outline"} size={22} color={fav ? theme.colors.accent : theme.colors.textMuted} />
        </Pressable>
      ) : null,
    });
  }, [nav, city, fav, toggleFavorite, theme]);

  if (!city) return <EmptyState icon="alert-circle" title="Cidade não encontrada" isError />;

  return (
    <ScrollView style={{ backgroundColor: theme.colors.bg }} contentContainerStyle={styles.content}>
      {/* Scores */}
      {loading && !activeRisk ? (
        <Card style={styles.block}><Skeleton height={80} /></Card>
      ) : activeRisk ? (
        <>
          <Card accentLeft style={styles.block}>
            <View style={styles.cityHead}>
              <Text style={[styles.cityName, { color: theme.colors.text }]}>{city.name} — {city.state}</Text>
              <RiskBadge level={activeRisk.overall.level} score={activeRisk.overall.value} size="lg" />
            </View>
            <Text style={[styles.updated, { color: theme.colors.textFaint }]}>Atualizado {formatRelative(activeRisk.updatedAt)}</Text>
            <RiskGauge value={activeRisk.overall.value} level={activeRisk.overall.level} label="Score geral de risco" />
          </Card>

          <Card style={styles.block}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Scores por categoria</Text>
            <ScoreRow label="🌿 Ambiental" score={activeRisk.environmental} />
            <Divider />
            <ScoreRow label="🦟 Dengue" score={activeRisk.dengue} />
            <Divider />
            <ScoreRow label="🫁 Respiratório" score={activeRisk.respiratory} />
          </Card>

          {/* Clima */}
          {activeRisk.weather && wcode && (
            <Card style={styles.block}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Condições climáticas</Text>
              <View style={styles.weatherRow}>
                <Text style={styles.weatherIcon}>{wcode.icon}</Text>
                <Text style={[styles.weatherTemp, { color: theme.colors.text }]}>{Math.round(activeRisk.weather.temperatureC)}°C</Text>
                <Text style={[styles.weatherLabel, { color: theme.colors.textMuted }]}>{wcode.label}</Text>
              </View>
              <View style={styles.weatherGrid}>
                {[
                  { icon: "💧", label: "Umidade", val: `${activeRisk.weather.humidity}%` },
                  { icon: "🌧️", label: "Precipitação", val: `${activeRisk.weather.precipitationMm} mm` },
                  { icon: "☀️", label: "Índice UV", val: String(activeRisk.weather.uvIndex) },
                  { icon: "💨", label: "Vento", val: `${activeRisk.weather.windKmh} km/h` },
                ].map((item) => (
                  <View key={item.label} style={[styles.weatherItem, { backgroundColor: theme.colors.surface2, borderColor: theme.colors.border, borderRadius: theme.radius.sm }]}>
                    <Text style={styles.weatherEmoji}>{item.icon}</Text>
                    <Text style={[styles.weatherItemVal, { color: theme.colors.text }]}>{item.val}</Text>
                    <Text style={[styles.weatherItemLabel, { color: theme.colors.textMuted }]}>{item.label}</Text>
                  </View>
                ))}
              </View>
            </Card>
          )}

          {/* Qualidade do ar */}
          {activeRisk.airQuality && (
            <Card style={styles.block}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Qualidade do ar</Text>
              <View style={styles.aqiRow}>
                <Text style={[styles.aqiValue, { color: activeRisk.airQuality.aqi > 150 ? theme.colors.danger : activeRisk.airQuality.aqi > 100 ? theme.colors.warning : theme.colors.success }]}>{activeRisk.airQuality.aqi}</Text>
                <Text style={[styles.aqiLabel, { color: theme.colors.textMuted }]}>AQI — {AQI_LABEL[activeRisk.airQuality.level]}</Text>
              </View>
              <View style={styles.pollutants}>
                {[
                  { label: "PM2.5", val: activeRisk.airQuality.pm25 },
                  { label: "PM10",  val: activeRisk.airQuality.pm10  },
                  { label: "O₃",    val: activeRisk.airQuality.o3    },
                  { label: "NO₂",   val: activeRisk.airQuality.no2   },
                ].map((p) => (
                  <View key={p.label} style={[styles.pollutant, { backgroundColor: theme.colors.surface2, borderRadius: theme.radius.sm }]}>
                    <Text style={[styles.pollutantLabel, { color: theme.colors.textMuted }]}>{p.label}</Text>
                    <Text style={[styles.pollutantVal, { color: theme.colors.text }]}>{Math.round(p.val)}</Text>
                  </View>
                ))}
              </View>
            </Card>
          )}

          {/* Alertas */}
          {alerts.length > 0 && (
            <View style={styles.block}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>⚠️ Alertas para esta cidade</Text>
              <View style={styles.alertList}>{alerts.map((a) => <AlertCard key={a.id} alert={a} />)}</View>
            </View>
          )}
        </>
      ) : error ? (
        <EmptyState icon="cloud-offline" title="Erro" message={error} actionLabel="Tentar novamente" onAction={refresh} isError />
      ) : null}
    </ScrollView>
  );
}

function ScoreRow({ label, score }: { label: string; score: { value: number; level: string; label: string } }) {
  const { theme } = useTheme();
  const colorMap: Record<string, string> = { low: theme.colors.riskLow, moderate: theme.colors.riskModerate, high: theme.colors.riskHigh, critical: theme.colors.riskCritical };
  const color = colorMap[score.level] ?? theme.colors.accent;
  return (
    <View style={styles.scoreRow}>
      <Text style={[styles.scoreLabel, { color: theme.colors.text }]}>{label}</Text>
      <View style={styles.scoreRight}>
        <Text style={[styles.scoreValue, { color }]}>{score.value}/100</Text>
        <RiskBadge level={score.level as any} size="sm" />
      </View>
    </View>
  );
}

function Divider() {
  const { theme } = useTheme();
  return <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />;
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  block: { padding: 16, gap: 10 },
  cityHead: { gap: 8 },
  cityName: { fontSize: 18, fontWeight: "800" },
  updated: { fontSize: 11, marginTop: -4 },
  sectionTitle: { fontSize: 15, fontWeight: "700" },
  scoreRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  scoreLabel: { fontSize: 14, flex: 1, minWidth: 0 },
  scoreRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  scoreValue: { fontSize: 14, fontWeight: "700", fontFamily: "monospace" },
  divider: { height: 1, marginVertical: 2 },
  weatherRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  weatherIcon: { fontSize: 40 },
  weatherTemp: { fontSize: 30, fontWeight: "800" },
  weatherLabel: { fontSize: 13 },
  weatherGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 },
  weatherItem: { flex: 1, minWidth: "44%", padding: 10, alignItems: "center", borderWidth: 1 },
  weatherEmoji: { fontSize: 20 },
  weatherItemVal: { fontSize: 16, fontWeight: "700", marginTop: 4 },
  weatherItemLabel: { fontSize: 10, textTransform: "uppercase", marginTop: 2 },
  aqiRow: { flexDirection: "row", alignItems: "baseline", gap: 12 },
  aqiValue: { fontSize: 42, fontWeight: "800" },
  aqiLabel: { fontSize: 14 },
  pollutants: { flexDirection: "row", gap: 8, marginTop: 4 },
  pollutant: { flex: 1, padding: 10, alignItems: "center" },
  pollutantLabel: { fontSize: 11, fontWeight: "700" },
  pollutantVal: { fontSize: 16, fontWeight: "800", marginTop: 4 },
  alertList: { gap: 10 },
});
