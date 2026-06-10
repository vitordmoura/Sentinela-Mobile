import { Ionicons } from "@expo/vector-icons";
import { DarkTheme, DefaultTheme, NavigationContainer, type Theme as NavTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { useTheme } from "@/hooks/useTheme";
import type { RootStackParamList, TabParamList } from "@/navigation/types";
import { CityDetailScreen } from "@/screens/CityDetailScreen";
import { AlertsScreen } from "@/screens/AlertsScreen";
import { CitiesScreen } from "@/screens/CitiesScreen";
import { HomeScreen } from "@/screens/HomeScreen";
import { ProfileScreen } from "@/screens/ProfileScreen";

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TAB_ICONS: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
  Inicio: "pulse", Cidades: "map", Alertas: "notifications", Perfil: "person",
};

function Tabs() {
  const { theme } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textFaint,
        tabBarStyle: { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        tabBarIcon: ({ color, size }) => <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} options={{ title: "Início" }} />
      <Tab.Screen name="Cidades" component={CitiesScreen} />
      <Tab.Screen name="Alertas" component={AlertsScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { theme, mode } = useTheme();
  const base = mode === "dark" ? DarkTheme : DefaultTheme;
  const navTheme: NavTheme = { ...base, colors: { ...base.colors, primary: theme.colors.accent, background: theme.colors.bg, card: theme.colors.surface, text: theme.colors.text, border: theme.colors.border } };
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: theme.colors.surface }, headerTintColor: theme.colors.accent, headerTitleStyle: { color: theme.colors.text }, contentStyle: { backgroundColor: theme.colors.bg } }}>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="CityDetail" component={CityDetailScreen} options={{ title: "Painel da Cidade" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
