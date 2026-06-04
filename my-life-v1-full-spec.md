

---

```markdown
# My Life（我的人生）V1.0 完整项目说明书

Version: 1.0
Type: MVP 可运行系统
Stack: Next.js + Supabase + OpenAI
Last Updated: 2026-06-04

---

# 1. 项目愿景

My Life 是一个"人生记录系统"，用于记录：

- 日常生活（日记）
- 消费行为（记账）
- 成长轨迹（时间轴）
- 人生目标（Goal）
- 重要纪念日（Anniversary）

最终形成：

> 一个可回顾一生的数字人生档案系统

核心理念：记录人生，而不是管理人生社交关系。

---

# 2. 技术栈

## 前端
- Next.js 14（App Router）
- TypeScript
- TailwindCSS

## 后端
- Supabase（Auth + PostgreSQL + Storage）

## AI
- OpenAI GPT-4o-mini

## 部署
- Vercel（零配置）

---

# 3. 系统架构

```
Frontend (Next.js App Router)
        ↓
Supabase API Layer (Auth + RLS)
        ↓
PostgreSQL Database
        ↓
OpenAI API (AI Summary)
```

---

# 4. 项目目录结构

```
my-life/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx
│   ├── (main)/
│   │   ├── layout.tsx          ← 底部导航
│   │   ├── dashboard/
│   │   │   └── page.tsx        ← 首页
│   │   ├── record/
│   │   │   ├── page.tsx        ← 记录列表
│   │   │   ├── new/
│   │   │   │   └── page.tsx    ← 新建记录
│   │   │   └── [id]/
│   │   │       └── page.tsx    ← 记录详情
│   │   ├── expense/
│   │   │   └── page.tsx        ← 记账
│   │   ├── goal/
│   │   │   └── page.tsx        ← 目标
│   │   ├── timeline/
│   │   │   └── page.tsx        ← 时间轴
│   │   └── profile/
│   │       └── page.tsx        ← 个人中心
│   └── api/
│       ├── record/
│       │   ├── route.ts        ← GET/POST
│       │   └── [id]/
│       │       └── route.ts    ← DELETE
│       ├── expense/
│       │   └── route.ts        ← GET/POST
│       ├── goal/
│       │   ├── route.ts        ← GET/POST
│       │   └── [id]/
│       │       └── route.ts    ← PATCH
│       ├── anniversary/
│       │   └── route.ts        ← GET/POST
│       └── ai/
│           └── summary/
│               └── route.ts    ← POST AI总结
├── components/
│   ├── ui/                     ← 基础组件
│   ├── shared/
│   │   └── AISummaryCard.tsx
│   ├── record/
│   │   └── RecentRecords.tsx
│   ├── expense/
│   └── goal/
├── lib/
│   ├── supabase.ts             ← 浏览器端 client
│   ├── supabase-server.ts      ← 服务端 client
│   ├── openai.ts               ← OpenAI client
│   └── utils.ts                ← 工具函数
├── types/
│   └── index.ts                ← 全局类型定义
├── middleware.ts               ← 路由保护
├── supabase/
│   └── schema.sql              ← 数据库建表 SQL
├── docs/
│   └── my-life-v1-full-spec.md ← 本文件
├── .env.local                  ← 环境变量
└── README.md
```

---

# 5. 功能模块（MVP）

## 5.1 用户系统

### 功能
- 邮箱 + 密码注册 / 登录
- 用户信息存储（昵称、生日、头像）
- 新用户自动创建 profile（触发器）

### 类型定义
```typescript
interface UserProfile {
  id: string
  email: string
  nickname: string
  avatar?: string
  birthday?: string
  created_at: string
}
```

---

## 5.2 记录系统（核心）

### 功能
- 创建日记 / 笔记 / 照片记录
- 记录心情（emoji）
- 记录位置
- 查看 / 删除记录

### 类型定义
```typescript
interface LifeRecord {
  id: string
  user_id: string
  type: "DIARY" | "PHOTO" | "NOTE"
  title?: string
  content?: string
  image_url?: string
  mood?: string
  location?: string
  created_at: string
}
```

### 页面
- `/record` 记录列表（tab 过滤：全部/日记/笔记/照片）
- `/record/new` 新建记录
- `/record/[id]` 记录详情 + 删除

### API
```
GET    /api/record          ← 支持 ?type= 和 ?limit=
POST   /api/record
DELETE /api/record/:id
```

---

## 5.3 记账系统

### 功能
- 支出 / 收入记录
- 分类统计
- 月度图表（recharts）
- 按日期分组展示

### 类型定义
```typescript
interface Expense {
  id: string
  user_id: string
  amount: number
  type: "INCOME" | "EXPENSE"
  category: string
  remark?: string
  date: string
}
```

### 分类枚举
```
Food | Transport | Shopping | Entertainment | Housing | Other
```

### 页面
- `/expense` 月度统计 + 图表 + 列表 + 新建弹窗

### API
```
GET  /api/expense    ← 支持 ?month=2026-06
POST /api/expense
```

---

## 5.4 目标系统

### 功能
- 创建人生目标
- 进度追踪（进度条）
- 更新当前进度
- 截止日期倒计时

### 类型定义
```typescript
interface Goal {
  id: string
  user_id: string
  title: string
  description?: string
  target_value: number
  current_value: number
  deadline?: string
  created_at: string
}
```

### 页面
- `/goal` 目标列表 + 进度条 + 新建弹窗

### API
```
GET   /api/goal
POST  /api/goal
PATCH /api/goal/:id    ← 更新 current_value
```

---

## 5.5 纪念日系统

### 功能
- 创建纪念日
- 倒计时 / 已过天数
- 周年数计算
- 分类图标

### 类型定义
```typescript
interface Anniversary {
  id: string
  user_id: string
  title: string
  date: string
  type: "BIRTHDAY" | "RELATIONSHIP" | "WEDDING" | "CUSTOM"
  created_at: string
}
```

### 类型图标映射
```
BIRTHDAY     → 🎂
RELATIONSHIP → 💕
WEDDING      → 💍
CUSTOM       → ⭐
```

### API
```
GET  /api/anniversary
POST /api/anniversary
```

---

## 5.6 人生时间轴（核心展示）

### 功能
- 聚合所有模块数据
- 按年份 → 月份分组展示
- 类型过滤
- 懒加载（先加载最近1年）

### 数据来源
聚合：Record + Expense + Goal + Anniversary

### 展示结构
```
▼ 2026
  6月
    📝 写了一篇日记：今天很充实
    💰 消费 128元（Food）
  5月
    🎯 完成目标：学习 TypeScript
▼ 2025
  12月
    💍 结婚纪念日
```

### 页面
- `/timeline` 完整时间轴

---

## 5.7 AI 每日总结（核心 AI 功能）

### 功能
- 用户手动触发生成
- 分析今日记录 + 消费 + 目标
- 输出温暖简洁的总结（100字以内）

### 输入数据
```typescript
{
  records: LifeRecord[]     // 今日记录
  expenses: Expense[]       // 今日消费
  goals: Goal[]             // 进行中目标
}
```

### 输出示例
```
今天你记录了4件事，消费128元，完成1个目标步骤。
整体是高效充实的一天，继续保持！
```

### OpenAI Prompt
```
你是一个温暖的人生记录分析助手。
请根据用户今日数据，生成简洁、温暖、有洞察力的每日总结。
要求：中文、100字以内、结尾有一句鼓励。
```

### API
```
POST /api/ai/summary
```

---

# 6. 数据库设计（Supabase）

## 6.1 表结构总览

| 表名 | 说明 | RLS |
|------|------|-----|
| users | 用户信息 | ✅ self only |
| records | 生活记录 | ✅ self only |
| expenses | 消费记录 | ✅ self only |
| goals | 人生目标 | ✅ self only |
| anniversaries | 纪念日 | ✅ self only |

## 6.2 users 表
```sql
id          uuid  PK (references auth.users)
email       text  NOT NULL
nickname    text  NOT NULL DEFAULT 'My Life'
avatar      text
birthday    date
created_at  timestamptz DEFAULT now()
```

## 6.3 records 表
```sql
id          uuid  PK DEFAULT uuid_generate_v4()
user_id     uuid  FK → users.id
type        text  CHECK IN ('DIARY','PHOTO','NOTE')
title       text
content     text
image_url   text
mood        text
location    text
created_at  timestamptz DEFAULT now()
```

## 6.4 expenses 表
```sql
id          uuid  PK DEFAULT uuid_generate_v4()
user_id     uuid  FK → users.id
amount      numeric(10,2) NOT NULL
type        text  CHECK IN ('INCOME','EXPENSE')
category    text  NOT NULL DEFAULT 'Other'
remark      text
date        date  NOT NULL DEFAULT current_date
```

## 6.5 goals 表
```sql
id             uuid  PK DEFAULT uuid_generate_v4()
user_id        uuid  FK → users.id
title          text  NOT NULL
description    text
target_value   numeric(10,2) DEFAULT 100
current_value  numeric(10,2) DEFAULT 0
deadline       date
created_at     timestamptz DEFAULT now()
```

## 6.6 anniversaries 表
```sql
id          uuid  PK DEFAULT uuid_generate_v4()
user_id     uuid  FK → users.id
title       text  NOT NULL
date        date  NOT NULL
type        text  CHECK IN ('BIRTHDAY','RELATIONSHIP','WEDDING','CUSTOM')
created_at  timestamptz DEFAULT now()
```

---

# 7. UI 设计规范

## 7.1 风格
- 极简主义
- 卡片化布局
- Apple Journal 风格
- 移动端优先（Mobile First）

## 7.2 颜色系统
```
Primary:     #4F7DF3   ← 主色蓝
Background:  #F7F8FC   ← 页面背景
Card:        #FFFFFF   ← 卡片白
Text:        #1A1A1A   ← 主文字
SubText:     #9CA3AF   ← 次要文字
Success:     #10B981   ← 绿色
Warning:     #F59E0B   ← 黄色
Danger:      #EF4444   ← 红色
```

## 7.3 字体
```
英文：SF Pro / Inter
中文：PingFang SC / Noto Sans SC
代码：SF Mono
```

## 7.4 布局规范
```
最大宽度：375px（移动端）
页面内边距：16px
卡片圆角：16px（大卡片）/ 12px（小卡片）
间距系统：4px 基础单位（4/8/12/16/24/32px）
```

## 7.5 组件规范

### 卡片
```
背景：#FFFFFF
圆角：rounded-2xl（16px）
阴影：shadow-sm
内边距：p-4（16px）
```

### 主按钮
```
背景：#4F7DF3
文字：白色
圆角：rounded-xl
高度：48px
```

### 输入框
```
背景：#FFFFFF
边框：border border-gray-200
圆角：rounded-xl
聚焦：ring-2 ring-[#4F7DF3]
```

---

# 8. 底部导航结构

```
[🏠 首页] [📖 记录] [＋新建] [💰 记账] [👤 我的]
```

- 新建按钮：蓝色圆形，比其他 tab 上浮，有阴影
- 路由映射：
  - 🏠 → /dashboard
  - 📖 → /record
  - ＋ → /record/new
  - 💰 → /expense
  - 👤 → /profile

---

# 9. 环境变量

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI
OPENAI_API_KEY=sk-your-openai-key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

# 10. 非功能需求

## 性能
- 首屏加载 < 2s
- API 响应 < 500ms

## 安全
- Supabase RLS 必须开启（所有表）
- 所有 API route 必须验证用户身份
- 环境变量不得暴露在前端

## 可扩展性
- 所有模块支持未来 AI 扩展
- 数据结构预留扩展字段

---

# 11. MVP 成功标准

## 用户行为指标
- D1 留存 > 40%
- D7 留存 > 25%
- 每日记录 ≥ 1 条

## 产品技术指标
- AI 每日总结生成成功率 > 95%
- 记录创建成功率 > 99%
- 构建无 TypeScript 错误

---

# 12. 禁止事项（严格遵守）

❌ 不做社交功能
❌ 不做聊天系统
❌ 不做复杂权限管理
❌ 不做朋友圈 / 动态
❌ 不做 AI 聊天机器人
❌ 不做多用户协作
❌ 不过度设计，保持 MVP 精简

---

# 13. 开发顺序（推荐）

```
Step 1  → 项目初始化 + 目录结构
Step 2  → Supabase SQL + 类型定义 + Lib
Step 3  → 登录系统 + middleware
Step 4  → 主布局 + 底部导航
Step 5  → Dashboard 首页
Step 6  → 记录系统（CRUD）
Step 7  → 记账系统
Step 8  → 目标系统
Step 9  → 纪念日系统
Step 10 → 人生时间轴
Step 11 → AI 每日总结 API
Step 12 → 个人中心
Step 13 → 最终检查 + 构建 + 部署
```

---

# 14. 一键启动说明

```bash
# 1. 克隆项目
git clone <your-repo> my-life
cd my-life

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env.local
# 编辑 .env.local 填入真实的 key

# 4. 导入数据库
# 打开 Supabase Dashboard → SQL Editor
# 粘贴 supabase/schema.sql → 点击 Run

# 5. 启动开发服务器
npm run dev

# ✅ 打开 http://localhost:3000
```

---

# END OF SPEC
# My Life V1.0 — 可运行 MVP 说明书
```

---
