import { Link } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";
import CountryCard from "../components/country/CountryCard";
import { continents, countries } from "../data/countries";

export default function Continents() {
  return (
    <PageTransition className="px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">Continents</p>
      <h1 className="mt-2 text-4xl font-black">Browse every region with expandable country cards.</h1>
      <div className="mt-8 space-y-12">
        {continents.map((continent) => {
          const list = countries.filter((country) => country.continent === continent);
          return (
            <section key={continent} id={continent.toLowerCase().replaceAll(" ", "-")}>
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">{continent}</h2>
                  <p className="text-slate-500 dark:text-slate-400">{list.length || "Placeholder"} enriched destination profiles</p>
                </div>
                <Link className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold dark:border-slate-700" to={`/explore?continent=${continent}`}>Search</Link>
              </div>
              {list.length ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {list.map((country) => <CountryCard key={country.id} country={country} />)}
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-slate-500 dark:border-slate-700 dark:text-slate-400">Editorial profiles for {continent} can be added through the same data schema.</div>
              )}
            </section>
          );
        })}
      </div>
    </PageTransition>
  );
}
