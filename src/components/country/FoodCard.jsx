import { FiHeart } from "react-icons/fi";
import { useFavorites } from "../../context/FavoritesContext";

export default function FoodCard({ food, countryName }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const item = { ...food, countryName };
  const active = isFavorite("meals", food.id);

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <img className="h-56 w-full object-cover" src={food.image} alt={food.name} loading="lazy" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-950 dark:text-white">{food.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{food.ingredients}</p>
          </div>
          <button type="button" onClick={() => toggleFavorite("meals", item)} className="rounded-full border border-slate-200 p-3 text-coral dark:border-slate-700" aria-label={`${active ? "Remove" : "Save"} ${food.name}`}>
            <FiHeart className={active ? "fill-coral" : ""} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
          <span className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">Spice<br /><b>{food.spice}</b></span>
          <span className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">Veg<br /><b>{food.vegetarian ? "Yes" : "No"}</b></span>
          <span className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">Price<br /><b>{food.price}</b></span>
        </div>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{food.history}</p>
      </div>
    </article>
  );
}
