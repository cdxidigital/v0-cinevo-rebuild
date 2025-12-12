import { createClient } from "@/lib/supabase/server"
import { put } from "@vercel/blob"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const title = formData.get("title") as string
    const mediaType = formData.get("mediaType") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Upload to Vercel Blob
    const blob = await put(`cinevo/${user.id}/${file.name}`, file, {
      access: "private",
    })

    // Save metadata to database
    const { error } = await supabase.from("media").insert({
      user_id: user.id,
      title: title || file.name.replace(/\.[^/.]+$/, ""),
      media_type: mediaType,
      source_type: "local",
      source_url: blob.url,
      file_path: blob.pathname,
    })

    if (error) throw error

    return NextResponse.json({
      success: true,
      url: blob.url,
      pathname: blob.pathname,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
