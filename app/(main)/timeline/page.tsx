import { createClient } from "@/lib/supabase-server"
import { RECORD_TYPE_ICONS, ANNIVERSARY_ICONS } from "@/types"
import TimelineView from "@/components/timeline/TimelineView"
import type { LifeRecord, Expense, Goal, Anniversary, TimelineEntry } from "@/types"

export default async function TimelinePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // ── Parallel fetch ──
  const [recordRes, expenseRes, goalRes, anniversaryRes] = await Promise.all([
    supabase.from("records").select("id,type,title,content,mood,created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase.from("expenses").select("id,amount,type,category,remark,date").eq("user_id", user.id).order("date", { ascending: false }),
    supabase.from("goals").select("id,title,current_value,target_value,created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase.from("anniversaries").select("id,title,date,type").eq("user_id", user.id).order("date", { ascending: false }),
  ])

  const records = (recordRes.data ?? []) as LifeRecord[]
  const expenses = (expenseRes.data ?? []) as Expense[]
  const goals = (goalRes.data ?? []) as Goal[]
  const anniversaries = (anniversaryRes.data ?? []) as Anniversary[]

  // ── Aggregate ──
  const entries: TimelineEntry[] = []

  for (const r of records) {
    entries.push({
      id: r.id,
      source: "record",
      date: r.created_at.slice(0, 10),
      icon: RECORD_TYPE_ICONS[r.type],
      color: "bg-primary/10",
      title: r.title || r.content?.slice(0, 30) || "无标题",
      subtitle: r.mood || undefined,
    })
  }

  for (const e of expenses) {
    entries.push({
      id: e.id,
      source: "expense",
      date: e.date,
      icon: "💰",
      color: "bg-success/10",
      title: `${e.type === "INCOME" ? "收入" : "支出"} ¥${Number(e.amount)}（${e.category}）`,
      subtitle: e.remark || undefined,
    })
  }

  for (const g of goals) {
    entries.push({
      id: g.id,
      source: "goal",
      date: g.created_at.slice(0, 10),
      icon: "🎯",
      color: "bg-warning/10",
      title: `目标：${g.title}`,
      subtitle: `${g.current_value} / ${g.target_value}`,
    })
  }

  for (const a of anniversaries) {
    entries.push({
      id: a.id,
      source: "anniversary",
      date: a.date,
      icon: ANNIVERSARY_ICONS[a.type],
      color: "bg-danger/10",
      title: a.title,
      subtitle: `${new Date().getFullYear() - new Date(a.date).getFullYear()} 周年`,
    })
  }

  // Sort by date desc
  entries.sort((a, b) => b.date.localeCompare(a.date))

  return <TimelineView entries={entries} />
}
