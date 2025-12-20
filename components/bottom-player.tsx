"use client"

import { useState } from "react"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
  Heart,
  Plus,
  Shuffle,
  Repeat,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { CinevoLogo } from "@/components/cinevo-logo"

interface BottomPlayerProps {
  onMenuClick?: () => void
}

export function BottomPlayer({ onMenuClick }: BottomPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(35)
  const [volume, setVolume] = useState(75)
  const [isLiked, setIsLiked] = useState(false)

  const currentMedia = {
    title: "Dune: Part Two",
    subtitle: "2024 • Denis Villeneuve",
    image: "/dune-desert-movie-poster.jpg",
    duration: "2:46:32",
    current: "0:58:14",
  }

  return (
    <div className="h-20 bg-card/95 backdrop-blur-xl border-t border-border/50 flex items-center px-4 gap-4">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 lg:hidden text-muted-foreground hover:text-foreground shrink-0"
        onClick={onMenuClick}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Current Media Info */}
      <div className="flex items-center gap-3 w-48 lg:w-64 min-w-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-foreground shrink-0 hidden sm:flex"
        >
          <Plus className="w-4 h-4" />
        </Button>

        <img
          src={currentMedia.image || "/placeholder.svg"}
          alt={currentMedia.title}
          className="w-12 h-12 rounded-lg object-cover shrink-0"
        />

        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold truncate">{currentMedia.title}</h4>
          <p className="text-xs text-muted-foreground truncate hidden sm:block">{currentMedia.subtitle}</p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className={`h-8 w-8 shrink-0 hidden sm:flex ${isLiked ? "text-[#ed4133]" : "text-muted-foreground hover:text-foreground"}`}
          onClick={() => setIsLiked(!isLiked)}
        >
          <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
        </Button>
      </div>

      {/* Playback Controls */}
      <div className="flex-1 flex flex-col items-center gap-1 max-w-2xl">
        <div className="flex items-center gap-2 sm:gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:flex"
          >
            <Shuffle className="w-4 h-4" />
          </Button>

          <Button variant="ghost" size="icon" className="h-9 w-9 text-foreground hover:text-[#00c1f4]">
            <SkipBack className="w-5 h-5" />
          </Button>

          <Button
            size="icon"
            className="h-10 w-10 rounded-full bg-white text-background hover:bg-white/90 hover:scale-105 transition-transform"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </Button>

          <Button variant="ghost" size="icon" className="h-9 w-9 text-foreground hover:text-[#00c1f4]">
            <SkipForward className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:flex"
          >
            <Repeat className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-muted-foreground w-10 sm:w-12 text-right hidden sm:block">
            {currentMedia.current}
          </span>
          <Slider
            value={[progress]}
            onValueChange={(value) => setProgress(value[0])}
            max={100}
            step={0.1}
            className="flex-1 [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[role=slider]]:border-0 [&_[role=slider]]:bg-white [&>span:first-child>span]:bg-[#00c1f4]"
          />
          <span className="text-xs text-muted-foreground w-10 sm:w-12 hidden sm:block">{currentMedia.duration}</span>
        </div>
      </div>

      {/* Volume & Extra Controls */}
      <div className="flex items-center gap-2 sm:gap-3 w-auto sm:w-48 justify-end">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:flex"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>

        <Slider
          value={[isMuted ? 0 : volume]}
          onValueChange={(value) => {
            setVolume(value[0])
            if (value[0] > 0) setIsMuted(false)
          }}
          max={100}
          className="w-20 hidden md:flex [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[role=slider]]:border-0 [&_[role=slider]]:bg-white [&>span:first-child>span]:bg-white"
        />

        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Maximize2 className="w-4 h-4" />
        </Button>

        <div className="ml-2 hidden lg:block">
          <CinevoLogo size="sm" variant="dark" />
        </div>
      </div>
    </div>
  )
}
