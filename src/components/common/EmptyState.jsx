import { FiSearch } from "react-icons/fi";

export default function EmptyState({ title = "No results found", message = "Try adjusting your filters or search terms." }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-slate-900/70">
      <FiSearch className="mx-auto h-8 w-8 text-ocean" aria-hidden="true" />
      <h3 className="mt-4 text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{message}</p>
    </div>
  );
}
