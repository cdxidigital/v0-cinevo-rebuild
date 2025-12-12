import { createClient } from "@/lib/supabase/server"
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

    const { serverId } = await request.json()

    // Get server connection
    const { data: server, error: serverError } = await supabase
      .from("server_connections")
      .select("*")
      .eq("id", serverId)
      .eq("user_id", user.id)
      .single()

    if (serverError || !server) {
      return NextResponse.json({ error: "Server not found" }, { status: 404 })
    }

    // Sync logic varies by server type
    let mediaItems: any[] = []

    if (server.connection_type === "jellyfin") {
      mediaItems = await syncJellyfin(server)
    } else if (server.connection_type === "plex") {
      mediaItems = await syncPlex(server)
    } else if (server.connection_type === "emby") {
      mediaItems = await syncEmby(server)
    }

    // Save synced items
    for (const item of mediaItems) {
      await supabase.from("media").upsert(
        {
          user_id: user.id,
          ...item,
        },
        { onConflict: "source_url" },
      )
    }

    // Update last sync time
    await supabase.from("server_connections").update({ last_sync: new Date().toISOString() }).eq("id", serverId)

    return NextResponse.json({
      success: true,
      synced: mediaItems.length,
    })
  } catch (error) {
    console.error("Sync error:", error)
    return NextResponse.json({ error: "Sync failed" }, { status: 500 })
  }
}

async function syncJellyfin(server: any) {
  // Implement Jellyfin API sync
  try {
    const response = await fetch(`${server.server_url}/Items?api_key=${server.api_key}`)
    const data = await response.json()

    return (
      data.Items?.map((item: any) => ({
        title: item.Name,
        description: item.Overview,
        media_type: item.Type === "Series" ? "series" : "movie",
        source_type: "streaming",
        source_url: `${server.server_url}/Items/${item.Id}`,
        poster_url: `${server.server_url}/Images/${item.Id}`,
        metadata: { jellyfin_id: item.Id, server_id: server.id },
      })) || []
    )
  } catch (error) {
    console.error("Jellyfin sync error:", error)
    return []
  }
}

async function syncPlex(server: any) {
  // Implement Plex API sync
  try {
    const response = await fetch(`${server.server_url}/library/sections`, {
      headers: {
        "X-Plex-Token": server.api_key,
        Accept: "application/json",
      },
    })
    const data = await response.json()

    const items: any[] = []
    // Process Plex sections
    return items
  } catch (error) {
    console.error("Plex sync error:", error)
    return []
  }
}

async function syncEmby(server: any) {
  // Implement Emby API sync
  try {
    const response = await fetch(`${server.server_url}/Items?api_key=${server.api_key}`)
    const data = await response.json()

    return (
      data.Items?.map((item: any) => ({
        title: item.Name,
        description: item.Overview,
        media_type: item.Type === "Series" ? "series" : "movie",
        source_type: "streaming",
        source_url: `${server.server_url}/Items/${item.Id}`,
        poster_url: `${server.server_url}/Images/${item.Id}`,
        metadata: { emby_id: item.Id, server_id: server.id },
      })) || []
    )
  } catch (error) {
    console.error("Emby sync error:", error)
    return []
  }
}
