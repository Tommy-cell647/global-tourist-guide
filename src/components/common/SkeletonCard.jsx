export default function SkeletonCard() {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-soft dark:bg-slate-900">
      <div className="aspect-[4/3] rounded-2xl skeleton" />
      <div className="mt-5 h-5 rounded-full skeleton" />
      <div className="mt-3 h-4 w-3/4 rounded-full skeleton" />
    </div>
  );
}
