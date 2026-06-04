export default function RecordLoading() {
  return (
    <div className="space-y-4 px-4 py-6 animate-pulse">
      {/* Tab skeleton */}
      <div className="mb-6 flex gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-8 w-16 rounded-full bg-border" />
        ))}
      </div>

      {/* Timeline items */}
      <div className="relative pl-6 space-y-3">
        <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-border" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="relative">
            <div className="absolute left-[5px] top-4 h-2.5 w-2.5 rounded-full bg-border" />
            <div className="rounded bg-border p-4">
              <div className="h-4 w-3/4 rounded bg-border" />
              <div className="mt-2 h-3 w-1/2 rounded bg-border" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
