export default function StatCard({ icon: Icon, label, value, tone = "text-ocean" }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {Icon && <Icon className={`h-6 w-6 ${tone}`} aria-hidden="true" />}
      <p className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}
