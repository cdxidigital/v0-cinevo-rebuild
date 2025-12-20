"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ImportPage() {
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

      // In a real app, you'd upload to blob storage and get a URL
      // For now, we'll just add a local reference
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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Import Media</h1>
          <p className="text-gray-400 mt-2">Add content to your library from various sources</p>
        </div>

        <Tabs defaultValue="local" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 border border-purple-500/20">
            <TabsTrigger value="local">Local Files</TabsTrigger>
            <TabsTrigger value="server">Connect Server</TabsTrigger>
            <TabsTrigger value="manual">Manual Entry</TabsTrigger>
          </TabsList>

          <TabsContent value="local" className="space-y-4 mt-6">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Upload Local Files</CardTitle>
                <CardDescription className="text-purple-300">Import video files from your computer</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-purple-500/30 rounded-lg p-8 text-center hover:border-purple-500/60 transition cursor-pointer">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleLocalFileImport}
                    disabled={loading}
                    className="hidden"
                    id="file-input"
                  />
                  <label htmlFor="file-input" className="block cursor-pointer">
                    <p className="text-white font-semibold">Drag and drop or click to select</p>
                    <p className="text-gray-400 text-sm mt-2">MP4, MKV, AVI, MOV and more</p>
                  </label>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="server" className="space-y-4 mt-6">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Connect Media Server</CardTitle>
                <CardDescription className="text-purple-300">
                  Link to Jellyfin, Plex, Emby, or custom server
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleServerConnection} className="space-y-4">
                  <div>
                    <label className="text-white text-sm font-medium">Server Name</label>
                    <Input
                      name="server_name"
                      placeholder="My Home Server"
                      className="bg-slate-700/50 border-purple-500/20 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white text-sm font-medium">Server URL</label>
                    <Input
                      name="server_url"
                      placeholder="http://192.168.1.100:8096"
                      className="bg-slate-700/50 border-purple-500/20 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white text-sm font-medium">Connection Type</label>
                    <select
                      name="connection_type"
                      className="w-full bg-slate-700/50 border border-purple-500/20 rounded text-white px-3 py-2"
                      required
                    >
                      <option value="jellyfin">Jellyfin</option>
                      <option value="plex">Plex</option>
                      <option value="emby">Emby</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-white text-sm font-medium">API Key</label>
                    <Input
                      name="api_key"
                      placeholder="Your API key"
                      type="password"
                      className="bg-slate-700/50 border-purple-500/20 text-white"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600"
                  >
                    {loading ? "Connecting..." : "Connect Server"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="manual" className="space-y-4 mt-6">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Add Manually</CardTitle>
                <CardDescription className="text-purple-300">Add media information manually</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div>
                    <label className="text-white text-sm font-medium">Title</label>
                    <Input
                      placeholder="Movie or Series Title"
                      className="bg-slate-700/50 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-white text-sm font-medium">Description</label>
                    <Input placeholder="Description" className="bg-slate-700/50 border-purple-500/20 text-white" />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500">Add to Library</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
