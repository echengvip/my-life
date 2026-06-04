import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { data, error } = await supabase
    .from("anniversaries")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ anniversaries: data ?? [] })
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await request.json()
  const { title, date, type } = body

  if (!title || !date || !type) {
    return NextResponse.json({ error: "Missing required fields: title, date, type" }, { status: 400 })
  }

  if (!["BIRTHDAY", "RELATIONSHIP", "WEDDING", "CUSTOM"].includes(type)) {
    return NextResponse.json({ error: "Invalid anniversary type" }, { status: 400 })
  }

  const { data, error } = await supabase
    .from("anniversaries")
    .insert({ user_id: user.id, title, date, type })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ anniversary: data }, { status: 201 })
}
