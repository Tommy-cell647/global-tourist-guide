import { Navigate, useParams } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FiClock, FiDollarSign, FiGlobe, FiMapPin, FiPhone, FiSun } from "react-icons/fi";
import PageTransition from "../components/common/PageTransition";
import StatCard from "../components/common/StatCard";
import SafetyMeter from "../components/country/SafetyMeter";
import FoodCard from "../components/country/FoodCard";
import WorldMap from "../components/maps/WorldMap";
import { findCountry } from "../services/countryService";
import { currency } from "../utils/formatters";

export default function CountryDetails() {
  const { countryId } = useParams();
  const country = findCountry(countryId);

  if (!country) return <Navigate to="/404" replace />;

  const info = [
    ["Official name", country.officialName],
    ["Languages", country.languages.join(", ")],
    ["Currency", country.currency],
    ["Government", country.government],
    ["Leaders", country.leaders],
    ["GDP", country.gdp],
    ["Driving side", country.drivingSide],
    ["Internet domain", country.domain],
    ["Visa", country.visa],
    ["Passport validity", country.passportValidity],
    ["Best months", country.bestMonths.join(", ")],
    ["Peak season", country.seasons.join(", ")],
  ];

  return (
    <PageTransition>
      <section className="relative min-h-[58vh] overflow-hidden px-4 py-24 text-white sm:px-6 lg:px-8">
        <img className="absolute inset-0 h-full w-full object-cover" src={country.hero} alt={`${country.name} landscape`} />
        <div className="absolute inset-0 bg-slate-950/58" />
        <div className="relative mx-auto max-w-7xl">
          <img className="h-14 w-20 rounded-lg object-cover shadow-lg" src={country.flag} alt={`${country.name} flag`} />
          <h1 className="mt-6 max-w-4xl text-5xl font-black">{country.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-100">{country.capital} · {country.continent} · {country.climate}</p>
        </div>
      </section>
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={FiMapPin} value={country.capital} label="Capital" />
          <StatCard icon={FiGlobe} value={country.population} label="Population" tone="text-coral" />
          <StatCard icon={FiClock} value={country.timezone} label="Time zone" tone="text-saffron" />
          <StatCard icon={FiDollarSign} value={currency.format(country.dailyBudget)} label="Average daily budget" tone="text-meadow" />
        </div>
        <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-2xl font-bold">Country intelligence</h2>
            <dl className="mt-5 grid gap-4 md:grid-cols-2">
              {info.map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/70">
                  <dt className="text-sm text-slate-500 dark:text-slate-400">{label}</dt>
                  <dd className="mt-1 font-semibold text-slate-950 dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <SafetyMeter country={country} />
        </div>
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-2xl font-bold">Weather and seasons</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={country.climateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="temp" name="Temp C" stroke="#0e7490" fill="#14b8a6" fillOpacity={0.28} />
                <Area type="monotone" dataKey="rain" name="Rain mm" stroke="#f97363" fill="#f97363" fillOpacity={0.16} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {["Top attractions", "Hidden gems", "Interesting facts"].map((title) => {
            const source = title === "Top attractions" ? country.attractions : title === "Hidden gems" ? country.hiddenGems : country.facts;
            return (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-2xl font-bold">{title}</h2>
                <ul className="mt-4 space-y-3">
                  {source.map((item) => <li key={item} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/70">{item}</li>)}
                </ul>
              </article>
            );
          })}
        </section>
        <section className="mt-8">
          <div className="mb-5 flex items-center gap-2">
            <FiSun className="text-saffron" aria-hidden="true" />
            <h2 className="text-2xl font-bold">Food, drinks, and local dishes</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {country.foods.map((food) => <FoodCard key={food.id} food={food} countryName={country.name} />)}
          </div>
        </section>
        <section className="mt-8">
          <div className="mb-5 flex items-center gap-2">
            <FiPhone className="text-ocean" aria-hidden="true" />
            <h2 className="text-2xl font-bold">Map and emergency context</h2>
          </div>
          <WorldMap countries={[country]} />
        </section>
      </div>
    </PageTransition>
  );
}
