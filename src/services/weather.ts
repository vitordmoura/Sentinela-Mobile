import type { WeatherData } from "@/types";
import { createHttp } from "./http";

const http = createHttp("https://api.open-meteo.com");

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const { data } = await http.get("/v1/forecast", {
    params: {
      latitude: lat,
      longitude: lon,
      current: "temperature_2m,relative_humidity_2m,precipitation,uv_index,wind_speed_10m,weather_code,is_day",
      timezone: "auto",
    },
  });
  const c = data.current;
  return {
    temperatureC: Math.round(c.temperature_2m * 10) / 10,
    humidity: Math.round(c.relative_humidity_2m),
    precipitationMm: Math.round(c.precipitation * 10) / 10,
    uvIndex: Math.round(c.uv_index * 10) / 10,
    windKmh: Math.round(c.wind_speed_10m),
    weatherCode: Number(c.weather_code),
    isDay: c.is_day === 1,
  };
}
