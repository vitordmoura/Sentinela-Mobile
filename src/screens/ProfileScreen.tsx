/**
 * Perfil — configuração de condições de saúde, cidade-base e preferências.
 * Quanto mais preciso o perfil, mais relevantes os alertas.
 */

import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Card } from "@/components/Card";
import { Header } from "@/components/Header";
import { useProfile } from "@/hooks/useProfile";
import { useTheme } from "@/hooks/useTheme";
import { hexToRgba } from "@/theme";
import { CITIES } from "@/utils/cities";
import { CONDITION_ICON, CONDITION_LABEL } from "@/utils/constants";
import type { HealthCondition } from "@/types";
import { clearAll } from "@/storage/storage";

const ALL_CONDITIONS: HealthCondition[] = ["asma", "bronquite", "dpoc", "rinite", "idoso", "gestante", "crianca", "diabetes", "cardiaco"];

export function ProfileScreen() {
  const { theme, mode, toggleMode } = useTheme();
  const { profile, setName, toggleCondition, setHomeCity, toggleNotifications } = useProfile();
  const [nameDraft, setNameDraft] = useState(profile.name);

  const confirmClear = () => {
    Alert.alert("Limpar dados", "Isso remove todo o perfil e dados locais.", [
      { text: "Cancelar", style: "cancel" },
      { text: "Limpar", style: "destructive", onPress: () => clearAll() },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.bg }]}>
      <Header title="Perfil" subtitle="Personalize seus alertas de saúde" />
      <ScrollView contentContainerStyle={styles.content}>

        {/* Identificação */}
        <SectionLabel text="Identificação" />
        <Card accentLeft style={styles.card}>
          <Text style={[styles.fieldLabel, { color: theme.colors.textMuted }]}>Seu nome</Text>
          <TextInput
            value={nameDraft}
            onChangeText={setNameDraft}
            onBlur={() => setName(nameDraft)}
            placeholder="Como devo te chamar?"
            placeholderTextColor={theme.colors.textFaint}
            style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.borderMid, borderRadius: theme.radius.sm, backgroundColor: theme.colors.bg }]}
          />
        </Card>

        {/* Condições de saúde */}
        <SectionLabel text="Condições de saúde" />
        <Card style={styles.card}>
          <Text style={[styles.hint, { color: theme.colors.textMuted }]}>
            Selecione suas condições para receber alertas personalizados.
          </Text>
          <View style={styles.conditions}>
            {ALL_CONDITIONS.map((c) => {
              const selected = profile.conditions.includes(c);
              return (
                <Pressable
                  key={c}
                  onPress={() => toggleCondition(c)}
                  style={[styles.condChip, {
                    backgroundColor: selected ? hexToRgba(theme.colors.accent, 0.18) : theme.colors.surface2,
                    borderColor: selected ? theme.colors.accent : theme.colors.border,
                    borderRadius: theme.radius.md,
                  }]}
                >
                  <Text style={styles.condEmoji}>{CONDITION_ICON[c]}</Text>
                  <Text style={[styles.condLabel, { color: selected ? theme.colors.accent : theme.colors.textMuted }]}>
                    {CONDITION_LABEL[c]}
                  </Text>
                  {selected && <Ionicons name="checkmark-circle" size={14} color={theme.colors.accent} />}
                </Pressable>
              );
            })}
          </View>
        </Card>

        {/* Cidade base */}
        <SectionLabel text="Cidade de referência" />
        <Card style={styles.card}>
          <Text style={[styles.hint, { color: theme.colors.textMuted }]}>Exibida no dashboard principal.</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cityRow}>
            {CITIES.map((city) => {
              const active = profile.homeCityId === city.id;
              return (
                <Pressable
                  key={city.id}
                  onPress={() => setHomeCity(city.id)}
                  style={[styles.cityChip, {
                    backgroundColor: active ? theme.colors.accent : theme.colors.surface2,
                    borderRadius: theme.radius.sm,
                  }]}
                >
                  <Text style={[styles.cityChipText, { color: active ? theme.colors.onAccent : theme.colors.textMuted }]}>
                    {city.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </Card>

        {/* Aparência */}
        <SectionLabel text="Aparência" />
        <Card accentLeft style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="moon" size={18} color={theme.colors.accent} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[styles.rowLabel, { color: theme.colors.text }]}>Modo escuro</Text>
            </View>
            <Switch value={mode === "dark"} onValueChange={toggleMode} trackColor={{ true: theme.colors.accent, false: theme.colors.borderMid }} thumbColor="#fff" />
          </View>
          <Divider />
          <View style={styles.row}>
            <Ionicons name="notifications" size={18} color={theme.colors.accent} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[styles.rowLabel, { color: theme.colors.text }]}>Notificações</Text>
            </View>
            <Switch value={profile.notificationsEnabled} onValueChange={toggleNotifications} trackColor={{ true: theme.colors.accent, false: theme.colors.borderMid }} thumbColor="#fff" />
          </View>
        </Card>

        {/* Sobre */}
        <SectionLabel text="Sobre" />
        <Card style={styles.card}>
          <Text style={[styles.aboutTitle, { color: theme.colors.text }]}>Sentinela</Text>
          <Text style={[styles.aboutText, { color: theme.colors.textMuted }]}>
            Plataforma de monitoramento e previsão de riscos à saúde pública. Integra dados climáticos, qualidade do ar e modelos epidemiológicos para antecipar surtos e alertar populações vulneráveis.
          </Text>
          <Text style={[styles.version, { color: theme.colors.textFaint }]}>v1.0.0 · Expo SDK 55 · Global Solution FIAP</Text>
          <Pressable onPress={confirmClear} style={styles.clearBtn}>
            <Ionicons name="trash-outline" size={16} color={theme.colors.danger} />
            <Text style={[styles.clearText, { color: theme.colors.danger }]}>Limpar dados locais</Text>
          </Pressable>
        </Card>

        {/* Integrantes */}
        <SectionLabel text="Integrantes" />
        <Card style={styles.card}>
          {[
            { name: "Lucas Reis Diniz",          rm: "RM552838" },
            { name: "Thiago Araújo Vieira",      rm: "RM553477" },
            { name: "Vitor de Moura Nascimento", rm: "RM553806" },
          ].map((m) => (
            <View key={m.rm} style={styles.member}>
              <Text style={[styles.memberName, { color: theme.colors.text }]}>{m.name}</Text>
              <Text style={[styles.memberRm, { color: theme.colors.accent }]}>{m.rm}</Text>
            </View>
          ))}
        </Card>

      </ScrollView>
    </View>
  );
}

function SectionLabel({ text }: { text: string }) {
  const { theme } = useTheme();
  return <Text style={[styles.sectionLabel, { color: theme.colors.textMuted }]}>{text}</Text>;
}

function Divider() {
  const { theme } = useTheme();
  return <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 16, gap: 6, paddingBottom: 40 },
  card: { padding: 16, gap: 10 },
  sectionLabel: { fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "monospace", marginTop: 14, marginBottom: 4 },
  fieldLabel: { fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 },
  hint: { fontSize: 13, lineHeight: 18 },
  input: { height: 44, borderWidth: 1, paddingHorizontal: 12, fontSize: 14 },
  conditions: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  condChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1 },
  condEmoji: { fontSize: 16 },
  condLabel: { fontSize: 13, fontWeight: "600" },
  cityRow: { flexDirection: "row", gap: 8 },
  cityChip: { paddingHorizontal: 14, paddingVertical: 8 },
  cityChipText: { fontSize: 12, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  rowLabel: { fontSize: 14, fontWeight: "600" },
  divider: { height: 1, marginVertical: 4 },
  aboutTitle: { fontSize: 18, fontWeight: "800" },
  aboutText: { fontSize: 13, lineHeight: 20 },
  version: { fontSize: 11, fontFamily: "monospace" },
  clearBtn: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 4 },
  clearText: { fontSize: 14, fontWeight: "700" },
  member: { paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: "rgba(0,0,0,0.08)" },
  memberName: { fontSize: 14, fontWeight: "600" },
  memberRm: { fontSize: 12, fontFamily: "monospace", marginTop: 2 },
});
