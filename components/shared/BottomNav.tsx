"use client"

import { usePathname, useRouter } from "next/navigation"
import { Home, BookOpen, Plus, Wallet, User } from "lucide-react"

interface NavTab {
  href: string
  icon?: React.ComponentType<{ size?: number }>
  label?: string
  isPrimary?: boolean
}

const TABS: NavTab[] = [
  { href: "/dashboard", icon: Home,     label: "首页" },
  { href: "/record",    icon: BookOpen, label: "记录" },
  { href: "/record/new", isPrimary: true },
  { href: "/expense",   icon: Wallet,   label: "记账" },
  { href: "/profile",   icon: User,     label: "我的" },
]

export default function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex h-16 max-w-[375px] items-center justify-around">
        {TABS.map((tab) => {
          // Primary action button (center, floated)
          if (tab.isPrimary) {
            return (
              <button
                key={tab.href}
                onClick={() => router.push(tab.href)}
                className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-md transition-transform active:scale-95"
                aria-label="新建记录"
              >
                <Plus size={28} className="text-white" />
              </button>
            )
          }

          // Normal tab
          const Icon = tab.icon!
          const isActive = pathname === tab.href

          return (
            <button
              key={tab.href}
              onClick={() => router.push(tab.href)}
              className={`flex flex-col items-center gap-1 px-3 py-2 ${
                isActive ? "text-primary" : "text-text-secondary"
              }`}
            >
              <Icon size={24} />
              <span className="text-caption">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
