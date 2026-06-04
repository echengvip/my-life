import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4">
      <h1 className="text-[72px] font-bold text-primary/30">404</h1>
      <p className="mt-2 text-small text-text-secondary">页面不存在</p>
      <Link
        href="/dashboard"
        className="mt-6 rounded-btn bg-primary px-6 py-3 text-small font-semibold text-white"
      >
        回到首页
      </Link>
    </div>
  )
}
