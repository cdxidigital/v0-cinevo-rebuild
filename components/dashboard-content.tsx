"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ContentCard } from "@/components/content-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Film, Tv, Heart, Loader2, Upload, Server, FolderPlus } from "lucide-react"

interface DashboardContentProps {
  userId: string
  userEmail: string
}

export function DashboardContent({ userId, userEmail }: DashboardContentProps) {
  const [media, setMedia] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchMedia = async () => {
      const { data, error } = await supabase
        .from("media")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })

      if (!error) {
        setMedia(data || [])
      }
      setLoading(false)
    }

    fetchMedia()
  }, [userId, supabase])

  const movies = media.filter((m) => m.media_type === "movie")
  const series = media.filter((m) => m.media_type === "series")
  const favorites = media.filter((m) => m.is_favorite)

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-4xl font-bold">My Library</h1>
          <p className="text-muted-foreground mt-1">{media.length} items in your collection</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-border/50 bg-transparent" asChild>
            <Link href="/dashboard/servers">
              <Server className="w-4 h-4" />
              Servers
            </Link>
          </Button>
          <Button className="gap-2 gradient-cyan-green text-background font-bold" asChild>
            <Link href="/dashboard/import">
              <Plus className="w-4 h-4" />
              Add Media
            </Link>
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#00c1f4]" />
          <span className="ml-3 text-muted-foreground">Loading your library...</span>
        </div>
      ) : media.length === 0 ? (
        <div className="bg-card/50 border border-border/40 rounded-xl p-12 text-center">
          <Film className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
          <h3 className="text-xl font-bold mb-2">Your library is empty</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Start by importing media from your server, local files, or streaming services
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" className="gap-2 border-border/50 bg-transparent" asChild>
              <Link href="/dashboard/import">
                <Upload className="w-4 h-4" />
                Upload Files
              </Link>
            </Button>
            <Button variant="outline" className="gap-2 border-border/50 bg-transparent" asChild>
              <Link href="/dashboard/servers">
                <Server className="w-4 h-4" />
                Connect Server
              </Link>
            </Button>
            <Button className="gap-2 gradient-cyan-green text-background font-bold" asChild>
              <Link href="/dashboard/import">
                <FolderPlus className="w-4 h-4" />
                Add Manually
              </Link>
            </Button>
          </div>
        </div>
      ) : (
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-card/50 border border-border/40 p-1 mb-6">
            <TabsTrigger
              value="all"
              className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
            >
              <Film className="w-4 h-4" />
              All ({media.length})
            </TabsTrigger>
            <TabsTrigger
              value="movies"
              className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
            >
              <Film className="w-4 h-4" />
              Movies ({movies.length})
            </TabsTrigger>
            <TabsTrigger
              value="series"
              className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
            >
              <Tv className="w-4 h-4" />
              Series ({series.length})
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="gap-2 data-[state=active]:bg-[#00c1f4] data-[state=active]:text-background"
            >
              <Heart className="w-4 h-4" />
              Favorites ({favorites.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {media.map((m) => (
                <ContentCard
                  key={m.id}
                  id={m.id}
                  title={m.title}
                  description={`${m.year || ""} • ${m.media_type || "Media"}`}
                  image={m.poster_url || "/placeholder.svg"}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="movies">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {movies.map((m) => (
                <ContentCard
                  key={m.id}
                  id={m.id}
                  title={m.title}
                  description={`${m.year || ""} • Movie`}
                  image={m.poster_url || "/placeholder.svg"}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="series">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {series.map((m) => (
                <ContentCard
                  key={m.id}
                  id={m.id}
                  title={m.title}
                  description={`${m.year || ""} • Series`}
                  image={m.poster_url || "/placeholder.svg"}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="favorites">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {favorites.map((m) => (
                <ContentCard
                  key={m.id}
                  id={m.id}
                  title={m.title}
                  description={`${m.year || ""} • Favorite`}
                  image={m.poster_url || "/placeholder.svg"}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
