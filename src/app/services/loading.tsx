export default function ServicesLoading() {
  return (
    <div className="animate-pulse">
      <div className="border-b border-white/5 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="h-10 w-64 rounded bg-white/5" />
          <div className="mt-4 h-6 w-96 rounded bg-white/5" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-48 rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
    </div>
  );
}
