"use client"

import { useState } from "react"
import { Button, Input } from "@/components/ui"
import { format } from "date-fns"

interface Props {
  initialNickname: string
  initialBirthday: string // "YYYY-MM-DD" or ""
}

export default function EditProfileForm({ initialNickname, initialBirthday }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [nickname, setNickname] = useState(initialNickname)
  const [birthday, setBirthday] = useState(initialBirthday)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [saved, setSaved] = useState(false)

  async function handleSave() {
    setError("")
    setSaved(false)
    setLoading(true)

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nickname: nickname.trim(),
          birthday: birthday || null,
        }),
      })
      if (!res.ok) {
        const d = await res.json()
        throw new Error(d.error || "保存失败")
      }
      setSaved(true)
      setExpanded(false)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "保存失败")
    } finally {
      setLoading(false)
    }
  }

  const todayStr = format(new Date(), "yyyy-MM-dd")

  return (
    <div>
      {!expanded ? (
        <button
          onClick={() => { setExpanded(true); setSaved(false); setError("") }}
          className="w-full rounded bg-card px-4 py-3 text-center text-small font-medium text-primary shadow-sm"
        >
          编辑资料
        </button>
      ) : (
        <div className="rounded bg-card p-4 shadow-sm space-y-4">
          <Input
            label="昵称"
            placeholder="你的昵称"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />

          <div>
            <label className="mb-1.5 block text-small text-text-secondary">生日</label>
            <input
              type="date"
              value={birthday}
              max={todayStr}
              onChange={(e) => setBirthday(e.target.value)}
              className="h-11 w-full rounded-xl border border-border bg-card px-4 text-body text-text-primary outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {error && <p className="text-caption text-danger">{error}</p>}
          {saved && <p className="text-caption text-success">保存成功</p>}

          <div className="flex gap-2">
            <Button variant="primary" size="lg" loading={loading} onClick={handleSave} className="flex-1">
              保存
            </Button>
            <Button variant="ghost" size="lg" onClick={() => setExpanded(false)} className="flex-1">
              取消
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
