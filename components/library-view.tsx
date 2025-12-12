"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MediaCard } from "@/components/media-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">My Library</h1>
          <p className="text-gray-400 mt-2">{media.length} items in your collection</p>
        </div>
        <Link href="/dashboard/import">
          <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600">
            Add Media
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="text-center text-gray-400 py-12">Loading your library...</div>
      ) : media.length === 0 ? (
        <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-12 text-center">
          <h3 className="text-xl text-white mb-2">Your library is empty</h3>
          <p className="text-gray-400 mb-4">Start by importing media from your server or local files</p>
          <Link href="/dashboard/import">
            <Button className="bg-gradient-to-r from-cyan-500 to-purple-500">Import Now</Button>
          </Link>
        </div>
      ) : (
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-slate-800/50 border border-purple-500/20">
            <TabsTrigger value="all">All ({media.length})</TabsTrigger>
            <TabsTrigger value="movies">Movies ({movies.length})</TabsTrigger>
            <TabsTrigger value="series">Series ({series.length})</TabsTrigger>
            <TabsTrigger value="favorites">Favorites ({favorites.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {media.map((m) => (
              <MediaCard key={m.id} media={m} />
            ))}
          </TabsContent>

          <TabsContent value="movies" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {movies.map((m) => (
              <MediaCard key={m.id} media={m} />
            ))}
          </TabsContent>

          <TabsContent value="series" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {series.map((m) => (
              <MediaCard key={m.id} media={m} />
            ))}
          </TabsContent>

          <TabsContent value="favorites" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {favorites.map((m) => (
              <MediaCard key={m.id} media={m} />
            ))}
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
