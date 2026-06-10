# Sentinela — O Waze da Saúde Pública

> Plataforma inteligente de monitoramento e **previsão de riscos à saúde pública** que integra dados climáticos, ambientais e epidemiológicos em tempo real para antecipar surtos e alertar populações vulneráveis.

---

## Sobre o Projeto

As informações sobre **queimadas**, **qualidade do ar**, **ondas de calor**, **dengue** e **doenças respiratórias** estão dispersas em diferentes órgãos governamentais. O cidadão só descobre que está em risco quando já está sofrendo os efeitos.

O **Sentinela** centraliza, calcula e comunica esses riscos de forma personalizada — **antes que o problema chegue**.

Funciona como o "Waze da Saúde Pública": assim como o Waze avisa sobre congestionamentos à frente, o Sentinela avisa sobre surtos, poluição e ondas de calor antes que você saia de casa.

---

## Funcionalidades

| Tela | O que faz |
|------|-----------|
| 🏠 **Início** | Dashboard pessoal com score de risco da sua cidade, alertas ativos e condições climáticas atuais |
| 🗺️ **Cidades** | Ranking de 20 cidades brasileiras ordenado por risco, com busca e filtros por nível (🔴🟠🟡🟢) |
| ⚠️ **Alertas** | Alertas personalizados gerados com base no seu perfil de saúde (asma, dengue, idoso, etc.) |
| 👤 **Perfil** | Configure condições de saúde, cidade-base, dark mode e preferências |

**Tela de detalhe (cidade):** score por categoria (ambiental, dengue, respiratório), qualidade do ar por poluente (PM2.5, PM10, O₃, NO₂) e alertas específicos.

---

## Motor Preditivo

O diferencial técnico do Sentinela é o **motor de cálculo de risco** local (`src/utils/riskEngine.ts`), que combina dados reais de múltiplas APIs em três scores independentes:

###  Score Ambiental (0–100)
Temperatura extrema + umidade baixa + AQI alto + UV elevado + ausência de chuva

###  Score Dengue (0–100)
Temperatura ótima para Aedes aegypti (25–32°C) + umidade alta + chuvas recentes + sazonalidade brasileira (nov–abr) + base histórica por cidade

###  Score Respiratório (0–100)
Qualidade do ar + ar seco + frente fria + sazonalidade de gripe/bronquiolite (jun–set)

###  Score Geral
`60% × máximo dos três + 40% × média` — prioriza o risco mais crítico.

---

##  APIs Integradas

| API | Dados | Chave |
|-----|-------|-------|
| [Open-Meteo](https://open-meteo.com/) | Temperatura, umidade, UV, precipitação, vento | **Gratuita, sem chave** |
| [WAQI](https://aqicn.org/api/) | Qualidade do ar (AQI, PM2.5, PM10, O₃, NO₂) | Token `demo` (gratuito) |
| [NASA EONET](https://eonet.gsfc.nasa.gov/) | Focos de queimadas em tempo real | **Pública, sem chave** |

---

##  Arquitetura

```
src/
 ├── components/   # UI reutilizável (Card, RiskBadge, RiskGauge, AlertCard, CityRiskCard…)
 ├── screens/      # Início, Cidades, Alertas, Perfil, CityDetail
 ├── navigation/   # Bottom Tabs + Native Stack (tipado)
 ├── services/     # weather, airQuality, fires (Axios + interceptors)
 ├── hooks/        # useCityRisk, useAllCitiesRisk, useProfile, useFavorites…
 ├── contexts/     # ThemeContext, ProfileContext, FavoritesContext
 ├── storage/      # Wrapper tipado do AsyncStorage
 ├── types/        # City, CityRisk, Alert, UserProfile, WeatherData…
 ├── theme/        # Design system dark-navy + teal
 └── utils/        # riskEngine.ts, alertGenerator.ts, cities.ts, format.ts
```

---

##  Como executar

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o projeto
npm start

# 3. Escolha a plataforma
npm run android   # Android (emulador ou Expo Go atualizado)
npm run ios       # iOS (simulador ou Expo Go)
npm run web       # Navegador
```

Verificação de tipos:
```bash
npm run lint   # tsc --noEmit
```

> **Requisito:** Node.js ≥ 20.19.4 e Expo Go atualizado na Play/App Store.

---

##  ODS da ONU

- **ODS 3** — Saúde e bem-estar (monitoramento e prevenção de doenças)
- **ODS 11** — Cidades sustentáveis (defesa civil e alertas urbanos)
- **ODS 13** — Ação climática (integração de dados ambientais)

---

## Integrantes

| Nome | RM |
|------|----|
| Lucas Reis Diniz | RM552838 |
| Thiago Araújo Vieira | RM553477 |
| Vitor de Moura Nascimento | RM553806 |

---

## Referências

- Open-Meteo — https://open-meteo.com/
- World Air Quality Index — https://aqicn.org/api/
- NASA EONET — https://eonet.gsfc.nasa.gov/
- INMET — https://portal.inmet.gov.br/
- DATASUS — https://datasus.saude.gov.br/
