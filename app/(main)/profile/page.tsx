import { differenceInDays } from "date-fns"
import { createClient } from "@/lib/supabase-server"
import { Card, StatCard, Button } from "@/components/ui"
import AnniversaryList from "@/components/shared/AnniversaryList"
import EditProfileForm from "./EditProfileForm"
import LogoutButton from "./LogoutButton"
import type { UserProfile } from "@/types"

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const [profileRes, recordCountRes, expenseCountRes] = await Promise.all([
    supabase.from("users").select("*").eq("id", user.id).single(),
    supabase.from("records").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("expenses").select("*", { count: "exact", head: true }).eq("user_id", user.id),
  ])

  const profile = profileRes.data as UserProfile | null
  const recordCount = recordCountRes.count ?? 0
  const expenseCount = expenseCountRes.count ?? 0
  const joinDays = profile?.created_at
    ? Math.max(1, differenceInDays(new Date(), new Date(profile.created_at)))
    : 1

  const nickname = profile?.nickname ?? "My Life"
  const email = profile?.email ?? ""
  const avatar = profile?.avatar
  const birthday = profile?.birthday

  return (
    <div className="px-4 py-6 pb-24 space-y-4">
      {/* ── ① Avatar area ── */}
      <div className="text-center">
        {avatar ? (
          <img src={avatar} alt={nickname} className="mx-auto h-20 w-20 rounded-full object-cover" />
        ) : (
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-h2 font-bold text-white">
            {nickname[0]?.toUpperCase() ?? "M"}
          </div>
        )}
        <h2 className="mt-3 text-h2 font-bold text-text-primary">{nickname}</h2>
        <p className="mt-1 text-small text-text-secondary">{email}</p>
      </div>

      {/* ── ② Stats ── */}
      <div className="grid grid-cols-3 gap-2">
        <StatCard label="累计记录" value={recordCount} unit="条" />
        <StatCard label="累计记账" value={expenseCount} unit="笔" />
        <StatCard label="加入天数" value={joinDays} unit="天" />
      </div>

      {/* ── ③ Edit Profile ── */}
      <EditProfileForm initialNickname={nickname} initialBirthday={birthday ?? ""} />

      {/* ── ④ Anniversaries ── */}
      <Card>
        <h3 className="mb-4 text-h3 text-text-primary">我的纪念日</h3>
        <AnniversaryList />
      </Card>

      {/* ── ⑤ Logout ── */}
      <LogoutButton />

      {/* ── ⑥ Version ── */}
      <p className="text-center text-caption text-border pb-4">My Life v1.0</p>
    </div>
  )
}
