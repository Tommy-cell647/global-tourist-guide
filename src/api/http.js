import axios from "axios";

export const restCountriesClient = axios.create({
  baseURL: "https://restcountries.com/v3.1",
  timeout: 12000,
});

export const openMeteoClient = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
  timeout: 12000,
});
