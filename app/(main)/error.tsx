"use client"

import { Button } from "@/components/ui"

interface ErrorProps {
  error: Error
  reset: () => void
}

export default function MainError({ error, reset }: ErrorProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4">
      <span className="text-5xl">⚠️</span>
      <p className="mt-4 text-center text-small text-text-secondary">
        {error.message || "发生未知错误"}
      </p>
      <Button variant="primary" size="lg" onClick={reset} className="mt-6">
        重试
      </Button>
    </div>
  )
}
