"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Server, FileText, FolderUp } from "lucide-react"

export function ImportContent() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)

  const handleLocalFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoading(true)
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      const { error } = await supabase.from("media").insert({
        user_id: user.id,
        title: file.name.replace(/\.[^/.]+$/, ""),
        media_type: "movie",
        source_type: "local",
        source_url: file.name,
        file_path: file.name,
      })

      if (error) throw error
      router.push("/dashboard")
    } catch (error) {
      console.error("Import error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleServerConnection = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData(e.currentTarget)
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      const { error } = await supabase.from("server_connections").insert({
        user_id: user.id,
        name: formData.get("server_name"),
        server_url: formData.get("server_url"),
        connection_type: formData.get("connection_type"),
        api_key: formData.get("api_key"),
      })

      if (error) throw error
      router.push("/dashboard/servers")
    } catch (error) {
      console.error("Connection error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Import Media</h1>
        <p className="text-muted-foreground">Add content to your library from various sources</p>
      </div>

      <Tabs defaultValue="local" className="w-full max-w-3xl">
        <TabsList className="bg-card/50 border border-border/40 p-1 mb-6">
          <TabsTrigger
            value="local"
            className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
          >
            <Upload className="w-4 h-4" />
            Local Files
          </TabsTrigger>
          <TabsTrigger
            value="server"
            className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
          >
            <Server className="w-4 h-4" />
            Connect Server
          </TabsTrigger>
          <TabsTrigger
            value="manual"
            className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
          >
            <FileText className="w-4 h-4" />
            Manual Entry
          </TabsTrigger>
        </TabsList>

        <TabsContent value="local">
          <div className="bg-card/50 border border-border/40 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-2">Upload Local Files</h2>
            <p className="text-muted-foreground text-sm mb-6">Import video files from your computer</p>

            <div className="border-2 border-dashed border-border/60 rounded-xl p-12 text-center hover:border-[#00c1f4]/50 transition cursor-pointer">
              <input
                type="file"
                accept="video/*"
                onChange={handleLocalFileImport}
                disabled={loading}
                className="hidden"
                id="file-input"
              />
              <label htmlFor="file-input" className="block cursor-pointer">
                <FolderUp className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="font-semibold mb-1">Drag and drop or click to select</p>
                <p className="text-muted-foreground text-sm">MP4, MKV, AVI, MOV and more</p>
              </label>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="server">
          <div className="bg-card/50 border border-border/40 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-2">Connect Media Server</h2>
            <p className="text-muted-foreground text-sm mb-6">Link to Jellyfin, Plex, Emby, or custom server</p>

            <form onSubmit={handleServerConnection} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Server Name</label>
                <Input
                  name="server_name"
                  placeholder="My Home Server"
                  className="bg-secondary/50 border-border/50 h-11"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Server URL</label>
                <Input
                  name="server_url"
                  placeholder="http://192.168.1.100:8096"
                  className="bg-secondary/50 border-border/50 h-11"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Connection Type</label>
                <select
                  name="connection_type"
                  className="w-full bg-secondary/50 border border-border/50 rounded-lg px-3 py-2.5 h-11"
                  required
                >
                  <option value="jellyfin">Jellyfin</option>
                  <option value="plex">Plex</option>
                  <option value="emby">Emby</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">API Key</label>
                <Input
                  name="api_key"
                  placeholder="Your API key"
                  type="password"
                  className="bg-secondary/50 border-border/50 h-11"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 font-bold gradient-cyan-green text-background"
              >
                {loading ? "Connecting..." : "Connect Server"}
              </Button>
            </form>
          </div>
        </TabsContent>

        <TabsContent value="manual">
          <div className="bg-card/50 border border-border/40 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-2">Add Manually</h2>
            <p className="text-muted-foreground text-sm mb-6">Add media information manually</p>

            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input placeholder="Movie or Series Title" className="bg-secondary/50 border-border/50 h-11" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Year</label>
                <Input placeholder="2024" className="bg-secondary/50 border-border/50 h-11" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Input placeholder="Description" className="bg-secondary/50 border-border/50 h-11" />
              </div>
              <Button className="w-full h-11 font-bold gradient-cyan-green text-background">Add to Library</Button>
            </form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
