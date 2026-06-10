import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useMemo, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";

import { CityCardSkeleton } from "@/components/Skeleton";
import { CityRiskCard } from "@/components/CityRiskCard";
import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { SegmentedControl } from "@/components/SegmentedControl";
import { useAllCitiesRisk } from "@/hooks/useAllCitiesRisk";
import { useDebounce } from "@/hooks/useDebounce";
import { useFavorites } from "@/hooks/useFavorites";
import { useTheme } from "@/hooks/useTheme";
import type { RootStackParamList } from "@/navigation/types";
import type { CityRisk, RiskLevel } from "@/types";

type Nav = NativeStackNavigationProp<RootStackParamList>;
type FilterLevel = "all" | RiskLevel;

const FILTERS = [
  { value: "all" as const, label: "Todas" },
  { value: "critical" as const, label: "🔴 Crítico" },
  { value: "high" as const, label: "🟠 Alto" },
  { value: "moderate" as const, label: "🟡 Moderado" },
  { value: "low" as const, label: "🟢 Baixo" },
];

export function CitiesScreen() {
  const { theme } = useTheme();
  const nav = useNavigation<Nav>();
  const { data, loading, refreshing, error, refresh } = useAllCitiesRisk();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterLevel>("all");
  const dq = useDebounce(query);

  const list = useMemo(() => {
    let out = data as CityRisk[];
    if (filter !== "all") out = out.filter((r) => r.overall.level === filter);
    if (dq) out = out.filter((r) => r.city.name.toLowerCase().includes(dq.toLowerCase()) || r.city.state.toLowerCase().includes(dq.toLowerCase()));
    return out;
  }, [data, filter, dq]);

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.bg }]}>
      <Header title="Cidades" subtitle={`${list.length} cidades monitoradas`} />
      <View style={styles.controls}>
        <SearchBar value={query} onChangeText={setQuery} />
        <SegmentedControl segments={FILTERS} value={filter} onChange={setFilter} scroll />
      </View>
      {loading ? (
        <View style={styles.listPad}>
          {Array.from({ length: 4 }).map((_, i) => <View key={i} style={{ marginBottom: 12 }}><CityCardSkeleton /></View>)}
        </View>
      ) : error ? (
        <EmptyState icon="cloud-offline" title="Erro ao carregar" message={error} actionLabel="Tentar novamente" onAction={refresh} isError />
      ) : (
        <FlatList
          data={list}
          keyExtractor={(r) => r.city.id}
          contentContainerStyle={styles.listPad}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={theme.colors.accent} />}
          renderItem={({ item }) => (
            <CityRiskCard
              risk={item}
              onPress={() => nav.navigate("CityDetail", { cityId: item.city.id, preloaded: item })}
              isFavorite={isFavorite(item.city.id)}
              onToggleFavorite={() => toggleFavorite(item.city)}
            />
          )}
          ListEmptyComponent={<EmptyState icon="search" title="Nenhuma cidade encontrada" message="Ajuste a busca ou o filtro." />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  controls: { padding: 16, gap: 10 },
  listPad: { paddingHorizontal: 16, paddingBottom: 24, flexGrow: 1 },
});
