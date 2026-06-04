"use client"

import { useState } from "react"
import { Sparkles } from "lucide-react"
import { Card } from "@/components/ui"

export default function AISummaryCard() {
  const [summary, setSummary] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function generate() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/ai/summary", { method: "POST" })
      if (!res.ok) throw new Error("Generation failed")
      const data = await res.json()
      setSummary(data.summary)
    } catch {
      setError("生成失败，请稍后重试")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-primary" />
          <h3 className="text-h3 text-text-primary">AI 每日总结</h3>
        </div>
        <button
          onClick={generate}
          disabled={loading}
          className="text-small font-medium text-primary disabled:opacity-50"
        >
          生成
        </button>
      </div>

      {/* Content */}
      <div className="flex min-h-[60px] items-center">
        {/* Idle */}
        {!summary && !loading && !error && (
          <p className="text-caption text-text-secondary">
            点击「生成」获取今日人生总结
          </p>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full bg-primary animate-bounce"
                style={{ animationDelay: `${i * 100}ms` }}
              />
            ))}
          </div>
        )}

        {/* Success */}
        {summary && !loading && (
          <p className="text-small leading-relaxed text-text-primary">
            {summary}
          </p>
        )}

        {/* Error */}
        {error && !loading && (
          <p className="text-caption text-danger">{error}</p>
        )}
      </div>
    </Card>
  )
}
