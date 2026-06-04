"use client"

import { useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"

interface PageHeaderProps {
  title: string
  backHref?: string
  rightElement?: React.ReactNode
}

export default function PageHeader({ title, backHref, rightElement }: PageHeaderProps) {
  const router = useRouter()

  function handleBack() {
    if (backHref) {
      router.push(backHref)
    } else {
      router.back()
    }
  }

  return (
    <header className="flex h-14 items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <button
          onClick={handleBack}
          className="flex h-8 w-8 items-center justify-center rounded-btn text-text-primary hover:bg-bg transition-colors"
          aria-label="返回"
        >
          <ChevronLeft size={22} />
        </button>
        <h1 className="text-h3 text-text-primary">{title}</h1>
      </div>
      {rightElement && <div>{rightElement}</div>}
    </header>
  )
}
