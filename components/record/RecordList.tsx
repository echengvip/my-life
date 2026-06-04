"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { RECORD_TYPE_ICONS, type LifeRecord, type RecordType } from "@/types"
import { formatRelativeDate } from "@/lib/utils"
import { Card } from "@/components/ui"

const TABS: { key: RecordType | "ALL"; label: string; icon: string }[] = [
  { key: "ALL",   label: "全部", icon: ""   },
  { key: "DIARY", label: "日记", icon: "📝" },
  { key: "NOTE",  label: "笔记", icon: "🗒️" },
  { key: "PHOTO", label: "照片", icon: "📷" },
]

interface Props {
  initialRecords: LifeRecord[]
}

export default function RecordList({ initialRecords }: Props) {
  const [activeTab, setActiveTab] = useState<RecordType | "ALL">("ALL")

  const filtered = useMemo(() => {
    if (activeTab === "ALL") return initialRecords
    return initialRecords.filter((r) => r.type === activeTab)
  }, [initialRecords, activeTab])

  return (
    <div className="px-4 py-6">
      {/* ── Tabs ── */}
      <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-shrink-0 rounded-full px-4 py-1.5 text-small transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "text-text-secondary"
              }`}
            >
              {tab.icon && <span className="mr-1">{tab.icon}</span>}
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* ── Empty ── */}
      {filtered.length === 0 ? (
        <div className="mt-20 flex flex-col items-center">
          <span className="text-[48px]">📭</span>
          <p className="mt-3 text-small text-text-secondary">
            暂无记录，去写一条吧
          </p>
        </div>
      ) : (
        /* ── Timeline ── */
        <div className="relative pl-6">
          {/* Vertical line */}
          <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-0">
            {filtered.map((record) => (
              <div key={record.id} className="relative mb-3">
                {/* Dot */}
                <div className="absolute left-[5px] top-4 z-10 h-2.5 w-2.5 rounded-full bg-primary border-2 border-card" />

                {/* Card */}
                <Link href={`/record/${record.id}`}>
                  <Card padding="p-3">
                    <div className="flex items-start gap-2.5">
                      {/* Type icon */}
                      <span className="mt-0.5 text-body">
                        {RECORD_TYPE_ICONS[record.type]}
                      </span>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-small font-medium text-text-primary">
                          {record.title ||
                            record.content?.slice(0, 40) ||
                            "无标题"}
                        </p>
                        <p className="mt-1.5 text-caption text-text-secondary">
                          {record.mood && (
                            <span className="mr-1.5">{record.mood}</span>
                          )}
                          {record.location && (
                            <span className="mr-1.5">📍{record.location}</span>
                          )}
                          {formatRelativeDate(record.created_at)}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
