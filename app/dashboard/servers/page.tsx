"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ServersPage() {
  const [servers, setServers] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    const fetchServers = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      const { data } = await supabase.from("server_connections").select("*").eq("user_id", user.id)

      setServers(data || [])
    }

    fetchServers()
  }, [supabase])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Connected Servers</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {servers.map((server) => (
            <Card key={server.id} className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">{server.name}</CardTitle>
                <CardDescription className="text-purple-300 capitalize">{server.connection_type}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm mb-4">{server.server_url}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-purple-500/20 text-purple-300 bg-transparent">
                    Sync
                  </Button>
                  <Button variant="outline" size="sm" className="border-red-500/20 text-red-300 bg-transparent">
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
