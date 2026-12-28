export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-[60vh] items-center justify-center bg-slate-950 pt-24"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-indigo-400" />
    </div>
  );
}
