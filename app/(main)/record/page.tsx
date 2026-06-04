import { createClient } from "@/lib/supabase-server"
import RecordList from "@/components/record/RecordList"
import type { LifeRecord } from "@/types"

export default async function RecordFeedPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data } = await supabase
    .from("records")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50)

  const records = (data ?? []) as LifeRecord[]

  return <RecordList initialRecords={records} />
}
