interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: string
}

export default function Card({ children, className = "", padding = "p-4" }: CardProps) {
  return (
    <div className={`rounded bg-card shadow-sm ${padding} ${className}`}>
      {children}
    </div>
  )
}
