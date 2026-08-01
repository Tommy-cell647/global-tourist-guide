import { NavLink, Outlet } from "react-router-dom";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

const navItems = [
  ["Explore", "/explore"],
  ["Planner", "/planner"],
  ["Compare", "/compare"],
];

export default function PublicLayout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
        <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3" aria-label="Main navigation">
          <NavLink to="/" className="font-black tracking-tight">World Explorer</NavLink>
          <div className="hidden items-center gap-2 md:flex">
            {navItems.map(([label, href]) => (
              <NavLink key={href} to={href} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold ${isActive ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "text-slate-600 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-800"}`}>
                {label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={toggleTheme} className="rounded-full p-3 hover:bg-white/70 dark:hover:bg-slate-800" aria-label="Toggle theme">
              {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
            </button>
            <NavLink to="/dashboard" className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">Dashboard</NavLink>
          </div>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
