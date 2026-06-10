/**
 * Início — Dashboard pessoal.
 *
 * Mostra o score de risco da cidade-base do usuário, alertas ativos,
 * condições climáticas atuais e os três indicadores de saúde pública.
 */

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useMemo } from "react";
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

import { AlertCard } from "@/components/AlertCard";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { RiskGauge } from "@/components/RiskGauge";
import { Skeleton } from "@/components/Skeleton";
import { StatCard } from "@/components/StatCard";
import { useCityRisk } from "@/hooks/useCityRisk";
import { useFavorites } from "@/hooks/useFavorites";
import { useProfile } from "@/hooks/useProfile";
import { useTheme } from "@/hooks/useTheme";
import type { RootStackParamList } from "@/navigation/types";
import { CITIES, getCityById } from "@/utils/cities";
import { WEATHER_CODE_LABEL } from "@/utils/constants";
import { formatRelative } from "@/utils/format";
import { generateAlerts } from "@/utils/alertGenerator";

type Nav = NativeStackNavigationProp<RootStackParamList>;
const DEFAULT_CITY = CITIES[0]!;

export function HomeScreen() {
  const { theme } = useTheme();
  const nav = useNavigation<Nav>();
  const { profile } = useProfile();

  const city = useMemo(
    () => (profile.homeCityId ? getCityById(profile.homeCityId) : null) ?? DEFAULT_CITY,
    [profile.homeCityId],
  );

  const { risk, loading, error, refresh } = useCityRisk(city);

  const alerts = useMemo(
    () => (risk ? generateAlerts(risk, profile).slice(0, 3) : []),
    [risk, profile],
  );

  const wcode = risk?.weather ? (WEATHER_CODE_LABEL[risk.weather.weatherCode] ?? { label: "—", icon: "🌡️" }) : null;

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.bg }}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={false} onRefresh={refresh} tintColor={theme.colors.accent} />}
    >
      <Header
        title="Sentinela"
        subtitle={`Monitorando ${city.name}, ${city.state}`}
        right={
          <Pressable onPress={() => nav.navigate("CityDetail", { cityId: city.id, preloaded: risk ?? undefined })} hitSlop={8}>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.accent} />
          </Pressable>
        }
      />

      <View style={styles.body}>
        {/* Score geral */}
        {loading ? (
          <Card style={styles.block}><Skeleton height={80} /></Card>
        ) : error ? (
          <EmptyState icon="cloud-offline" title="Sem dados" message={error} actionLabel="Tentar novamente" onAction={refresh} isError />
        ) : risk ? (
          <Card accentLeft style={styles.block}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Risco geral — {city.name}</Text>
            <Text style={[styles.updatedAt, { color: theme.colors.textFaint }]}>Atualizado {formatRelative(risk.updatedAt)}</Text>
            <RiskGauge value={risk.overall.value} level={risk.overall.level} label="Score geral" caption={`Ambiental ${risk.environmental.value} · Dengue ${risk.dengue.value} · Respiratório ${risk.respiratory.value}`} />
          </Card>
        ) : null}

        {/* Indicadores rápidos */}
        {risk && (
          <>
            <View style={styles.grid}>
              <StatCard icon="leaf" value={`${risk.environmental.value}`} label="Risco ambiental" tone={risk.environmental.level === "low" ? theme.colors.riskLow : risk.environmental.level === "moderate" ? theme.colors.riskModerate : risk.environmental.level === "high" ? theme.colors.riskHigh : theme.colors.riskCritical} />
              <StatCard icon="bug" value={`${risk.dengue.value}`} label="Risco dengue" tone={risk.dengue.level === "low" ? theme.colors.riskLow : risk.dengue.level === "moderate" ? theme.colors.riskModerate : risk.dengue.level === "high" ? theme.colors.riskHigh : theme.colors.riskCritical} />
            </View>
            <View style={styles.grid}>
              <StatCard icon="fitness" value={`${risk.respiratory.value}`} label="Risco respiratório" tone={risk.respiratory.level === "low" ? theme.colors.riskLow : risk.respiratory.level === "moderate" ? theme.colors.riskModerate : risk.respiratory.level === "high" ? theme.colors.riskHigh : theme.colors.riskCritical} />
              {risk.airQuality && (
                <StatCard icon="cloud" value={`${risk.airQuality.aqi}`} label="AQI — Qualidade do ar" tone={risk.airQuality.aqi > 150 ? theme.colors.danger : risk.airQuality.aqi > 100 ? theme.colors.warning : theme.colors.success} />
              )}
            </View>
          </>
        )}

        {/* Clima atual */}
        {risk?.weather && wcode && (
          <Card style={styles.block}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Condições atuais</Text>
            <View style={styles.weatherRow}>
              <Text style={styles.weatherIcon}>{wcode.icon}</Text>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={[styles.weatherTemp, { color: theme.colors.text }]}>{Math.round(risk.weather.temperatureC)}°C</Text>
                <Text style={[styles.weatherLabel, { color: theme.colors.textMuted }]}>{wcode.label}</Text>
              </View>
              <View style={styles.weatherMeta}>
                <Text style={[styles.metaText, { color: theme.colors.textMuted }]}>💧 {risk.weather.humidity}%</Text>
                <Text style={[styles.metaText, { color: theme.colors.textMuted }]}>☀️ UV {risk.weather.uvIndex}</Text>
                <Text style={[styles.metaText, { color: theme.colors.textMuted }]}>🌧️ {risk.weather.precipitationMm} mm</Text>
              </View>
            </View>
          </Card>
        )}

        {/* Alertas ativos */}
        {alerts.length > 0 && (
          <View style={styles.alertsSection}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>⚠️ Alertas ativos</Text>
            {alerts.map((a) => <AlertCard key={a.id} alert={a} />)}
          </View>
        )}

        {loading && !risk && (
          <Card style={styles.block}>
            <Skeleton height={14} width="50%" />
            <Skeleton height={50} style={{ marginTop: 10 }} />
          </Card>
        )}

        <Text style={[styles.foot, { color: theme.colors.textFaint }]}>
          Fontes: Open-Meteo (clima) · WAQI (qualidade do ar) · Motor preditivo Sentinela
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 32 },
  body: { padding: 16, gap: 12 },
  block: { padding: 16, gap: 10 },
  grid: { flexDirection: "row", gap: 12 },
  sectionTitle: { fontSize: 15, fontWeight: "700" },
  updatedAt: { fontSize: 11, marginTop: -4 },
  alertsSection: { gap: 10 },
  weatherRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 4 },
  weatherIcon: { fontSize: 40 },
  weatherTemp: { fontSize: 30, fontWeight: "800" },
  weatherLabel: { fontSize: 13 },
  weatherMeta: { gap: 4, alignItems: "flex-end" },
  metaText: { fontSize: 12, fontFamily: "monospace" },
  foot: { fontSize: 10, textAlign: "center", lineHeight: 16, marginTop: 4 },
});
