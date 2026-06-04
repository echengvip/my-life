import Link from "next/link"
import { createClient } from "@/lib/supabase-server"
import { format, differenceInDays, parseISO } from "date-fns"
import { zhCN } from "date-fns/locale"
import { StatCard } from "@/components/ui"
import AISummaryCard from "@/components/shared/AISummaryCard"
import RecentRecords from "@/components/record/RecentRecords"
import type { LifeRecord, UserProfile } from "@/types"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null // unreachable — layout already guards

  const today = new Date()
  const todayStr = format(today, "yyyy-MM-dd")
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString()

  // ── Parallel data fetch ──
  const [profileRes, recordCountRes, expenseRows, incomeRows, recentRes] =
    await Promise.all([
      supabase.from("users").select("*").eq("id", user.id).single(),
      supabase
        .from("records")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("created_at", startOfDay),
      supabase
        .from("expenses")
        .select("amount")
        .eq("user_id", user.id)
        .eq("type", "EXPENSE")
        .eq("date", todayStr),
      supabase
        .from("expenses")
        .select("amount")
        .eq("user_id", user.id)
        .eq("type", "INCOME")
        .eq("date", todayStr),
      supabase
        .from("records")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5),
    ])

  const profile = profileRes.data as UserProfile | null
  const todayRecordCount = recordCountRes.count ?? 0
  const todayExpense =
    expenseRows.data?.reduce((sum, e) => sum + Number(e.amount), 0) ?? 0
  const todayIncome =
    incomeRows.data?.reduce((sum, e) => sum + Number(e.amount), 0) ?? 0
  const recentRecords = (recentRes.data ?? []) as LifeRecord[]

  const nickname = profile?.nickname ?? "My Life"
  const lifeDays = profile?.birthday
    ? differenceInDays(today, parseISO(profile.birthday))
    : null

  return (
    <div className="space-y-4 px-4 py-6">
      {/* ── ① Greeting ── */}
      <div>
        <p className="text-caption text-text-secondary">
          {format(today, "M月d日 EEEE", { locale: zhCN })}
        </p>
        <h1 className="mt-1 text-h1 text-text-primary">
          你好，{nickname} 👋
        </h1>
      </div>

      {/* ── ② Life Days Card ── */}
      {lifeDays !== null ? (
        <div className="rounded-lg bg-primary p-6 text-white">
          <p className="text-small opacity-80">你已经活了</p>
          <p className="mt-2 text-[52px] font-bold leading-none">
            {new Intl.NumberFormat().format(lifeDays)}
          </p>
          <p className="mt-1 text-small opacity-80">天</p>
        </div>
      ) : (
        <Link href="/profile">
          <div className="rounded-lg bg-primary p-6 text-white">
            <p className="text-small opacity-90">
              设置生日，解锁你的人生天数 →
            </p>
          </div>
        </Link>
      )}

      {/* ── ③ Today Stats ── */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="今日记录"
          value={todayRecordCount}
          unit="条"
        />
        <StatCard
          label="今日消费"
          value={`¥${todayExpense}`}
        />
      </div>

      {/* ── ④ AI Summary ── */}
      <AISummaryCard />

      {/* ── ⑤ Recent Records ── */}
      <RecentRecords records={recentRecords} />
    </div>
  )
}
