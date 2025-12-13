"use client"

import { Play, Info, Star, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

export function HeroSection() {
  const [isMuted, setIsMuted] = useState(true)

  return (
    <section className="relative h-[85vh] lg:h-[90vh] mt-16 lg:mt-20 overflow-hidden group transition-all duration-700">
      <div className="absolute inset-0">
        <img
          src="/cinematic-sci-fi-futuristic-city-neon-blue-dark-cy.jpg"
          alt="Quantum Odyssey - Featured Film"
          className="w-full h-full object-cover transition-transform duration-[10s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/40 to-transparent" />
      </div>

      <div className="absolute top-6 right-6 lg:top-12 lg:right-12 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <Button
          size="sm"
          variant="outline"
          className="gap-2 glass-effect border-white/20 bg-black/50 hover:bg-black/70 transition-all duration-300"
          onClick={() => setIsMuted(!isMuted)}
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 h-full flex items-end pb-16 lg:pb-24">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-3 flex-wrap animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="px-4 py-1.5 rounded-full bg-[#00C1F4]/20 border border-[#00C1F4]/40 font-bold text-sm text-[#00C1F4] shadow-lg shadow-[#00C1F4]/20 transition-all duration-300 hover:scale-105">
              NOW STREAMING
            </span>
            <div className="flex items-center gap-1.5 bg-amber-500/20 px-3 py-1.5 rounded-full border border-amber-500/40 shadow-lg transition-all duration-300 hover:scale-105">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span className="font-bold text-sm text-amber-400">Top Rated</span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-balance leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 drop-shadow-2xl">
            Quantum Odyssey
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xl text-pretty leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 drop-shadow-lg">
            A mind-bending journey through time and space where humanity's last hope lies in the hands of an unlikely
            hero. Experience 4K cinema at home.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Button
              size="lg"
              className="gap-2 text-base px-8 h-14 font-bold bg-[#00C1F4] hover:bg-[#00C1F4]/90 text-black shadow-lg shadow-[#00C1F4]/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#00C1F4]/40"
              asChild
            >
              <Link href="/watch/quantum-odyssey">
                <Play className="w-5 h-5 fill-current" />
                Play Now
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 text-base px-8 h-14 font-bold glass-effect border-white/20 bg-black/50 hover:bg-black/70 transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/movie/quantum-odyssey">
                <Info className="w-5 h-5" />
                More Info
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground pt-4 font-medium animate-in fade-in duration-700 delay-500 flex-wrap">
            <span>2024</span>
            <span className="text-border hidden sm:inline">•</span>
            <span>2h 34m</span>
            <span className="text-border hidden sm:inline">•</span>
            <span>Sci-Fi, Thriller</span>
            <span className="px-2 py-0.5 rounded bg-[#00C1F4]/20 text-[#00C1F4] font-bold border border-[#00C1F4]/30 text-xs">
              4K
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30 text-xs">
              HDR
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
