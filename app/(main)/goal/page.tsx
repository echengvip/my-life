"use client"

import { useState, useEffect, useCallback } from "react"
import { Plus } from "lucide-react"
import { format, addMonths } from "date-fns"
import { PageHeader, Card, Input, Button, ProgressBar } from "@/components/ui"
import { formatDate, getDaysLeft } from "@/lib/utils"
import type { Goal } from "@/types"

export default function GoalPage() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showModal, setShowModal] = useState(false)

  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [editLoading, setEditLoading] = useState(false)

  // Modal form
  const [formTitle, setFormTitle] = useState("")
  const [formDesc, setFormDesc] = useState("")
  const [formTarget, setFormTarget] = useState("100")
  const [formDeadline, setFormDeadline] = useState("")
  const [formLoading, setFormLoading] = useState(false)
  const [formError, setFormError] = useState("")

  const fetchGoals = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/goal")
      const data = await res.json()
      setGoals((data.goals ?? []) as Goal[])
    } catch {
      setError("加载失败")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchGoals() }, [fetchGoals])

  // ── Inline progress update ──

  async function handleEditConfirm(goalId: string) {
    setEditLoading(true)
    try {
      const res = await fetch(`/api/goal/${goalId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ current_value: Number(editValue) }),
      })
      if (!res.ok) throw new Error()
      setEditingId(null)
      fetchGoals()
    } catch {
      // silent
    } finally {
      setEditLoading(false)
    }
  }

  // ── Modal: create ──

  async function handleCreate() {
    setFormError("")
    if (!formTitle.trim()) { setFormError("请输入目标名称"); return }

    setFormLoading(true)
    try {
      const res = await fetch("/api/goal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formTitle.trim(),
          description: formDesc.trim() || null,
          target_value: Number(formTarget),
          deadline: formDeadline || null,
        }),
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || "创建失败") }

      resetForm()
      setShowModal(false)
      fetchGoals()
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "创建失败")
    } finally {
      setFormLoading(false)
    }
  }

  function resetForm() {
    setFormTitle(""); setFormDesc(""); setFormTarget("100"); setFormDeadline(""); setFormError("")
  }

  // ── Render ──

  return (
    <div className="px-4 py-6 pb-24">
      <PageHeader title="我的目标" rightElement={
        <button onClick={() => setShowModal(true)}><Plus size={20} className="text-primary" /></button>
      } />

      {/* Error */}
      {error && <p className="mt-4 text-caption text-danger">{error}</p>}

      {/* Loading */}
      {loading && !error && (
        <div className="mt-20 text-center text-caption text-text-secondary">加载中...</div>
      )}

      {/* Empty */}
      {!loading && !error && goals.length === 0 && (
        <div className="mt-20 flex flex-col items-center">
          <span className="text-[48px]">🎯</span>
          <p className="mt-3 text-small text-text-secondary">设定你的第一个目标吧</p>
        </div>
      )}

      {/* Goal Cards */}
      {!loading && goals.length > 0 && (
        <div className="mt-4 space-y-3">
          {goals.map((g) => {
            const percent = g.target_value > 0
              ? Math.round((Number(g.current_value) / Number(g.target_value)) * 100)
              : 0
            const daysLeft = g.deadline ? getDaysLeft(g.deadline) : null
            const isEditing = editingId === g.id

            let deadlineTag: { text: string; cls: string } | null = null
            if (daysLeft !== null) {
              if (daysLeft > 0) deadlineTag = { text: `还有${daysLeft}天`, cls: "bg-success/10 text-success" }
              else if (daysLeft === 0) deadlineTag = { text: "今天截止", cls: "bg-warning/10 text-warning" }
              else deadlineTag = { text: "已超期", cls: "bg-danger/10 text-danger" }
            }

            return (
              <Card key={g.id}>
                {/* Header */}
                <div className="flex items-start justify-between">
                  <h3 className="text-h3 text-text-primary">{g.title}</h3>
                  {deadlineTag && (
                    <span className={`flex-shrink-0 rounded-full px-2 py-0.5 text-caption ${deadlineTag.cls}`}>
                      {deadlineTag.text}
                    </span>
                  )}
                </div>

                {/* Description */}
                {g.description && (
                  <p className="mt-1 truncate text-small text-text-secondary">{g.description}</p>
                )}

                {/* Progress */}
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={percent} className="flex-1" />
                  <span className="text-caption text-text-secondary">
                    {String(g.current_value)} / {String(g.target_value)}（{percent}%）
                  </span>
                </div>

                {/* Footer */}
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-caption text-text-secondary">
                    {formatDate(g.created_at, "yyyy/M/d")} 创建
                  </span>
                  <button
                    onClick={() => {
                      if (isEditing) { setEditingId(null); return }
                      setEditingId(g.id)
                      setEditValue(String(g.current_value))
                    }}
                    className="text-caption font-medium text-primary"
                  >
                    {isEditing ? "取消" : "记录进度"}
                  </button>
                </div>

                {/* Inline Edit */}
                {isEditing && (
                  <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      placeholder="输入新进度值"
                      className="flex-1 rounded-xl border border-border px-3 py-2 text-small outline-none focus:ring-2 focus:ring-primary"
                    />
                    <Button
                      size="sm"
                      loading={editLoading}
                      onClick={() => handleEditConfirm(g.id)}
                    >
                      确认
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingId(null)}
                    >
                      取消
                    </Button>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}

      {/* ══ New Goal Modal ══ */}
      {showModal && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => { setShowModal(false); resetForm() }} />
          <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-[375px] rounded-t-lg bg-card p-6">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
            <h3 className="mb-4 text-h3 text-text-primary">新建目标</h3>

            <div className="space-y-4">
              <Input label="目标名称" placeholder="我想要..." value={formTitle} onChange={(e) => setFormTitle(e.target.value)} />
              <Input label="描述" placeholder="描述一下这个目标（可选）" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
              <Input label="目标值" type="number" placeholder="100" value={formTarget} onChange={(e) => setFormTarget(e.target.value)} />
              <div>
                <label className="mb-1.5 block text-small text-text-secondary">截止日期（可选）</label>
                <input type="date" value={formDeadline}
                  onChange={(e) => setFormDeadline(e.target.value)}
                  className="w-full rounded-xl border border-border bg-card px-4 py-2 text-small text-text-primary outline-none" />
              </div>

              {formError && <p className="text-caption text-danger">{formError}</p>}

              <Button variant="primary" size="lg" loading={formLoading} onClick={handleCreate} className="w-full">
                创建目标
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
