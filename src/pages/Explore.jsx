import { useMemo, useState } from "react";
import PageTransition from "../components/common/PageTransition";
import CountrySearch from "../components/country/CountrySearch";
import CountryCard from "../components/country/CountryCard";
import EmptyState from "../components/common/EmptyState";
import { useCountries } from "../hooks/useCountries";
import { searchCountries } from "../services/countryService";

export default function Explore() {
  const { data: countryList } = useCountries();
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState("");
  const [interest, setInterest] = useState("");
  const [season, setSeason] = useState("");

  const results = useMemo(() => {
    return searchCountries(query, countryList).filter((country) =>
      (!continent || country.continent === continent) &&
      (!interest || country.tags.join(" ").toLowerCase().includes(interest.toLowerCase())) &&
      (!season || country.seasons?.includes(season)),
    );
  }, [countryList, query, continent, interest, season]);

  return (
    <PageTransition className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">Country search</p>
        <h1 className="mt-2 text-4xl font-black">Explore countries by budget, season, food, climate, safety, and culture.</h1>
      </div>
      <CountrySearch query={query} setQuery={setQuery} continent={continent} setContinent={setContinent} interest={interest} setInterest={setInterest} season={season} setSeason={setSeason} />
      <datalist id="country-search-suggestions">
        {countryList.flatMap((country) => [country.name, country.capital, country.currency, ...country.languages, ...country.attractions]).map((item) => (
          <option key={item} value={item} />
        ))}
      </datalist>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {results.map((country) => <CountryCard key={country.id} country={country} />)}
      </div>
      {results.length === 0 && <div className="mt-8"><EmptyState /></div>}
    </PageTransition>
  );
}
