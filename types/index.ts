// ============================================================
// 类型别名
// ============================================================
export type RecordType     = "DIARY" | "PHOTO" | "NOTE"
export type ExpenseType    = "INCOME" | "EXPENSE"
export type AnniversaryType = "BIRTHDAY" | "RELATIONSHIP" | "WEDDING" | "CUSTOM"

// ============================================================
// 核心数据模型
// ============================================================

export interface UserProfile {
  id: string
  email: string
  nickname: string
  avatar?: string
  birthday?: string
  created_at: string
}

export interface LifeRecord {
  id: string
  user_id: string
  type: RecordType
  title?: string
  content?: string
  image_url?: string
  mood?: string
  location?: string
  created_at: string
}

export interface Expense {
  id: string
  user_id: string
  amount: number
  type: ExpenseType
  category: string
  remark?: string
  date: string
}

export interface Goal {
  id: string
  user_id: string
  title: string
  description?: string
  target_value: number
  current_value: number
  deadline?: string
  created_at: string
}

export interface Anniversary {
  id: string
  user_id: string
  title: string
  date: string
  type: AnniversaryType
  created_at: string
}

// ============================================================
// 聚合类型：时间轴
// ============================================================

export type TimelineSource = "RECORD" | "EXPENSE" | "GOAL" | "ANNIVERSARY"

export interface TimelineItem {
  id: string
  source: TimelineSource
  title: string
  description?: string
  date: string                // ISO date
  icon: string                // emoji
  category?: string           // expense category or record type
  link?: string               // 详情页路由
}

/** 时间轴展示用的聚合条目（含颜色） */
export interface TimelineEntry {
  id: string
  source: "record" | "expense" | "goal" | "anniversary"
  date: string
  icon: string
  color: string
  title: string
  subtitle?: string
}

// ============================================================
// 常量
// ============================================================

export const EXPENSE_CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Entertainment",
  "Housing",
  "Other",
] as const

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number]

export const ANNIVERSARY_ICONS: Record<AnniversaryType, string> = {
  BIRTHDAY: "🎂",
  RELATIONSHIP: "💕",
  WEDDING: "💍",
  CUSTOM: "⭐",
}

export const RECORD_TYPE_ICONS: Record<RecordType, string> = {
  DIARY: "📝",
  PHOTO: "📷",
  NOTE: "📌",
}
