import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  // Verify ownership
  const { data: record, error: findError } = await supabase
    .from("records")
    .select("id, user_id")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (findError || !record) {
    return NextResponse.json({ error: "Record not found" }, { status: 404 })
  }

  const { error: deleteError } = await supabase
    .from("records")
    .delete()
    .eq("id", id)

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
