import PageTransition from "../components/common/PageTransition";
import CountryCard from "../components/country/CountryCard";
import EmptyState from "../components/common/EmptyState";
import { useFavorites } from "../context/FavoritesContext";

export default function Favourites() {
  const { favorites } = useFavorites();

  return (
    <PageTransition className="px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ocean dark:text-teal-300">Saved travel board</p>
      <h1 className="mt-2 text-4xl font-black">Favourites for countries, meals, attractions, restaurants, and hotels.</h1>
      <section className="mt-8">
        <h2 className="text-2xl font-bold">Countries</h2>
        {favorites.countries.length ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {favorites.countries.map((country) => <CountryCard key={country.id} country={country} />)}
          </div>
        ) : (
          <div className="mt-5"><EmptyState title="No saved countries yet" message="Open Explore and save destinations to build your travel board." /></div>
        )}
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Meals</h2>
        {favorites.meals.length ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {favorites.meals.map((meal) => (
              <article key={meal.id} className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-xl font-bold">{meal.name}</h3>
                <p className="mt-1 text-slate-500 dark:text-slate-400">{meal.countryName} · {meal.price}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5"><EmptyState title="No saved meals yet" message="Save foods from country detail pages." /></div>
        )}
      </section>
    </PageTransition>
  );
}
