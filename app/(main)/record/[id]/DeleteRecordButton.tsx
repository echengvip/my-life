"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui"

interface Props {
  id: string
}

export default function DeleteRecordButton({ id }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleDelete() {
    if (!confirm("确定要删除这条记录吗？此操作不可撤销。")) return

    setLoading(true)
    setError("")

    try {
      const res = await fetch(`/api/record/${id}`, { method: "DELETE" })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "删除失败")
      }
      router.push("/record")
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "删除失败，请重试")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Button variant="danger" size="lg" loading={loading} onClick={handleDelete} className="w-full">
        删除记录
      </Button>
      {error && <p className="mt-2 text-caption text-danger">{error}</p>}
    </div>
  )
}
