import { clsx, type ClassValue } from "clsx"
import { format, parseISO } from "date-fns"
import { zhCN } from "date-fns/locale"

/**
 * 合并 className，支持条件类名
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/**
 * 格式化金额为人民币显示
 * @example formatCurrency(128.5) → "¥128.50"
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
  }).format(amount)
}

/**
 * 格式化 ISO 日期为可读中文格式
 * @example formatDate("2026-06-04") → "2026年6月4日"
 */
export function formatDate(date: string, pattern: string = "yyyy年M月d日"): string {
  try {
    return format(parseISO(date), pattern, { locale: zhCN })
  } catch {
    return date
  }
}

/**
 * 格式化 ISO 日期为相对时间（今天/昨天/N天前）
 */
export function formatRelativeDate(date: string): string {
  try {
    const d = parseISO(date)
    const now = new Date()
    const diffMs = now.getTime() - d.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return "今天"
    if (diffDays === 1) return "昨天"
    if (diffDays < 7) return `${diffDays}天前`
    return format(d, "yyyy年M月d日", { locale: zhCN })
  } catch {
    return date
  }
}

/**
 * 计算周年数（用于纪念日）
 * @example getAnniversaryYears("2020-06-04") → 6
 */
export function getAnniversaryYears(date: string): number {
  try {
    const d = parseISO(date)
    const now = new Date()
    return now.getFullYear() - d.getFullYear()
  } catch {
    return 0
  }
}

/**
 * 计算倒计时天数
 * @example getDaysLeft("2026-12-25") → 204
 */
export function getDaysLeft(date: string): number {
  try {
    const d = parseISO(date)
    const now = new Date()
    const target = new Date(now.getFullYear(), d.getMonth(), d.getDate())
    if (target < now) {
      target.setFullYear(target.getFullYear() + 1)
    }
    return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  } catch {
    return 0
  }
}
