"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Shield, HardDrive, Info, Loader2 } from "lucide-react"

interface SettingsContentProps {
  userId: string
}

export function SettingsContent({ userId }: SettingsContentProps) {
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", userId).single()
      setProfile(data)
      setLoading(false)
    }

    fetchProfile()
  }, [userId, supabase])

  const handleProfileUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)

    try {
      const formData = new FormData(e.currentTarget)
      await supabase.from("profiles").update({
        display_name: formData.get("display_name"),
        bio: formData.get("bio"),
      })
    } catch (error) {
      console.error("Update error:", error)
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#00c1f4]" />
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="w-full max-w-3xl">
        <TabsList className="bg-card/50 border border-border/40 p-1 mb-6">
          <TabsTrigger
            value="profile"
            className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="privacy"
            className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
          >
            <Shield className="w-4 h-4" />
            Privacy
          </TabsTrigger>
          <TabsTrigger
            value="storage"
            className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
          >
            <HardDrive className="w-4 h-4" />
            Storage
          </TabsTrigger>
          <TabsTrigger
            value="about"
            className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
          >
            <Info className="w-4 h-4" />
            About
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="bg-card/50 border border-border/40 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-2">Profile Settings</h2>
            <p className="text-muted-foreground text-sm mb-6">Manage your account information</p>

            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Display Name</label>
                <Input
                  name="display_name"
                  defaultValue={profile?.display_name || ""}
                  placeholder="Your name"
                  className="bg-secondary/50 border-border/50 h-11"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Bio</label>
                <Input
                  name="bio"
                  defaultValue={profile?.bio || ""}
                  placeholder="Tell us about yourself"
                  className="bg-secondary/50 border-border/50 h-11"
                />
              </div>
              <Button type="submit" disabled={saving} className="h-11 font-bold gradient-cyan-green text-background">
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </div>
        </TabsContent>

        <TabsContent value="privacy">
          <div className="bg-card/50 border border-border/40 rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-bold mb-2">Privacy & Security</h2>
            <p className="text-muted-foreground text-sm mb-6">Control your data and privacy settings</p>

            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
              <div>
                <p className="font-medium">Public Collections</p>
                <p className="text-sm text-muted-foreground">Allow others to see your collections</p>
              </div>
              <input type="checkbox" className="w-5 h-5 accent-[#00c1f4]" defaultChecked={false} />
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
              <div>
                <p className="font-medium">Show Watch History</p>
                <p className="text-sm text-muted-foreground">Display what you've been watching</p>
              </div>
              <input type="checkbox" className="w-5 h-5 accent-[#00c1f4]" defaultChecked={true} />
            </div>

            <Button
              variant="outline"
              className="w-full border-[#ed4133]/30 text-[#ed4133] bg-transparent hover:bg-[#ed4133]/10"
            >
              Clear All Watch History
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="storage">
          <div className="bg-card/50 border border-border/40 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-2">Storage</h2>
            <p className="text-muted-foreground text-sm mb-6">Manage your media storage</p>

            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="font-medium">Media Library</span>
                <span className="text-muted-foreground">2.3 GB / 100 GB</span>
              </div>
              <div className="w-full bg-secondary/50 rounded-full h-3 overflow-hidden">
                <div className="gradient-cyan-green h-full w-[2.3%]" />
              </div>
            </div>

            <p className="text-muted-foreground text-sm mb-4">You have plenty of storage available for more content.</p>

            <Button variant="outline" className="border-border/50 bg-transparent">
              Upgrade Storage
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="about">
          <div className="bg-card/50 border border-border/40 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-2">About CINEVO</h2>
            <p className="text-muted-foreground text-sm mb-6">Version information and support</p>

            <div className="space-y-4">
              <div className="flex justify-between p-4 rounded-xl bg-secondary/30">
                <span className="text-muted-foreground">Version</span>
                <span className="font-medium">1.0.0 BETA</span>
              </div>

              <div className="flex justify-between p-4 rounded-xl bg-secondary/30">
                <span className="text-muted-foreground">Status</span>
                <span className="text-[#13b97e] font-medium">Ready for Launch</span>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 border-border/50 bg-transparent">
                  Help & Support
                </Button>
                <Button variant="outline" className="flex-1 border-border/50 bg-transparent">
                  Send Feedback
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
