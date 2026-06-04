"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PageHeader, Input, Button } from "@/components/ui"
import type { RecordType } from "@/types"

const MOODS = ["😊", "😐", "😔", "🔥", "😴", "🎉"]

const RECORD_TYPES: { key: RecordType; label: string; icon: string }[] = [
  { key: "DIARY", label: "日记", icon: "📝" },
  { key: "NOTE",  label: "笔记", icon: "🗒️" },
  { key: "PHOTO", label: "照片", icon: "📷" },
]

export default function CreateRecordPage() {
  const router = useRouter()
  const [type, setType] = useState<RecordType>("DIARY")
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [mood, setMood] = useState("")
  const [location, setLocation] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!content.trim()) {
      setError("请填写内容")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("/api/record", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          title: title.trim() || null,
          content: content.trim(),
          mood: mood || null,
          location: location.trim() || null,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "保存失败")
      }

      router.push("/record")
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "保存失败，请重试")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="px-4 py-6">
      <PageHeader title="新建记录" backHref="/record" />

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        {/* ── Type Selector ── */}
        <div className="grid grid-cols-3 gap-2">
          {RECORD_TYPES.map((t) => {
            const isActive = type === t.key
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setType(t.key)}
                className={`flex h-11 items-center justify-center gap-1.5 rounded-btn text-small transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "border border-border bg-card text-text-secondary"
                }`}
              >
                <span>{t.icon}</span>
                {t.label}
              </button>
            )
          })}
        </div>

        {/* ── Title ── */}
        <Input
          label="标题"
          placeholder="标题（可选）"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* ── Content ── */}
        <div>
          <textarea
            placeholder="写下今天发生的事..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[140px] resize-none rounded-xl border border-border bg-card p-4 text-small text-text-primary placeholder:text-text-secondary outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* ── Mood ── */}
        <div>
          <p className="text-small text-text-secondary">今日心情</p>
          <div className="mt-2 flex gap-3">
            {MOODS.map((emoji) => {
              const isSelected = mood === emoji
              return (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setMood(isSelected ? "" : emoji)}
                  className={`text-2xl transition-transform ${
                    isSelected ? "scale-125" : "opacity-40"
                  }`}
                >
                  {emoji}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Location ── */}
        <Input
          label="位置"
          placeholder="📍 位置（可选）"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {/* ── Error ── */}
        {error && <p className="text-caption text-danger">{error}</p>}

        {/* ── Submit ── */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          disabled={!content.trim()}
          className="w-full"
        >
          保存记录
        </Button>
      </form>
    </div>
  )
}
