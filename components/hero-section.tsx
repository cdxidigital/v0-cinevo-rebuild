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
          src="/cinematic-sci-fi-futuristic-city-4k-dark-blue-neon.jpg"
          alt="Quantum Odyssey - Featured Film"
          className="w-full h-full object-cover transition-transform duration-[10s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/20 to-transparent" />
      </div>

      <div className="absolute top-6 right-6 lg:top-12 lg:right-12 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <Button
          size="sm"
          variant="outline"
          className="gap-2 glass-effect border-border/50 bg-background/50 hover:bg-background/70 transition-all duration-300"
          onClick={() => setIsMuted(!isMuted)}
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 h-full flex items-end pb-16 lg:pb-24">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-3 flex-wrap animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="px-4 py-1.5 rounded-full bg-gradient-primary-subtle border border-primary/40 font-bold text-sm text-primary shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-105">
              NOW STREAMING
            </span>
            <div className="flex items-center gap-1.5 bg-accent-orange/20 px-3 py-1.5 rounded-full border border-accent-orange/40 shadow-lg shadow-accent-orange/20 transition-all duration-300 hover:scale-105">
              <Star className="w-4 h-4 fill-accent-orange text-accent-orange" />
              <span className="font-bold text-sm">Top Rated</span>
            </div>
          </div>

          <h1 className="text-6xl lg:text-8xl font-black text-balance leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 drop-shadow-2xl">
            Quantum Odyssey
          </h1>

          <p className="text-lg lg:text-xl text-muted-foreground max-w-xl text-pretty leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 drop-shadow-lg">
            A mind-bending journey through time and space where humanity's last hope lies in the hands of an unlikely
            hero. Experience 4K cinema at home.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Button
              size="lg"
              className="gap-2 text-base px-8 h-14 font-bold bg-gradient-primary hover:opacity-90 text-background neon-glow transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/50"
              asChild
            >
              <Link href="/watch/quantum-odyssey">
                <Play className="w-5 h-5 fill-current" />
                Play Now
              </Link>
            </Button>
            <Button
              size="lg"
              className="gap-2 text-base px-8 h-14 font-bold glass-effect border-border/50 bg-transparent hover:bg-muted/30 transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/movie/quantum-odyssey">
                <Info className="w-5 h-5" />
                More Info
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 font-medium animate-in fade-in duration-700 delay-500">
            <span>2024</span>
            <span className="text-border">•</span>
            <span>2h 34m</span>
            <span className="text-border">•</span>
            <span>Sci-Fi, Thriller</span>
            <span className="text-border">•</span>
            <span className="px-3 py-1 rounded bg-primary/20 text-primary font-bold border border-primary/30">4K</span>
            <span className="text-border">•</span>
            <span className="px-3 py-1 rounded bg-accent-green/20 text-accent-green font-bold border border-accent-green/30">
              HDR
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
