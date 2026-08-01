import { useState } from "react";
import { useForm } from "react-hook-form";
import PageTransition from "../components/common/PageTransition";
import CountryCard from "../components/country/CountryCard";
import { usePlanner } from "../hooks/usePlanner";

export default function Planner() {
  const { register, handleSubmit } = useForm({ defaultValues: { budget: "Mid-range", season: "Summer", duration: 7, interests: "Food, Culture", adventure: "Balanced" } });
  const [criteria, setCriteria] = useState({ budget: "Mid-range", season: "Summer", interests: ["Food", "Culture"] });
  const recommendations = usePlanner(criteria);

  const submit = (data) => {
    setCriteria({ ...data, interests: data.interests.split(",").map((item) => item.trim()).filter(Boolean) });
  };

  return (
    <PageTransition className="px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">Mock AI travel planner</p>
      <h1 className="mt-2 text-4xl font-black">Describe your trip and get ranked destinations.</h1>
      <div className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <form onSubmit={handleSubmit(submit)} className="glass rounded-[2rem] p-6">
          <div className="grid gap-4">
            <label><span className="text-sm font-semibold">Budget</span><select className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("budget")}><option>Budget</option><option>Mid-range</option><option>Premium</option></select></label>
            <label><span className="text-sm font-semibold">Season</span><select className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("season")}><option>Spring</option><option>Summer</option><option>Autumn</option><option>Winter</option></select></label>
            <label><span className="text-sm font-semibold">Travel duration</span><input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" type="number" min="1" {...register("duration")} /></label>
            <label><span className="text-sm font-semibold">Interests</span><input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("interests")} /></label>
            <label><span className="text-sm font-semibold">Adventure level</span><input className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 dark:border-slate-700 dark:bg-slate-950/70" {...register("adventure")} /></label>
          </div>
          <button className="mt-6 w-full rounded-full bg-slate-950 px-5 py-3 font-semibold text-white dark:bg-white dark:text-slate-950">Generate recommendations</button>
        </form>
        <div className="grid gap-5 md:grid-cols-2">
          {recommendations.map((country) => (
            <div key={country.id} className="relative">
              <div className="absolute left-4 top-4 z-10 rounded-full bg-coral px-3 py-1 text-sm font-bold text-white">{country.matchScore}% match</div>
              <CountryCard country={country} />
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
