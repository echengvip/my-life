interface InputProps {
  label?: string
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
  error?: string
}

export default function Input({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  error,
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-small text-text-secondary">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`h-11 w-full rounded-xl border bg-card px-4 text-body text-text-primary placeholder:text-text-secondary outline-none transition-colors focus:ring-2 focus:ring-primary ${
          error ? "border-danger" : "border-border"
        }`}
      />
      {error && (
        <p className="mt-1 text-caption text-danger">{error}</p>
      )}
    </div>
  )
}
