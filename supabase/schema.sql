-- ============================================================
-- My Life V1.0 — 完整数据库 Schema
-- 使用方法：在 Supabase Dashboard → SQL Editor → 粘贴并 Run
-- 幂等安全：可重复执行，已存在对象会自动跳过或替换
-- ============================================================

-- 0. 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. users 表（继承 auth.users）
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id          UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email       TEXT NOT NULL,
  nickname    TEXT NOT NULL DEFAULT 'My Life',
  avatar      TEXT,
  birthday    DATE,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 自动创建 profile 触发器函数
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, nickname)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'nickname', 'My Life')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 删除旧触发器后重建（幂等）
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- 2. records 表（生活记录）
-- ============================================================
CREATE TABLE IF NOT EXISTS records (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('DIARY','PHOTO','NOTE')),
  title       TEXT,
  content     TEXT,
  image_url   TEXT,
  mood        TEXT,
  location    TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_records_user_id    ON records(user_id);
CREATE INDEX IF NOT EXISTS idx_records_created_at ON records(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_records_type       ON records(type);

-- ============================================================
-- 3. expenses 表（消费记录）
-- ============================================================
CREATE TABLE IF NOT EXISTS expenses (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount      NUMERIC(10,2) NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('INCOME','EXPENSE')),
  category    TEXT NOT NULL DEFAULT 'Other',
  remark      TEXT,
  date        DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE INDEX IF NOT EXISTS idx_expenses_user_id ON expenses(user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date    ON expenses(date DESC);

-- ============================================================
-- 4. goals 表（人生目标）
-- ============================================================
CREATE TABLE IF NOT EXISTS goals (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title          TEXT NOT NULL,
  description    TEXT,
  target_value   NUMERIC(10,2) DEFAULT 100,
  current_value  NUMERIC(10,2) DEFAULT 0,
  deadline       DATE,
  created_at     TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_goals_user_id ON goals(user_id);

-- ============================================================
-- 5. anniversaries 表（纪念日）
-- ============================================================
CREATE TABLE IF NOT EXISTS anniversaries (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title       TEXT NOT NULL,
  date        DATE NOT NULL,
  type        TEXT NOT NULL CHECK (type IN ('BIRTHDAY','RELATIONSHIP','WEDDING','CUSTOM')),
  created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_anniversaries_user_id ON anniversaries(user_id);

-- ============================================================
-- RLS 策略（Row Level Security — 仅允许访问自己的数据）
-- ============================================================

-- 启用 RLS
ALTER TABLE users         ENABLE ROW LEVEL SECURITY;
ALTER TABLE records       ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses      ENABLE ROW LEVEL SECURITY;
ALTER TABLE goals         ENABLE ROW LEVEL SECURITY;
ALTER TABLE anniversaries ENABLE ROW LEVEL SECURITY;

-- --- users: 只能读写自己的 profile ---
DROP POLICY IF EXISTS "Users can read own profile"   ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;

CREATE POLICY "Users can read own profile"   ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- --- records: 读/写/删 ---
DROP POLICY IF EXISTS "Users can read own records"   ON records;
DROP POLICY IF EXISTS "Users can insert own records" ON records;
DROP POLICY IF EXISTS "Users can delete own records" ON records;

CREATE POLICY "Users can read own records"   ON records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own records" ON records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own records" ON records FOR DELETE USING (auth.uid() = user_id);

-- --- expenses: 读/写 ---
DROP POLICY IF EXISTS "Users can read own expenses"   ON expenses;
DROP POLICY IF EXISTS "Users can insert own expenses" ON expenses;

CREATE POLICY "Users can read own expenses"   ON expenses FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own expenses" ON expenses FOR INSERT WITH CHECK (auth.uid() = user_id);

-- --- goals: 读/写/改 ---
DROP POLICY IF EXISTS "Users can read own goals"   ON goals;
DROP POLICY IF EXISTS "Users can insert own goals" ON goals;
DROP POLICY IF EXISTS "Users can update own goals" ON goals;

CREATE POLICY "Users can read own goals"   ON goals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own goals" ON goals FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own goals" ON goals FOR UPDATE USING (auth.uid() = user_id);

-- --- anniversaries: 读/写 ---
DROP POLICY IF EXISTS "Users can read own anniversaries"   ON anniversaries;
DROP POLICY IF EXISTS "Users can insert own anniversaries" ON anniversaries;

CREATE POLICY "Users can read own anniversaries"   ON anniversaries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own anniversaries" ON anniversaries FOR INSERT WITH CHECK (auth.uid() = user_id);
