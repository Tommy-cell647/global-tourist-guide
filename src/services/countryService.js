import { restCountriesClient } from "../api/http";
import { countries } from "../data/countries";

export async function fetchAllCountries() {
  const { data } = await restCountriesClient.get("/all", {
    params: { fields: "name,capital,region,subregion,flags,cca3,latlng,population,area,currencies,languages,timezones,idd,car,coatOfArms" },
  });

  return data
    .map((country) => ({
      id: country.cca3?.toLowerCase(),
      name: country.name?.common,
      officialName: country.name?.official,
      continent: country.region || "Other",
      capital: country.capital?.[0] || "N/A",
      flag: country.flags?.png,
      coordinates: country.latlng || [0, 0],
      population: country.population?.toLocaleString(),
      area: `${country.area?.toLocaleString()} km2`,
      languages: Object.values(country.languages || {}),
      currency: Object.values(country.currencies || {})[0]?.name || "N/A",
      timezone: country.timezones?.[0] || "N/A",
      callingCode: `${country.idd?.root || ""}${country.idd?.suffixes?.[0] || ""}`,
      domain: country.tld?.[0] || "N/A",
      drivingSide: country.car?.side || "N/A",
      safetyLabel: "Placeholder",
      safetyScore: 60,
      dailyBudget: 95,
      tags: [country.region, country.subregion].filter(Boolean),
      attractions: ["City highlights", "Museums", "Local markets"],
      foods: [],
      facts: ["Expanded country metadata is loaded from REST Countries. Tourism fields can be enriched by API or editorial data."],
      placeholder: true,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getLocalCountries() {
  return countries;
}

export function findCountry(idOrName) {
  const key = idOrName?.toLowerCase();
  return countries.find((country) => country.id === key || country.name.toLowerCase() === key);
}

export function searchCountries(query, list = countries) {
  const needle = query.trim().toLowerCase();
  if (!needle) return list;
  return list.filter((country) =>
    [
      country.name,
      country.capital,
      country.continent,
      country.currency,
      country.climate,
      ...(country.languages || []),
      ...(country.attractions || []),
      ...(country.tags || []),
      ...(country.foods || []).map((food) => food.name),
    ]
      .join(" ")
      .toLowerCase()
      .includes(needle),
  );
}
