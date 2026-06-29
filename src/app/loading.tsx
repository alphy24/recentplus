export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="mx-auto h-12 w-3/4 rounded bg-white/5" />
          <div className="mx-auto mt-6 h-6 w-1/2 rounded bg-white/5" />
          <div className="mx-auto mt-10 flex justify-center gap-4">
            <div className="h-12 w-48 rounded-full bg-white/5" />
            <div className="h-12 w-40 rounded-full bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}
