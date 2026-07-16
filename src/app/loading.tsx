export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center bg-surface-muted">
      <div className="flex items-center gap-3 text-slate-500">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-300 border-t-brand-600" />
        Loading…
      </div>
    </div>
  );
}
