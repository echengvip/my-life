import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase-server"
import BottomNav from "@/components/shared/BottomNav"

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-bg">
      <main className="mx-auto max-w-[375px] pb-24">{children}</main>
      <BottomNav />
    </div>
  )
}
