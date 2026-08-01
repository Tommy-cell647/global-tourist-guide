import { FiFilter, FiSearch } from "react-icons/fi";
import { continents } from "../../data/countries";

const interests = ["Beach", "Mountains", "Adventure", "Luxury", "Family", "Nightlife", "Culture", "History", "Wildlife", "Shopping", "Hiking", "Photography", "Food"];

export default function CountrySearch({ query, setQuery, continent, setContinent, interest, setInterest, season, setSeason }) {
  return (
    <section className="glass rounded-[2rem] p-4">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
        <label className="relative block">
          <span className="sr-only">Search countries</span>
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white/86 pl-11 pr-4 text-slate-950 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by country, capital, language, food, attraction..."
            list="country-search-suggestions"
          />
        </label>
        <label>
          <span className="sr-only">Filter by continent</span>
          <select className="h-12 w-full rounded-2xl border border-slate-200 bg-white/86 px-4 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white" value={continent} onChange={(event) => setContinent(event.target.value)}>
            <option value="">All continents</option>
            {continents.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by season</span>
          <select className="h-12 w-full rounded-2xl border border-slate-200 bg-white/86 px-4 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white" value={season} onChange={(event) => setSeason(event.target.value)}>
            <option value="">Any season</option>
            {["Spring", "Summer", "Autumn", "Winter"].map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by interest</span>
          <select className="h-12 w-full rounded-2xl border border-slate-200 bg-white/86 px-4 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white" value={interest} onChange={(event) => setInterest(event.target.value)}>
            <option value="">All interests</option>
            {interests.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <FiFilter aria-hidden="true" /> Supports name, capital, language, currency, climate, attractions, food, and continent.
      </p>
    </section>
  );
}
