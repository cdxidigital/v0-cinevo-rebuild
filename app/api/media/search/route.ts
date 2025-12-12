import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get("q") || ""
    const mediaType = searchParams.get("type") || ""

    let dbQuery = supabase.from("media").select("*").eq("user_id", user.id)

    if (query) {
      dbQuery = dbQuery.ilike("title", `%${query}%`)
    }

    if (mediaType) {
      dbQuery = dbQuery.eq("media_type", mediaType)
    }

    const { data, error } = await dbQuery

    if (error) throw error

    return NextResponse.json({ data })
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json({ error: "Search failed" }, { status: 500 })
  }
}
