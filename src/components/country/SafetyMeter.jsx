import { FiAlertTriangle, FiShield } from "react-icons/fi";
import { advisoryDisclaimer } from "../../data/countries";
import { safetyTone } from "../../utils/formatters";

export default function SafetyMeter({ country }) {
  const rows = [
    ["Crime", country.safetyScore > 80 ? "Low urban risk with usual precautions." : "Use extra care in crowded areas and at night."],
    ["Political stability", "Monitor official advisories before departure."],
    ["Health risks", "Confirm routine vaccines and destination-specific medical advice."],
    ["Road safety", country.drivingSide ? `Traffic drives on the ${country.drivingSide.toLowerCase()}.` : "Review local transport norms."],
    ["Solo and women travelers", "Use trusted accommodation, transport, and local guidance."],
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean dark:text-teal-300">
            <FiShield aria-hidden="true" /> Travel safety
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">{country.safetyLabel}</h2>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bold text-slate-950 dark:text-white">{country.safetyScore}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Safety score</p>
        </div>
      </div>
      <div className="mt-6 h-3 rounded-full bg-slate-100 dark:bg-slate-800">
        <span className={`block h-3 rounded-full ${safetyTone(country.safetyScore)}`} style={{ width: `${country.safetyScore}%` }} />
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/70">
            <p className="font-semibold text-slate-950 dark:text-white">{label}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 flex gap-2 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-100">
        <FiAlertTriangle className="mt-0.5 shrink-0" aria-hidden="true" /> {advisoryDisclaimer}
      </p>
    </section>
  );
}
