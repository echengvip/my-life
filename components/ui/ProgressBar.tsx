interface ProgressBarProps {
  value: number  // 0–100
  color?: string
  className?: string
}

function getColor(value: number): string {
  if (value < 30) return "bg-danger"
  if (value <= 70) return "bg-warning"
  return "bg-success"
}

export default function ProgressBar({ value, color, className = "" }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const fillColor = color ?? getColor(clamped)

  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-border ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ${fillColor}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
