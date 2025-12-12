"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useParams, useRouter } from "next/navigation"
import { MediaPlayer } from "@/components/media-player"
import { MediaDetails } from "@/components/media-details"
import { Button } from "@/components/ui/button"

export default function WatchPage() {
  const params = useParams()
  const router = useRouter()
  const [media, setMedia] = useState<any>(null)
  const [watchHistory, setWatchHistory] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchMedia = async () => {
      const { data: mediaData, error: mediaError } = await supabase
        .from("media")
        .select("*")
        .eq("id", params.id)
        .single()

      if (!mediaError && mediaData) {
        setMedia(mediaData)

        // Fetch watch history
        const { data: historyData } = await supabase
          .from("watch_history")
          .select("*")
          .eq("media_id", params.id)
          .single()

        setWatchHistory(historyData)
      }

      setLoading(false)
    }

    fetchMedia()
  }, [params.id, supabase])

  const handleTimeUpdate = async (currentTime: number) => {
    if (!media) return

    const { data: user } = await supabase.auth.getUser()
    if (!user.user) return

    if (watchHistory) {
      await supabase.from("watch_history").update({ current_time: currentTime }).eq("id", watchHistory.id)
    } else {
      await supabase.from("watch_history").insert({
        user_id: user.user.id,
        media_id: media.id,
        current_time: currentTime,
        duration: 0,
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-white">Loading...</p>
      </div>
    )
  }

  if (!media) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <p className="text-white">Media not found</p>
        <Button onClick={() => router.push("/dashboard")}>Back to Library</Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Button variant="ghost" onClick={() => router.push("/dashboard")} className="m-4 text-gray-400 hover:text-white">
        Back to Library
      </Button>
      <div className="space-y-6">
        <MediaPlayer media={media} onTimeUpdate={handleTimeUpdate} startTime={watchHistory?.current_time} />
        <div className="px-4">
          <MediaDetails media={media} />
        </div>
      </div>
    </div>
  )
}
