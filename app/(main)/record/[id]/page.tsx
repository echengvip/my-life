import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase-server"
import { PageHeader } from "@/components/ui"
import { formatDate } from "@/lib/utils"
import { RECORD_TYPE_ICONS, type LifeRecord } from "@/types"
import DeleteRecordButton from "./DeleteRecordButton"

const TYPE_LABELS: Record<string, string> = {
  DIARY: "日记",
  PHOTO: "照片",
  NOTE: "笔记",
}

export default async function RecordDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { id } = await params

  const { data, error } = await supabase
    .from("records")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (error || !data) {
    notFound()
  }

  const record = data as LifeRecord
  const typeLabel = TYPE_LABELS[record.type] ?? record.type

  return (
    <div className="px-4 py-6">
      <PageHeader title={typeLabel} backHref="/record" />

      <div className="mt-4 space-y-4">
        {/* Type tag */}
        <span className="inline-block rounded-full bg-bg px-3 py-1 text-caption text-primary">
          {RECORD_TYPE_ICONS[record.type]} {typeLabel}
        </span>

        {/* Title */}
        {record.title && (
          <h2 className="text-h2 text-text-primary">{record.title}</h2>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 text-caption text-text-secondary">
          {record.mood && <span className="text-lg">{record.mood}</span>}
          {record.location && <span>📍 {record.location}</span>}
          <span>{formatDate(record.created_at)}</span>
        </div>

        {/* Content */}
        {record.content && (
          <p className="whitespace-pre-wrap text-body leading-relaxed text-text-primary">
            {record.content}
          </p>
        )}

        {/* Photo */}
        {record.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={record.image_url}
            alt={record.title ?? "照片"}
            className="w-full rounded object-cover"
          />
        )}

        {/* Delete */}
        <div className="pt-6">
          <DeleteRecordButton id={record.id} />
        </div>
      </div>
    </div>
  )
}
