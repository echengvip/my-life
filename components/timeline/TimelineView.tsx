"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui"
import { formatDate } from "@/lib/utils"
import type { TimelineEntry } from "@/types"

const FILTERS = [
  { key: "all", label: "全部", icon: "" },
  { key: "record", label: "记录", icon: "📝" },
  { key: "expense", label: "消费", icon: "💰" },
  { key: "goal", label: "目标", icon: "🎯" },
  { key: "anniversary", label: "纪念日", icon: "💕" },
] as const

type FilterKey = (typeof FILTERS)[number]["key"]

interface Props {
  entries: TimelineEntry[]
}

export default function TimelineView({ entries }: Props) {
  const [filter, setFilter] = useState<FilterKey>("all")

  const filtered = useMemo(() => {
    if (filter === "all") return entries
    return entries.filter((e) => e.source === filter)
  }, [entries, filter])

  // Group by year
  const grouped = useMemo(() => {
    const map: Record<string, TimelineEntry[]> = {}
    filtered.forEach((e) => {
      const year = e.date.slice(0, 4)
      if (!map[year]) map[year] = []
      map[year].push(e)
    })
    return Object.entries(map).sort((a, b) => b[0].localeCompare(a[0]))
  }, [filtered])

  return (
    <div className="px-4 py-6 pb-24">
      {/* ── Filters ── */}
      <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar">
        {FILTERS.map((f) => {
          const isActive = filter === f.key
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex-shrink-0 rounded-full px-4 py-1.5 text-small transition-colors ${
                isActive ? "bg-primary text-white" : "text-text-secondary"
              }`}
            >
              {f.icon && <span className="mr-1">{f.icon}</span>}
              {f.label}
            </button>
          )
        })}
      </div>

      {/* ── Empty ── */}
      {grouped.length === 0 && (
        <div className="mt-20 flex flex-col items-center">
          <span className="text-[48px]">📜</span>
          <p className="mt-3 text-small text-text-secondary">你的人生故事将在这里展开</p>
        </div>
      )}

      {/* ── Timeline ── */}
      {grouped.map(([year, yearEntries]) => (
        <div key={year} className="mb-6">
          {/* Year header */}
          <h2 className="py-4 text-h2 font-bold text-text-primary">{year}</h2>

          {/* Timeline */}
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-0">
              {yearEntries.map((entry) => (
                <div key={entry.id} className="relative mb-3 ml-2">
                  {/* Colored dot */}
                  <div
                    className={`absolute left-[-23px] top-4 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card text-[10px] ${entry.color}`}
                  >
                    {entry.icon}
                  </div>

                  {/* Card */}
                  <Card padding="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-small font-medium text-text-primary">
                          {entry.title}
                        </p>
                        {entry.subtitle && (
                          <p className="mt-0.5 text-caption text-text-secondary">
                            {entry.subtitle}
                          </p>
                        )}
                      </div>
                      <span className="flex-shrink-0 text-caption text-border">
                        {formatDate(entry.date, "M月d日")}
                      </span>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
