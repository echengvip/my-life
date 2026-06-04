interface StatCardProps {
  label: string
  value: string | number
  unit?: string
  className?: string
}

export default function StatCard({ label, value, unit, className = "" }: StatCardProps) {
  return (
    <div className={`flex flex-col items-center justify-center rounded bg-card p-4 shadow-sm ${className}`}>
      <div className="flex items-baseline gap-0.5">
        <span className="text-h1 text-primary">{value}</span>
        {unit && <span className="text-caption text-text-secondary">{unit}</span>}
      </div>
      <span className="mt-1 text-caption text-text-secondary">{label}</span>
    </div>
  )
}
