export default function DashboardLoading() {
  return (
    <div className="space-y-4 px-4 py-6 animate-pulse">
      {/* Greeting skeleton */}
      <div className="h-5 w-32 rounded bg-border" />
      <div className="mt-1 h-8 w-48 rounded bg-border" />

      {/* Life days card skeleton */}
      <div className="mt-4 h-32 rounded-lg bg-border" />

      {/* Stats skeleton */}
      <div className="h-20 rounded bg-border" />

      {/* AI card skeleton */}
      <div className="h-24 rounded bg-border" />
    </div>
  )
}
