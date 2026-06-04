import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"

const ALLOWED_FIELDS = ["current_value", "title", "description", "deadline"]

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params

  // Verify ownership
  const { data: existing, error: findError } = await supabase
    .from("goals")
    .select("id, user_id")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (findError || !existing) {
    return NextResponse.json({ error: "Goal not found" }, { status: 404 })
  }

  const body = await request.json()
  const updates: Record<string, unknown> = {}

  for (const key of ALLOWED_FIELDS) {
    if (body[key] !== undefined) {
      updates[key] = key === "current_value" || key === "target_value"
        ? Number(body[key])
        : body[key]
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No valid fields to update" }, { status: 400 })
  }

  const { data, error } = await supabase
    .from("goals")
    .update(updates)
    .eq("id", id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ goal: data })
}
