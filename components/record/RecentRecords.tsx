import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Card } from "@/components/ui"
import { formatRelativeDate } from "@/lib/utils"
import { RECORD_TYPE_ICONS, type LifeRecord } from "@/types"

interface RecentRecordsProps {
  records: LifeRecord[]
}

export default function RecentRecords({ records }: RecentRecordsProps) {
  return (
    <Card>
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-h3 text-text-primary">最近记录</h3>
        <Link href="/record" className="text-small font-medium text-primary">
          查看全部 →
        </Link>
      </div>

      {/* Empty */}
      {records.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8">
          <span className="mb-2 text-3xl">📭</span>
          <p className="text-caption text-text-secondary">
            还没有记录，开始记录你的一天吧
          </p>
        </div>
      ) : (
        /* List */
        <div className="space-y-3">
          {records.map((record) => {
            const displayText =
              record.title || record.content?.slice(0, 20) || "无标题"

            return (
              <Link
                key={record.id}
                href={`/record/${record.id}`}
                className="flex items-center gap-3"
              >
                {/* Icon */}
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-bg text-lg">
                  {RECORD_TYPE_ICONS[record.type]}
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-small font-medium text-text-primary">
                    {displayText}
                  </p>
                  <p className="text-caption text-text-secondary">
                    {record.mood && (
                      <span className="mr-1.5">{record.mood}</span>
                    )}
                    {formatRelativeDate(record.created_at)}
                  </p>
                </div>

                {/* Arrow */}
                <ChevronRight
                  size={16}
                  className="flex-shrink-0 text-border"
                />
              </Link>
            )
          })}
        </div>
      )}
    </Card>
  )
}
