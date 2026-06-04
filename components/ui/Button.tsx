interface ButtonProps {
  children: React.ReactNode
  variant?: "primary" | "danger" | "ghost"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  className?: string
  type?: "button" | "submit"
}

const variantClasses: Record<string, string> = {
  primary: "bg-primary text-white",
  danger: "bg-danger text-white",
  ghost: "bg-transparent text-primary border border-primary",
}

const sizeClasses: Record<string, string> = {
  sm: "h-9 px-3 text-small",
  md: "h-11 px-4 text-body",
  lg: "h-12 px-6 text-body",
}

export default function Button({
  children,
  variant = "primary",
  size = "lg",
  disabled = false,
  loading = false,
  onClick,
  className = "",
  type = "button",
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-btn font-semibold transition-opacity ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${
        isDisabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
      } ${className}`}
    >
      {loading && (
        <svg
          className="mr-2 h-4 w-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  )
}
