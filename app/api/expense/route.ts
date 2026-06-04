import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"

export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const month = searchParams.get("month") // "2026-06"

  let query = supabase
    .from("expenses")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .order("id", { ascending: false })

  if (month) {
    const [year, m] = month.split("-").map(Number)
    const startDate = `${year}-${String(m).padStart(2, "0")}-01`
    const endDate = `${year}-${String(m).padStart(2, "0")}-${new Date(year, m, 0).getDate()}`
    query = query.gte("date", startDate).lte("date", endDate)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ expenses: data ?? [] })
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { amount, type, category, remark, date } = body

  if (!amount || !type || !category) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  if (!["INCOME", "EXPENSE"].includes(type)) {
    return NextResponse.json({ error: "Invalid expense type" }, { status: 400 })
  }

  const { data, error } = await supabase
    .from("expenses")
    .insert({
      user_id: user.id,
      amount: Number(amount),
      type,
      category,
      remark: remark || null,
      date: date || new Date().toISOString().slice(0, 10),
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ expense: data }, { status: 201 })
}
