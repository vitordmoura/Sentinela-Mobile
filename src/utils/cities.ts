import type { City } from "@/types";

/** 20 cidades brasileiras monitoradas, com coordenadas e população. */
export const CITIES: City[] = [
  { id: "sao-paulo",       name: "São Paulo",       state: "SP", lat: -23.55, lon: -46.63, population: 12325000 },
  { id: "rio-de-janeiro",  name: "Rio de Janeiro",  state: "RJ", lat: -22.91, lon: -43.17, population: 6748000  },
  { id: "brasilia",        name: "Brasília",         state: "DF", lat: -15.77, lon: -47.93, population: 3094000  },
  { id: "salvador",        name: "Salvador",         state: "BA", lat: -12.97, lon: -38.50, population: 2900000  },
  { id: "fortaleza",       name: "Fortaleza",        state: "CE", lat: -3.72,  lon: -38.54, population: 2703000  },
  { id: "belo-horizonte",  name: "Belo Horizonte",   state: "MG", lat: -19.92, lon: -43.94, population: 2722000  },
  { id: "manaus",          name: "Manaus",           state: "AM", lat: -3.10,  lon: -60.02, population: 2255000  },
  { id: "curitiba",        name: "Curitiba",         state: "PR", lat: -25.43, lon: -49.27, population: 1963000  },
  { id: "recife",          name: "Recife",           state: "PE", lat: -8.05,  lon: -34.88, population: 1661000  },
  { id: "porto-alegre",    name: "Porto Alegre",     state: "RS", lat: -30.03, lon: -51.23, population: 1492000  },
  { id: "belem",           name: "Belém",            state: "PA", lat: -1.46,  lon: -48.50, population: 1506000  },
  { id: "goiania",         name: "Goiânia",          state: "GO", lat: -16.69, lon: -49.25, population: 1536000  },
  { id: "florianopolis",   name: "Florianópolis",    state: "SC", lat: -27.60, lon: -48.55, population: 537000   },
  { id: "maceio",          name: "Maceió",           state: "AL", lat: -9.67,  lon: -35.74, population: 1025000  },
  { id: "natal",           name: "Natal",            state: "RN", lat: -5.79,  lon: -35.21, population: 890000   },
  { id: "teresina",        name: "Teresina",         state: "PI", lat: -5.09,  lon: -42.80, population: 868000   },
  { id: "campo-grande",    name: "Campo Grande",     state: "MS", lat: -20.44, lon: -54.65, population: 916000   },
  { id: "joao-pessoa",     name: "João Pessoa",      state: "PB", lat: -7.12,  lon: -34.86, population: 817000   },
  { id: "cuiaba",          name: "Cuiabá",           state: "MT", lat: -15.60, lon: -56.10, population: 629000   },
  { id: "porto-velho",     name: "Porto Velho",      state: "RO", lat: -8.76,  lon: -63.90, population: 554000   },
];

export function getCityById(id: string): City | undefined {
  return CITIES.find((c) => c.id === id);
}

export function searchCities(query: string): City[] {
  const q = query.trim().toLowerCase();
  if (!q) return CITIES;
  return CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.state.toLowerCase().includes(q),
  );
}
