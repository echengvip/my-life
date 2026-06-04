"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { format, addMonths } from "date-fns"
import { zhCN } from "date-fns/locale"
import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, StatCard, Input, Button, FAB } from "@/components/ui"
import { formatCurrency, formatDate } from "@/lib/utils"
import { EXPENSE_CATEGORIES, type Expense, type ExpenseType } from "@/types"

// ── Helpers ──

const CATEGORY_ICONS: Record<string, string> = {
  Food: "🍔", Transport: "🚗", Shopping: "🛍️",
  Entertainment: "🎬", Housing: "🏠", Other: "📦",
}

function formatGroupDate(dateStr: string): string {
  const d = new Date(dateStr)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 86400000)
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate())

  if (target.getTime() === today.getTime()) return "今天"
  if (target.getTime() === yesterday.getTime()) return "昨天"
  return format(d, "M月d日", { locale: zhCN })
}

// ── Component ──

export default function ExpensePage() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  // Modal form state
  const [formAmount, setFormAmount] = useState("")
  const [formType, setFormType] = useState<ExpenseType>("EXPENSE")
  const [formCategory, setFormCategory] = useState("Food")
  const [formRemark, setFormRemark] = useState("")
  const [formDate, setFormDate] = useState(format(new Date(), "yyyy-MM-dd"))
  const [formLoading, setFormLoading] = useState(false)
  const [formError, setFormError] = useState("")

  // ── Fetch ──

  const fetchExpenses = useCallback(async () => {
    setLoading(true)
    const monthStr = format(currentMonth, "yyyy-MM")
    const res = await fetch(`/api/expense?month=${monthStr}`)
    const data = await res.json()
    setExpenses((data.expenses ?? []) as Expense[])
    setLoading(false)
  }, [currentMonth])

  useEffect(() => {
    fetchExpenses()
  }, [fetchExpenses])

  // ── Navigation ──

  const now = new Date()
  const canGoNext = format(addMonths(currentMonth, 1), "yyyy-MM") <= format(now, "yyyy-MM")

  function goPrev() {
    setCurrentMonth((m) => addMonths(m, -1))
  }
  function goNext() {
    if (canGoNext) setCurrentMonth((m) => addMonths(m, 1))
  }

  // ── Computed ──

  const totalIncome = useMemo(
    () => expenses.filter((e) => e.type === "INCOME").reduce((s, e) => s + Number(e.amount), 0),
    [expenses],
  )
  const totalExpense = useMemo(
    () => expenses.filter((e) => e.type === "EXPENSE").reduce((s, e) => s + Number(e.amount), 0),
    [expenses],
  )
  const balance = totalIncome - totalExpense

  // Chart data: daily expense totals
  const chartData = useMemo(() => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const map: Record<number, number> = {}
    for (let d = 1; d <= daysInMonth; d++) map[d] = 0

    expenses
      .filter((e) => e.type === "EXPENSE")
      .forEach((e) => {
        const day = new Date(e.date + "T00:00:00").getDate()
        map[day] = (map[day] || 0) + Number(e.amount)
      })

    return Object.entries(map).map(([day, amount]) => ({
      day: Number(day),
      amount: Math.round(amount * 100) / 100,
    }))
  }, [expenses, currentMonth])

  // Category breakdown (expenses only)
  const categoryStats = useMemo(() => {
    const map: Record<string, number> = {}
    expenses
      .filter((e) => e.type === "EXPENSE")
      .forEach((e) => {
        map[e.category] = (map[e.category] || 0) + Number(e.amount)
      })
    return Object.entries(map)
      .map(([cat, amt]) => ({
        category: cat,
        amount: amt,
        percent: totalExpense > 0 ? (amt / totalExpense) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount)
  }, [expenses, totalExpense])

  // Grouped by date
  const groupedByDate = useMemo(() => {
    const groups: Record<string, Expense[]> = {}
    expenses.forEach((e) => {
      if (!groups[e.date]) groups[e.date] = []
      groups[e.date].push(e)
    })
    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]))
  }, [expenses])

  // ── Modal: Save ──

  async function handleSave() {
    setFormError("")
    if (!formAmount || Number(formAmount) <= 0) {
      setFormError("请输入有效金额")
      return
    }

    setFormLoading(true)
    try {
      const res = await fetch("/api/expense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(formAmount),
          type: formType,
          category: formCategory,
          remark: formRemark.trim() || null,
          date: formDate,
        }),
      })
      if (!res.ok) {
        const d = await res.json()
        throw new Error(d.error || "保存失败")
      }

      // Reset & close
      resetForm()
      setShowModal(false)
      fetchExpenses()
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "保存失败")
    } finally {
      setFormLoading(false)
    }
  }

  function resetForm() {
    setFormAmount("")
    setFormType("EXPENSE")
    setFormCategory("Food")
    setFormRemark("")
    setFormDate(format(new Date(), "yyyy-MM-dd"))
    setFormError("")
  }

  // ── Render ──

  return (
    <div className="relative min-h-screen px-4 py-6 pb-24">
      {/* ══ Month Switcher ══ */}
      <div className="mb-6 flex items-center justify-center gap-4">
        <button onClick={goPrev} className="text-text-secondary">
          <ChevronLeft size={22} />
        </button>
        <h2 className="text-h3 text-text-primary">
          {format(currentMonth, "yyyy年M月", { locale: zhCN })}
        </h2>
        <button
          onClick={goNext}
          className={canGoNext ? "text-text-secondary" : "opacity-30"}
          disabled={!canGoNext}
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* ══ Stats Grid ══ */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        <StatCard label="收入" value={formatCurrency(totalIncome)} />
        <StatCard label="支出" value={formatCurrency(totalExpense)} />
        <StatCard label="结余" value={formatCurrency(balance)} />
      </div>

      {/* ══ Bar Chart ══ */}
      <Card className="mb-4">
        {chartData.every((d) => d.amount === 0) ? (
          <div className="flex h-[160px] items-center justify-center">
            <p className="text-caption text-text-secondary">本月暂无消费记录</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData}>
              <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(value) => [`¥${value ?? 0}`, "支出"]} />
              <Bar dataKey="amount" fill="#4F7DF3" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card>

      {/* ══ Category Breakdown ══ */}
      {categoryStats.length > 0 && (
        <Card className="mb-4">
          <h3 className="mb-3 text-h3 text-text-primary">支出分类</h3>
          <div className="space-y-3">
            {categoryStats.map((s) => (
              <div key={s.category} className="flex items-center gap-3">
                <span className="text-lg">{CATEGORY_ICONS[s.category] ?? "📦"}</span>
                <span className="w-14 flex-shrink-0 text-small text-text-primary">{s.category}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${Math.min(s.percent, 100)}%` }}
                  />
                </div>
                <span className="w-16 text-right text-caption text-text-secondary">
                  {formatCurrency(s.amount)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* ══ Transaction List ══ */}
      {groupedByDate.length === 0 && !loading ? (
        <div className="mt-20 flex flex-col items-center">
          <span className="text-[48px]">💰</span>
          <p className="mt-3 text-small text-text-secondary">本月还没有记账</p>
        </div>
      ) : (
        <div className="space-y-4">
          {groupedByDate.map(([date, items]) => (
            <div key={date}>
              <p className="mb-2 text-caption text-text-secondary">{formatGroupDate(date)}</p>
              <div className="space-y-2">
                {items.map((e) => {
                  const isIncome = e.type === "INCOME"
                  return (
                    <Card key={e.id} padding="p-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bg text-lg">
                          {CATEGORY_ICONS[e.category] ?? "📦"}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-small text-text-primary">
                            {e.remark || e.category}
                          </p>
                          <p className="text-caption text-text-secondary">
                            {formatDate(e.date, "M月d日")}
                          </p>
                        </div>
                        <span
                          className={`flex-shrink-0 text-small font-semibold ${
                            isIncome ? "text-success" : "text-danger"
                          }`}
                        >
                          {isIncome ? "+" : "-"}
                          {formatCurrency(Number(e.amount))}
                        </span>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ══ FAB ══ */}
      <FAB onClick={() => setShowModal(true)} />

      {/* ══ Modal (Bottom Sheet) ══ */}
      {showModal && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/40"
            onClick={() => { setShowModal(false); resetForm() }}
          />

          {/* Sheet */}
          <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-[375px] rounded-t-lg bg-card p-6">
            {/* Handle */}
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />

            <h3 className="mb-4 text-h3 text-text-primary">记一笔</h3>

            {/* Amount */}
            <div className="mb-4 border-b-2 border-border pb-2">
              <input
                type="number"
                inputMode="decimal"
                placeholder="0"
                value={formAmount}
                onChange={(e) => setFormAmount(e.target.value)}
                className="w-full bg-transparent text-center text-[36px] font-bold text-text-primary outline-none placeholder:text-border"
              />
            </div>

            {/* Type Toggle */}
            <div className="mb-4 flex gap-2">
              <button
                type="button"
                onClick={() => setFormType("EXPENSE")}
                className={`flex-1 rounded-btn py-2 text-small font-medium transition-colors ${
                  formType === "EXPENSE"
                    ? "bg-danger text-white"
                    : "bg-bg text-text-secondary"
                }`}
              >
                支出
              </button>
              <button
                type="button"
                onClick={() => setFormType("INCOME")}
                className={`flex-1 rounded-btn py-2 text-small font-medium transition-colors ${
                  formType === "INCOME"
                    ? "bg-success text-white"
                    : "bg-bg text-text-secondary"
                }`}
              >
                收入
              </button>
            </div>

            {/* Category Grid */}
            <div className="mb-4">
              <p className="mb-2 text-caption text-text-secondary">分类</p>
              <div className="grid grid-cols-3 gap-2">
                {EXPENSE_CATEGORIES.map((cat) => {
                  const isActive = formCategory === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFormCategory(cat)}
                      className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 transition-colors ${
                        isActive
                          ? "border-primary bg-primary/10"
                          : "border-border"
                      }`}
                    >
                      <span className="text-lg">{CATEGORY_ICONS[cat] ?? "📦"}</span>
                      <span className="text-caption text-text-secondary">{cat}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Remark */}
            <div className="mb-4">
              <Input
                placeholder="备注（可选）"
                value={formRemark}
                onChange={(e) => setFormRemark(e.target.value)}
              />
            </div>

            {/* Date */}
            <div className="mb-4">
              <input
                type="date"
                value={formDate}
                max={format(new Date(), "yyyy-MM-dd")}
                onChange={(e) => setFormDate(e.target.value)}
                className="w-full rounded-xl border border-border bg-card px-4 py-2 text-small text-text-primary outline-none"
              />
            </div>

            {/* Error */}
            {formError && (
              <p className="mb-3 text-caption text-danger">{formError}</p>
            )}

            {/* Save */}
            <Button
              variant="primary"
              size="lg"
              loading={formLoading}
              disabled={!formAmount || Number(formAmount) <= 0}
              onClick={handleSave}
              className="w-full"
            >
              确认保存
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
