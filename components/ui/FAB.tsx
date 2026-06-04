import { Plus } from "lucide-react"

interface FABProps {
  onClick?: () => void
  icon?: React.ReactNode
}

export default function FAB({ onClick, icon }: FABProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-md transition-transform hover:scale-105 active:scale-95"
      aria-label="新建"
    >
      {icon ?? <Plus size={28} />}
    </button>
  )
}
