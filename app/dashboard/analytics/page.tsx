"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AnalyticsPage() {
  const [stats, setStats] = useState({
    totalMedia: 0,
    totalMinutesWatched: 0,
    favoriteCount: 0,
    collectionsCount: 0,
  })
  const [recentlyWatched, setRecentlyWatched] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    const fetchAnalytics = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      // Get total media
      const { data: mediaData } = await supabase.from("media").select("id").eq("user_id", user.id)

      // Get watch history
      const { data: watchData } = await supabase.from("watch_history").select("current_time").eq("user_id", user.id)

      // Get favorites
      const { data: favData } = await supabase.from("media").select("id").eq("user_id", user.id).eq("is_favorite", true)

      // Get collections
      const { data: collData } = await supabase.from("collections").select("id").eq("user_id", user.id)

      // Get recently watched
      const { data: recentData } = await supabase
        .from("watch_history")
        .select("*, media(*)")
        .eq("user_id", user.id)
        .order("watched_at", { ascending: false })
        .limit(5)

      const totalMinutes = watchData?.reduce((sum, w) => sum + w.current_time / 60, 0) || 0

      setStats({
        totalMedia: mediaData?.length || 0,
        totalMinutesWatched: Math.round(totalMinutes),
        favoriteCount: favData?.length || 0,
        collectionsCount: collData?.length || 0,
      })

      setRecentlyWatched(recentData || [])
    }

    fetchAnalytics()
  }, [supabase])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Your Analytics</h1>
          <p className="text-gray-400 mt-2">Insights about your viewing habits</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-cyan-400">{stats.totalMedia}</p>
                <p className="text-gray-400 mt-2">Total Media Items</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-purple-400">{stats.totalMinutesWatched}</p>
                <p className="text-gray-400 mt-2">Minutes Watched</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-red-400">{stats.favoriteCount}</p>
                <p className="text-gray-400 mt-2">Favorites</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-green-400">{stats.collectionsCount}</p>
                <p className="text-gray-400 mt-2">Collections</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recently Watched */}
        <Card className="bg-slate-800/50 border-purple-500/20">
          <CardHeader>
            <CardTitle className="text-white">Recently Watched</CardTitle>
            <CardDescription className="text-purple-300">Your viewing history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentlyWatched.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{item.media?.title}</p>
                    <p className="text-gray-400 text-sm">{new Date(item.watched_at).toLocaleDateString()}</p>
                  </div>
                  <p className="text-cyan-400 text-sm">{Math.round(item.current_time / 60)}m watched</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
