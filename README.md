# My Life

> 记录你的每一天

一个极简的、可回顾一生的人生记录系统。记录日常生活、消费行为、成长轨迹、人生目标和重要纪念日。

## 技术栈

- **前端:** Next.js 14 (App Router) + TypeScript + TailwindCSS
- **后端:** Supabase (Auth + PostgreSQL + RLS + Storage)
- **AI:** OpenAI GPT-4o-mini
- **部署:** Vercel

## 本地启动

```bash
# 1. 克隆项目
git clone <your-repo> my-life
cd my-life

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env.local
```

编辑 `.env.local` 填入真实的 Key：

| 变量 | 获取方式 |
|------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Settings → API → anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Settings → API → service_role key（保密） |
| `OPENAI_API_KEY` | [platform.openai.com](https://platform.openai.com) → API Keys |

```bash
# 4. 导入数据库
# 打开 Supabase Dashboard → SQL Editor
# 粘贴 supabase/schema.sql → 点击 Run

# 5. 启动开发服务器
npm run dev
```

打开 http://localhost:3000

## Vercel 部署

1. `git push` 到 GitHub
2. [vercel.com](https://vercel.com) → New Project → Import 仓库
3. Settings → Environment Variables 填入上述 4 个 Key
4. Deploy（首次部署约 2 分钟）

## 项目结构

```
my-life/
├── app/
│   ├── (auth)/login/              ← 登录/注册
│   ├── (main)/
│   │   ├── dashboard/             ← 首页
│   │   ├── record/                ← 记录 CRUD
│   │   ├── expense/               ← 记账 + 图表
│   │   ├── goal/                  ← 目标 + 进度
│   │   ├── timeline/              ← 人生时间轴
│   │   └── profile/               ← 个人中心
│   └── api/                       ← REST API
├── components/
│   ├── ui/                        ← 基础组件库
│   ├── shared/                    ← 共享组件
│   ├── record/                   ← 记录组件
│   └── timeline/                 ← 时间轴组件
├── lib/                           ← 工具库
├── types/                         ← 类型定义
└── supabase/                      ← 数据库 Schema
```

## 功能模块

- 📖 **记录系统** — 日记 / 笔记 / 照片，心情 + 位置
- 💰 **记账系统** — 收入支出，分类统计，月度图表
- 🎯 **目标系统** — 进度追踪，截止日期倒计时
- 💕 **纪念日** — 周年计算，倒计时提醒
- 📜 **人生时间轴** — 全模块聚合，年度回顾
- 🤖 **AI 每日总结** — GPT-4o-mini 生成温暖总结

## License

MIT
