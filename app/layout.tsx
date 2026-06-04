import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "My Life — 记录你的人生",
  description: "记录每一天，回顾你的一生",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full bg-[#F7F8FC] text-[#1F2937]">
        {children}
      </body>
    </html>
  )
}
