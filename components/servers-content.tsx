"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Server, RefreshCw, Trash2, Plus, Wifi } from "lucide-react"
import Link from "next/link"

interface ServersContentProps {
  userId: string
}

export function ServersContent({ userId }: ServersContentProps) {
  const [servers, setServers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchServers = async () => {
      const { data } = await supabase.from("server_connections").select("*").eq("user_id", userId)
      setServers(data || [])
      setLoading(false)
    }

    fetchServers()
  }, [userId, supabase])

  const handleRemove = async (id: string) => {
    await supabase.from("server_connections").delete().eq("id", id)
    setServers(servers.filter((s) => s.id !== id))
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Connected Servers</h1>
          <p className="text-muted-foreground">Manage your media server connections</p>
        </div>
        <Button className="gap-2 gradient-cyan-green text-background font-bold" asChild>
          <Link href="/dashboard/import">
            <Plus className="w-4 h-4" />
            Add Server
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-[#00c1f4]" />
          <p className="text-muted-foreground">Loading servers...</p>
        </div>
      ) : servers.length === 0 ? (
        <div className="bg-card/50 border border-border/40 rounded-xl p-12 text-center">
          <Server className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
          <h3 className="text-xl font-bold mb-2">No servers connected</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Connect to Jellyfin, Plex, Emby or your own media server to import content
          </p>
          <Button className="gap-2 gradient-cyan-green text-background font-bold" asChild>
            <Link href="/dashboard/import">
              <Plus className="w-4 h-4" />
              Connect Server
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {servers.map((server) => (
            <div key={server.id} className="bg-card/50 border border-border/40 rounded-xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#00c1f4]/10 flex items-center justify-center">
                    <Server className="w-5 h-5 text-[#00c1f4]" />
                  </div>
                  <div>
                    <h3 className="font-bold">{server.name}</h3>
                    <p className="text-xs text-muted-foreground capitalize">{server.connection_type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Wifi className="w-4 h-4 text-[#13b97e]" />
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 truncate">{server.server_url}</p>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2 border-border/50 bg-transparent">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Sync
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-[#ed4133]/30 text-[#ed4133] bg-transparent hover:bg-[#ed4133]/10"
                  onClick={() => handleRemove(server.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
