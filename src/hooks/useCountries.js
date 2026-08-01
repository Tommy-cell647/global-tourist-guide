import { useQuery } from "@tanstack/react-query";
import { fetchAllCountries, getLocalCountries } from "../services/countryService";

export function useCountries({ includeApi = false } = {}) {
  return useQuery({
    queryKey: ["countries", includeApi],
    queryFn: includeApi ? fetchAllCountries : async () => getLocalCountries(),
    initialData: getLocalCountries(),
  });
}
