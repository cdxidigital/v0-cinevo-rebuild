"use client"

import { useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  X,
  Home,
  Compass,
  LayoutDashboard,
  Film,
  Tv,
  FolderOpen,
  Clock,
  ListVideo,
  Heart,
  Radio,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { CinevoLogo } from "@/components/cinevo-logo"
import { cn } from "@/lib/utils"

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Compass, label: "Discover", href: "/discover" },
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Film, label: "Movies", href: "/movies" },
  { icon: Tv, label: "Series", href: "/series" },
  { icon: Heart, label: "Liked", href: "/liked" },
  { icon: Radio, label: "Live", href: "/live" },
  { icon: FolderOpen, label: "Local Files", href: "/local" },
  { icon: Clock, label: "Recently Played", href: "/recent" },
  { icon: ListVideo, label: "Playlists", href: "/playlists" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname()

  // Close on route change
  useEffect(() => {
    onClose()
  }, [pathname, onClose])

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-card border-r border-border/50 flex flex-col animate-in slide-in-from-left duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/30">
          <CinevoLogo size="md" variant="dark" />
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all",
                  isActive
                    ? "bg-[#00c1f4]/10 text-[#00c1f4] font-medium"
                    : "text-foreground/80 hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground text-center">Cinema, Reinvented</p>
        </div>
      </div>
    </div>
  )
}
