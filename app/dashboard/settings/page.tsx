"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const fetchProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single()

        setProfile(data)
      }

      setLoading(false)
    }

    fetchProfile()
  }, [supabase])

  const handleProfileUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)

    try {
      const formData = new FormData(e.currentTarget)

      await supabase.from("profiles").update({
        display_name: formData.get("display_name"),
        bio: formData.get("bio"),
      })

      setSaving(false)
    } catch (error) {
      console.error("Update error:", error)
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4 flex items-center justify-center">
        <p className="text-white">Loading settings...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

        <Tabs defaultValue="profile" className="w-full space-y-6">
          <TabsList className="bg-slate-800/50 border border-purple-500/20">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
            <TabsTrigger value="storage">Storage</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Profile Settings</CardTitle>
                <CardDescription className="text-purple-300">Manage your account information</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div>
                    <label className="text-white text-sm font-medium">Display Name</label>
                    <Input
                      name="display_name"
                      defaultValue={profile?.display_name || ""}
                      placeholder="Your name"
                      className="bg-slate-700/50 border-purple-500/20 text-white mt-2"
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium">Bio</label>
                    <Input
                      name="bio"
                      defaultValue={profile?.bio || ""}
                      placeholder="Tell us about yourself"
                      className="bg-slate-700/50 border-purple-500/20 text-white mt-2"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-4">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Privacy & Security</CardTitle>
                <CardDescription className="text-purple-300">Control your data and privacy settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Public Collections</p>
                    <p className="text-gray-400 text-sm">Allow others to see your collections</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4" defaultChecked={false} />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Show Watch History</p>
                    <p className="text-gray-400 text-sm">Display what you've been watching</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4" defaultChecked={true} />
                </div>

                <Button
                  variant="outline"
                  className="w-full border-red-500/20 text-red-300 bg-transparent hover:bg-red-500/10"
                >
                  Clear All Watch History
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="storage" className="space-y-4">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">Storage</CardTitle>
                <CardDescription className="text-purple-300">Manage your media storage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-white font-medium">Media Library</span>
                    <span className="text-gray-400">2.3 GB / 100 GB</span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-500 to-purple-500 h-full w-2/3" />
                  </div>
                </div>

                <p className="text-gray-400 text-sm">You have plenty of storage available for more content.</p>

                <Button variant="outline" className="border-purple-500/20 text-purple-300 bg-transparent">
                  Upgrade Storage
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about" className="space-y-4">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">About CINEVO</CardTitle>
                <CardDescription className="text-purple-300">Version information and support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-400">Version</p>
                  <p className="text-white font-medium">1.0.0 BETA</p>
                </div>

                <div>
                  <p className="text-gray-400">Status</p>
                  <p className="text-green-400">Ready for Launch</p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="border-purple-500/20 text-purple-300 bg-transparent flex-1">
                    Help & Support
                  </Button>
                  <Button variant="outline" className="border-purple-500/20 text-purple-300 bg-transparent flex-1">
                    Send Feedback
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
