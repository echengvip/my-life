export default function ExpenseLoading() {
  return (
    <div className="space-y-4 px-4 py-6 animate-pulse">
      {/* Month header */}
      <div className="mx-auto h-7 w-32 rounded bg-border" />

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 rounded bg-border" />
        ))}
      </div>

      {/* Chart skeleton */}
      <div className="h-[160px] rounded bg-border" />

      {/* Category skeleton */}
      <div className="h-32 rounded bg-border" />
    </div>
  )
}
