import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"
import { generateDailySummary } from "@/lib/openai"

export async function POST() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const today = new Date()
  const todayStr = today.toISOString().slice(0, 10)
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString()

  // ── Parallel fetch ──
  const [recordRes, expenseRes, goalRes] = await Promise.all([
    supabase.from("records").select("type,title,content,mood").eq("user_id", user.id).gte("created_at", startOfDay),
    supabase.from("expenses").select("amount,type,category,remark").eq("user_id", user.id).eq("date", todayStr),
    supabase.from("goals").select("title,current_value,target_value").eq("user_id", user.id),
  ])

  const records = (recordRes.data ?? []).map((r: Record<string, unknown>) => ({
    type: r.type as string,
    title: r.title as string | undefined,
    content: r.content as string | undefined,
    mood: r.mood as string | undefined,
  }))

  const expenses = (expenseRes.data ?? []).map((e: Record<string, unknown>) => ({
    amount: Number(e.amount),
    type: e.type as "INCOME" | "EXPENSE",
    category: e.category as string,
    remark: e.remark as string | undefined,
  }))

  const goals = (goalRes.data ?? []).map((g: Record<string, unknown>) => ({
    title: g.title as string,
    current_value: Number(g.current_value),
    target_value: Number(g.target_value),
  }))

  // ── Generate ──
  let summary: string

  try {
    summary = await generateDailySummary({ records, expenses, goals })
  } catch {
    summary = "今天也是认真生活的一天，继续加油！"
  }

  return NextResponse.json({ summary, date: todayStr })
}
