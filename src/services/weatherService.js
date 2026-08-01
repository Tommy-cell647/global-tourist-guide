import { openMeteoClient } from "../api/http";

export async function fetchCurrentWeather([latitude, longitude]) {
  const { data } = await openMeteoClient.get("/forecast", {
    params: {
      latitude,
      longitude,
      current: "temperature_2m,relative_humidity_2m,wind_speed_10m",
      daily: "sunrise,sunset",
      timezone: "auto",
    },
  });
  return data;
}
