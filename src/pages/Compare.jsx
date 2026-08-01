import { useMemo, useState } from "react";
import PageTransition from "../components/common/PageTransition";
import { countries } from "../data/countries";
import { currency } from "../utils/formatters";

const fields = [
  ["Weather", (country) => country.climate],
  ["Daily cost", (country) => currency.format(country.dailyBudget)],
  ["Safety", (country) => `${country.safetyLabel} (${country.safetyScore})`],
  ["Language", (country) => country.languages.join(", ")],
  ["Food", (country) => country.foods.map((food) => food.name).join(", ")],
  ["Visa", (country) => country.visa],
  ["Transportation", (country) => `Drives on the ${country.drivingSide.toLowerCase()}`],
  ["Internet", (country) => country.domain],
  ["Culture", (country) => country.tags.join(", ")],
  ["Popularity", (country) => country.attractions.slice(0, 2).join(", ")],
];

export default function Compare() {
  const [left, setLeft] = useState(countries[0].id);
  const [right, setRight] = useState(countries[1].id);
  const pair = useMemo(() => [countries.find((country) => country.id === left), countries.find((country) => country.id === right)], [left, right]);

  return (
    <PageTransition className="px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">Country comparison</p>
      <h1 className="mt-2 text-4xl font-black">Compare two countries across the decision points travelers care about.</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[left, right].map((value, index) => (
          <label key={index} className="block">
            <span className="text-sm font-semibold">Country {index + 1}</span>
            <select className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 dark:border-slate-700 dark:bg-slate-900" value={value} onChange={(event) => (index === 0 ? setLeft(event.target.value) : setRight(event.target.value))}>
              {countries.map((country) => <option key={country.id} value={country.id}>{country.name}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-[0.7fr_1fr_1fr] bg-slate-100 text-sm font-bold dark:bg-slate-800">
          <div className="p-4">Factor</div>
          {pair.map((country) => <div key={country.id} className="p-4">{country.name}</div>)}
        </div>
        {fields.map(([label, getter]) => (
          <div key={label} className="grid grid-cols-[0.7fr_1fr_1fr] border-t border-slate-200 text-sm dark:border-slate-800">
            <div className="p-4 font-semibold text-slate-500 dark:text-slate-400">{label}</div>
            {pair.map((country) => <div key={country.id} className="p-4 text-slate-950 dark:text-white">{getter(country)}</div>)}
          </div>
        ))}
      </div>
    </PageTransition>
  );
}
