"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MediaCard } from "@/components/media-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Film, Tv, Heart, Loader2 } from "lucide-react"

interface LibraryViewProps {
  userId: string
}

export function LibraryView({ userId }: LibraryViewProps) {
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
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-foreground">My Library</h1>
          <p className="text-muted-foreground mt-2 font-medium">{media.length} items in your collection</p>
        </div>
        <Button className="gap-2 bg-gradient-primary hover:opacity-90 text-background font-bold" asChild>
          <Link href="/dashboard/import">
            <Plus className="w-4 h-4" />
            Add Media
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <span className="ml-3 text-muted-foreground font-medium">Loading your library...</span>
        </div>
      ) : media.length === 0 ? (
        <div className="bg-card/50 border border-border/40 rounded-xl p-12 text-center glass-effect">
          <Film className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
          <h3 className="text-xl font-bold text-foreground mb-2">Your library is empty</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Start by importing media from your server, local files, or streaming services
          </p>
          <Button className="gap-2 bg-gradient-primary hover:opacity-90 text-background font-bold" asChild>
            <Link href="/dashboard/import">
              <Plus className="w-4 h-4" />
              Import Now
            </Link>
          </Button>
        </div>
      ) : (
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-card/50 border border-border/40 p-1">
            <TabsTrigger
              value="all"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-background"
            >
              <Film className="w-4 h-4" />
              All ({media.length})
            </TabsTrigger>
            <TabsTrigger
              value="movies"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-background"
            >
              <Film className="w-4 h-4" />
              Movies ({movies.length})
            </TabsTrigger>
            <TabsTrigger
              value="series"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-background"
            >
              <Tv className="w-4 h-4" />
              Series ({series.length})
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-background"
            >
              <Heart className="w-4 h-4" />
              Favorites ({favorites.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
              {media.map((m) => (
                <MediaCard
                  key={m.id}
                  media={m}
                  title={m.title}
                  year={m.year}
                  rating={m.rating || 0}
                  image={m.poster_url || ""}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="movies" className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
              {movies.map((m) => (
                <MediaCard
                  key={m.id}
                  media={m}
                  title={m.title}
                  year={m.year}
                  rating={m.rating || 0}
                  image={m.poster_url || ""}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="series" className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
              {series.map((m) => (
                <MediaCard
                  key={m.id}
                  media={m}
                  title={m.title}
                  year={m.year}
                  rating={m.rating || 0}
                  image={m.poster_url || ""}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="favorites" className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
              {favorites.map((m) => (
                <MediaCard
                  key={m.id}
                  media={m}
                  title={m.title}
                  year={m.year}
                  rating={m.rating || 0}
                  image={m.poster_url || ""}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
