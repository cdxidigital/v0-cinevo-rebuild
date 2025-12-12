"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface MediaDetailsProps {
  media: any
}

export function MediaDetails({ media }: MediaDetailsProps) {
  const [isFavorite, setIsFavorite] = useState(media.is_favorite)
  const supabase = createClient()

  const toggleFavorite = async () => {
    await supabase.from("media").update({ is_favorite: !isFavorite }).eq("id", media.id)

    setIsFavorite(!isFavorite)
  }

  return (
    <div className="space-y-4 text-white">
      <div>
        <h1 className="text-4xl font-bold">{media.title}</h1>
        {media.release_date && <p className="text-gray-400 text-sm">{new Date(media.release_date).getFullYear()}</p>}
      </div>

      <div className="flex items-center gap-2">
        {media.genre && <Badge variant="outline">{media.genre}</Badge>}
        {media.imdb_rating && (
          <Badge className="bg-gradient-to-r from-cyan-500 to-purple-500">{media.imdb_rating.toFixed(1)} IMDB</Badge>
        )}
        <Badge className="bg-slate-700">{media.media_type}</Badge>
      </div>

      <p className="text-gray-300 leading-relaxed max-w-2xl">{media.description}</p>

      <div className="flex gap-4">
        <Button
          onClick={toggleFavorite}
          className={`${isFavorite ? "bg-red-500 hover:bg-red-600" : "bg-slate-700 hover:bg-slate-600"}`}
        >
          {isFavorite ? "★ Favorited" : "☆ Add to Favorites"}
        </Button>
        <Button variant="outline" className="border-purple-500/20 text-purple-300 bg-transparent">
          Add to Collection
        </Button>
      </div>
    </div>
  )
}
