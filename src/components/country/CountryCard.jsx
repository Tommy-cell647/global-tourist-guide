import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart, FiMapPin, FiShield } from "react-icons/fi";
import { useFavorites } from "../../context/FavoritesContext";
import { currency, safetyTone } from "../../utils/formatters";

export default function CountryCard({ country }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const active = isFavorite("countries", country.id);

  return (
    <motion.article
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900"
      whileHover={{ y: -6 }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={country.hero || country.flag} alt={`${country.name} travel highlight`} loading="lazy" />
        <button
          type="button"
          onClick={() => toggleFavorite("countries", country)}
          className="absolute right-4 top-4 rounded-full bg-white/88 p-3 text-slate-950 shadow-lg backdrop-blur transition hover:bg-coral hover:text-white"
          aria-label={`${active ? "Remove" : "Save"} ${country.name}`}
        >
          <FiHeart className={active ? "fill-coral text-coral" : ""} aria-hidden="true" />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-slate-950/70 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur">
          <FiShield aria-hidden="true" />
          {country.safetyLabel}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-950 dark:text-white">{country.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
              <FiMapPin aria-hidden="true" /> {country.capital}, {country.continent}
            </p>
          </div>
          <img className="h-9 w-12 rounded object-cover shadow" src={country.flag} alt={`${country.name} flag`} loading="lazy" />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
          <div>
            <p className="text-slate-500 dark:text-slate-400">Budget</p>
            <p className="font-semibold text-slate-950 dark:text-white">{currency.format(country.dailyBudget)}/day</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Best</p>
            <p className="font-semibold text-slate-950 dark:text-white">{country.bestMonths?.[0]}</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Safety</p>
            <div className="mt-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <span className={`block h-2 rounded-full ${safetyTone(country.safetyScore)}`} style={{ width: `${country.safetyScore}%` }} />
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {country.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {tag}
            </span>
          ))}
        </div>
        <Link className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-ocean dark:bg-white dark:text-slate-950" to={`/countries/${country.id}`}>
          Explore country
        </Link>
      </div>
    </motion.article>
  );
}
