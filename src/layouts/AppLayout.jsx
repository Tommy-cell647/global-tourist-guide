import { NavLink, Outlet } from "react-router-dom";
import { FiCompass, FiGitCompare, FiHeart, FiHome, FiMap, FiMoon, FiSearch, FiSun, FiUser } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const items = [
  ["Dashboard", "/dashboard", FiHome],
  ["Explore", "/explore", FiSearch],
  ["Continents", "/continents", FiMap],
  ["Planner", "/planner", FiCompass],
  ["Compare", "/compare", FiGitCompare],
  ["Favourites", "/favourites", FiHeart],
  ["Profile", "/profile", FiUser],
];

export default function AppLayout() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white/84 p-5 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/84 lg:block">
        <NavLink to="/" className="text-2xl font-black">World Explorer</NavLink>
        <div className="mt-8 rounded-3xl premium-gradient p-5 text-white shadow-glow">
          <p className="text-sm text-white/75">Welcome back</p>
          <p className="mt-1 text-xl font-bold">{user?.name || "Explorer"}</p>
        </div>
        <nav className="mt-8 space-y-2" aria-label="Dashboard navigation">
          {items.map(([label, href, Icon]) => (
            <NavLink key={href} to={href} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"}`}>
              <Icon aria-hidden="true" /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/78 px-4 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/78 lg:ml-72">
        <div className="flex items-center justify-between gap-4">
          <NavLink to="/" className="font-black lg:hidden">World Explorer</NavLink>
          <div className="hidden text-sm text-slate-500 dark:text-slate-400 lg:block">Plan smarter trips with country intelligence, maps, and seasonal insights.</div>
          <button type="button" onClick={toggleTheme} className="rounded-full border border-slate-200 p-3 dark:border-slate-700" aria-label="Toggle theme">
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
        </div>
        <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden" aria-label="Mobile navigation">
          {items.map(([label, href, Icon]) => (
            <NavLink key={href} to={href} className={({ isActive }) => `inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${isActive ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300"}`}>
              <Icon aria-hidden="true" /> {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <div className="lg:ml-72">
        <Outlet />
      </div>
    </div>
  );
}
