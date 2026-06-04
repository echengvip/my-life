"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"
import { Button, Input, Card } from "@/components/ui"

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [nickname, setNickname] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("请填写邮箱和密码")
      return
    }

    if (mode === "register" && !nickname.trim()) {
      setError("请填写昵称")
      return
    }

    setLoading(true)

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { nickname: nickname.trim() },
          },
        })
        if (error) throw error
      }

      router.push("/dashboard")
      router.refresh()
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("发生未知错误，请重试")
      }
    } finally {
      setLoading(false)
    }
  }

  const emailError    = error && error.includes("邮箱") ? error : undefined
  const passwordError = error && error.includes("密码") ? error : undefined
  const nicknameError = error && error.includes("昵称") ? error : undefined
  const generalError  = (!emailError && !passwordError && !nicknameError) ? error : undefined

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4">
      <div className="w-full max-w-[375px]">
        {/* ── Header ── */}
        <div className="mb-8 text-center">
          <div className="mb-3 text-5xl">📖</div>
          <h1 className="text-h1 text-text-primary">My Life</h1>
          <p className="mt-1 text-small text-text-secondary">记录你的每一天</p>
        </div>

        {/* ── Card ── */}
        <Card padding="p-6">
          {/* Tab Switcher */}
          <div className="mb-6 flex rounded-xl bg-bg p-1">
            <button
              type="button"
              onClick={() => { setMode("login"); setError("") }}
              className={`flex-1 rounded-lg py-2 text-small font-medium transition-colors ${
                mode === "login"
                  ? "bg-card text-text-primary shadow-sm"
                  : "text-text-secondary"
              }`}
            >
              登录
            </button>
            <button
              type="button"
              onClick={() => { setMode("register"); setError("") }}
              className={`flex-1 rounded-lg py-2 text-small font-medium transition-colors ${
                mode === "register"
                  ? "bg-card text-text-primary shadow-sm"
                  : "text-text-secondary"
              }`}
            >
              注册
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <Input
                type="text"
                placeholder="昵称"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                error={nicknameError}
              />
            )}

            <Input
              type="email"
              placeholder="邮箱"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
            />

            <Input
              type="password"
              placeholder="密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passwordError}
            />

            {/* General error (e.g. Supabase auth error) */}
            {generalError && (
              <p className="text-caption text-danger">{generalError}</p>
            )}

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              disabled={loading}
              className="w-full"
            >
              {mode === "login" ? "登录" : "注册"}
            </Button>
          </form>
        </Card>

        {/* ── Footer ── */}
        <p className="mt-6 text-center text-small text-text-secondary">
          {mode === "login" ? (
            <>
              还没有账号？{" "}
              <button
                type="button"
                onClick={() => { setMode("register"); setError("") }}
                className="font-medium text-primary"
              >
                立即注册
              </button>
            </>
          ) : (
            <>
              已有账号？{" "}
              <button
                type="button"
                onClick={() => { setMode("login"); setError("") }}
                className="font-medium text-primary"
              >
                立即登录
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
