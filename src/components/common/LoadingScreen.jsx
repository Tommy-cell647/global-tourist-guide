export default function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950" role="status" aria-live="polite">
      <div className="w-full max-w-sm px-6">
        <div className="mx-auto mb-6 h-16 w-16 rounded-full premium-gradient shadow-glow" />
        <div className="space-y-3">
          <div className="h-4 rounded-full skeleton" />
          <div className="h-4 w-5/6 rounded-full skeleton" />
          <div className="h-4 w-2/3 rounded-full skeleton" />
        </div>
      </div>
    </div>
  );
}
