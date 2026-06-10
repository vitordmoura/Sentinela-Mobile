import type { NavigatorScreenParams } from "@react-navigation/native";
import type { City, CityRisk } from "@/types";

export type TabParamList = {
  Inicio: undefined;
  Cidades: undefined;
  Alertas: undefined;
  Perfil: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  CityDetail: { cityId: string; preloaded?: CityRisk };
};
