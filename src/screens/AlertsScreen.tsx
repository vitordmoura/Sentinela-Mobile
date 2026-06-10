/**
 * Alertas — exibe alertas gerados para todas as cidades monitoradas
 * com base no perfil de saúde do usuário.
 */

import React, { useMemo } from "react";
import { RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

import { AlertCard } from "@/components/AlertCard";
import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { SegmentedControl } from "@/components/SegmentedControl";
import { useAllCitiesRisk } from "@/hooks/useAllCitiesRisk";
import { useProfile } from "@/hooks/useProfile";
import { useTheme } from "@/hooks/useTheme";
import type { Alert, AlertSeverity } from "@/types";
import { generateAlerts } from "@/utils/alertGenerator";
import { useState } from "react";

type SeverityFilter = "all" | AlertSeverity;

const FILTERS = [
  { value: "all" as const, label: "Todos" },
  { value: "critical" as const, label: "🔴 Crítico" },
  { value: "danger" as const, label: "🟠 Perigo" },
  { value: "warning" as const, label: "🟡 Atenção" },
  { value: "info" as const, label: "ℹ️ Info" },
];

export function AlertsScreen() {
  const { theme } = useTheme();
  const { profile } = useProfile();
  const { data, loading, refreshing, refresh } = useAllCitiesRisk();
  const [filter, setFilter] = useState<SeverityFilter>("all");

  const allAlerts: Alert[] = useMemo(() => {
    const list: Alert[] = [];
    for (const risk of data) list.push(...generateAlerts(risk, profile));
    list.sort((a, b) => {
      const order: AlertSeverity[] = ["critical", "danger", "warning", "info"];
      return order.indexOf(a.severity) - order.indexOf(b.severity);
    });
    return filter === "all" ? list : list.filter((a) => a.severity === filter);
  }, [data, profile, filter]);

  const unreadCount = allAlerts.filter((a) => !a.read).length;

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.bg }]}>
      <Header
        title="Alertas"
        subtitle={unreadCount > 0 ? `${unreadCount} alerta(s) não lido(s)` : "Sem alertas não lidos"}
      />
      <View style={styles.controls}>
        <SegmentedControl segments={FILTERS} value={filter} onChange={setFilter} scroll />
      </View>
      {loading && data.length === 0 ? (
        <EmptyState icon="notifications-outline" title="Carregando alertas…" />
      ) : allAlerts.length === 0 ? (
        <EmptyState
          icon={profile.conditions.length === 0 ? "person-outline" : "checkmark-circle"}
          title={profile.conditions.length === 0 ? "Configure seu perfil" : "Nenhum alerta ativo"}
          message={
            profile.conditions.length === 0
              ? "Adicione suas condições de saúde na aba Perfil para receber alertas personalizados."
              : "Ótima notícia! As cidades monitoradas não apresentam riscos relevantes para o seu perfil agora."
          }
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={theme.colors.accent} />}
        >
          {allAlerts.map((a) => <AlertCard key={a.id} alert={a} />)}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  controls: { paddingHorizontal: 16, paddingVertical: 12 },
  list: { padding: 16, gap: 12, paddingBottom: 32 },
});
