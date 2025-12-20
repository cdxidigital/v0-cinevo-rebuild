"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Compass,
  Radio,
  Heart,
  Home,
  LayoutDashboard,
  Film,
  Tv,
  FolderOpen,
  Clock,
  ListVideo,
  Plus,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { CinevoLogo } from "@/components/cinevo-logo"
import { cn } from "@/lib/utils"

const topNav = [
  { icon: Compass, label: "Browse", href: "/browse" },
  { icon: Radio, label: "Live", href: "/live" },
  { icon: Heart, label: "Liked", href: "/liked" },
]

const quickAccess = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Compass, label: "Discover", href: "/discover" },
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
]

const library = [
  { icon: Film, label: "Movies", href: "/movies" },
  { icon: Tv, label: "Series", href: "/series" },
  { icon: FolderOpen, label: "Local Files", href: "/local" },
  { icon: Clock, label: "Recently Played", href: "/recent" },
  { icon: ListVideo, label: "Playlists", href: "/playlists" },
]

export function LeftSidebar() {
  const pathname = usePathname()
  const [imageError, setImageError] = useState(false)
  const nowPlaying = {
    title: "Dune: Part Two",
    subtitle: "2024 • Sci-Fi Epic",
    image: "/dune-desert-sci-fi-movie-poster.jpg",
  }

  return (
    <aside className="w-64 sidebar-gradient border-r border-border/50 flex-col h-full hidden lg:flex">
      {/* Logo */}
      <div className="p-4 border-b border-border/30">
        <Link href="/">
          <CinevoLogo size="md" variant="dark" />
        </Link>
      </div>

      {/* Top Navigation Icons */}
      <div className="flex justify-center gap-6 py-4 border-b border-border/30">
        {topNav.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 text-xs transition-colors",
                isActive ? "text-[#00c1f4]" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </div>

      {/* Made For You Button */}
      <div className="px-4 py-4">
        <Button className="w-full gradient-cyan-green text-background font-bold rounded-full h-10 hover:opacity-90 transition-opacity">
          Made For You
        </Button>
      </div>

      {/* Quick Access */}
      <div className="px-4 py-2">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Quick Access</h3>
        <nav className="space-y-1">
          {quickAccess.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                  isActive
                    ? "bg-[#00c1f4]/10 text-[#00c1f4] font-medium"
                    : "text-foreground/80 hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Your Library */}
      <div className="px-4 py-2 flex-1 overflow-y-auto hide-scrollbar">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Your Library</h3>
        <nav className="space-y-1">
          {library.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                  isActive
                    ? "bg-[#00c1f4]/10 text-[#00c1f4] font-medium"
                    : "text-foreground/80 hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* New Playlist */}
      <div className="px-4 py-2 border-t border-border/30">
        <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
          <Plus className="w-4 h-4" />
          New Playlist
        </Button>
      </div>

      {/* Now Playing Preview */}
      <div className="p-4 border-t border-border/30">
        <div className="relative rounded-xl overflow-hidden aspect-square group cursor-pointer">
          <img
            src={imageError ? "/placeholder.svg?height=200&width=200&query=Dune" : nowPlaying.image}
            alt={nowPlaying.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-12 h-12 rounded-full bg-[#00c1f4] flex items-center justify-center">
              <Play className="w-5 h-5 text-background fill-current ml-0.5" />
            </div>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <h4 className="font-bold text-white text-sm truncate">{nowPlaying.title}</h4>
            <p className="text-xs text-gray-300 truncate">{nowPlaying.subtitle}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
