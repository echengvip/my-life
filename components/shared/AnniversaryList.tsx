"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Card, Input, Button } from "@/components/ui"
import { formatDate, getAnniversaryYears, getDaysLeft } from "@/lib/utils"
import { ANNIVERSARY_ICONS, type Anniversary, type AnniversaryType } from "@/types"

const TYPE_OPTIONS: { key: AnniversaryType; label: string; icon: string }[] = [
  { key: "BIRTHDAY", label: "生日", icon: "🎂" },
  { key: "RELATIONSHIP", label: "恋爱", icon: "💕" },
  { key: "WEDDING", label: "婚礼", icon: "💍" },
  { key: "CUSTOM", label: "自定义", icon: "⭐" },
]

export default function AnniversaryList() {
  const [anniversaries, setAnniversaries] = useState<Anniversary[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  // Form
  const [formTitle, setFormTitle] = useState("")
  const [formDate, setFormDate] = useState("")
  const [formType, setFormType] = useState<AnniversaryType>("CUSTOM")
  const [formLoading, setFormLoading] = useState(false)
  const [formError, setFormError] = useState("")

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/anniversary")
      const data = await res.json()
      setAnniversaries((data.anniversaries ?? []) as Anniversary[])
    } catch { /* silent */ }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  // Sort by days-until-next occurrence ascending
  const sorted = useMemo(() => {
    return [...anniversaries].sort((a, b) => getDaysLeft(a.date) - getDaysLeft(b.date))
  }, [anniversaries])

  async function handleSave() {
    setFormError("")
    if (!formTitle.trim()) { setFormError("请输入纪念日名称"); return }
    if (!formDate) { setFormError("请选择日期"); return }

    setFormLoading(true)
    try {
      const res = await fetch("/api/anniversary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: formTitle.trim(), date: formDate, type: formType }),
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || "保存失败") }
      resetForm()
      setShowModal(false)
      fetchData()
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "保存失败")
    } finally {
      setFormLoading(false)
    }
  }

  function resetForm() {
    setFormTitle(""); setFormDate(""); setFormType("CUSTOM"); setFormError("")
  }

  if (loading) {
    return <p className="py-8 text-center text-caption text-text-secondary">加载中...</p>
  }

  return (
    <div>
      {/* List */}
      {sorted.length === 0 ? (
        <div className="flex flex-col items-center py-12">
          <span className="text-[48px]">💕</span>
          <p className="mt-3 text-small text-text-secondary">还没有纪念日，去添加一个吧</p>
        </div>
      ) : (
        <div>
          {sorted.map((a) => {
            const days = getDaysLeft(a.date)
            const years = getAnniversaryYears(a.date)
            return (
              <Card key={a.id} className="mb-3">
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-[24px]">
                    {ANNIVERSARY_ICONS[a.type]}
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <p className="text-small font-semibold text-text-primary">{a.title}</p>
                    <p className="text-caption text-text-secondary">第 {years} 周年</p>
                  </div>

                  {/* Days */}
                  <div className="flex-shrink-0 text-right">
                    {days === 0 ? (
                      <p className="text-small font-medium text-success">就是今天 🎉</p>
                    ) : (
                      <p className="text-caption text-text-secondary">还有 {days} 天</p>
                    )}
                    <p className="text-caption text-border">{formatDate(a.date, "M月d日")}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* Add Button */}
      <Button variant="ghost" size="lg" onClick={() => setShowModal(true)} className="mt-2 w-full">
        + 添加纪念日
      </Button>

      {/* ══ Modal ══ */}
      {showModal && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => { setShowModal(false); resetForm() }} />
          <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-[375px] rounded-t-lg bg-card p-6">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
            <h3 className="mb-4 text-h3 text-text-primary">添加纪念日</h3>

            <div className="space-y-4">
              <Input label="纪念日名称" placeholder="我们的结婚纪念日" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} />

              <div>
                <label className="mb-1.5 block text-small text-text-secondary">日期</label>
                <input type="date" value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-full rounded-xl border border-border bg-card px-4 py-2 text-small text-text-primary outline-none" />
              </div>

              <div>
                <p className="mb-2 text-caption text-text-secondary">类型</p>
                <div className="grid grid-cols-4 gap-2">
                  {TYPE_OPTIONS.map((t) => {
                    const isActive = formType === t.key
                    return (
                      <button key={t.key} type="button" onClick={() => setFormType(t.key)}
                        className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 transition-colors ${
                          isActive ? "border-primary bg-primary/10" : "border-border"
                        }`}>
                        <span className="text-xl">{t.icon}</span>
                        <span className="text-caption text-text-secondary">{t.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {formError && <p className="text-caption text-danger">{formError}</p>}

              <Button variant="primary" size="lg" loading={formLoading} onClick={handleSave} className="w-full">
                保存
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
