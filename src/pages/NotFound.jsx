import { Link } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";

export default function NotFound() {
  return (
    <PageTransition className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-center dark:bg-slate-950">
      <section className="max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">404</p>
        <h1 className="mt-3 text-5xl font-black text-slate-950 dark:text-white">This destination is off the map.</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Return to Explore to search supported countries and routes.</p>
        <Link className="mt-7 inline-flex rounded-full bg-slate-950 px-5 py-3 font-semibold text-white dark:bg-white dark:text-slate-950" to="/explore">Open Explore</Link>
      </section>
    </PageTransition>
  );
}
