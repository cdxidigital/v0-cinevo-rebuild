"use client"

import type React from "react"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Search, Bell, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CinevoLogo } from "@/components/cinevo-logo"
import { useRouter } from "next/navigation"

export function MainHeader() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const userInitials = "JM"

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-background/80 backdrop-blur-xl border-b border-border/30">
      {/* Navigation Arrows */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full bg-secondary/80 hover:bg-secondary"
          onClick={() => router.back()}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full bg-secondary/80 hover:bg-secondary hidden sm:flex"
          onClick={() => router.forward()}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search movies, series..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50 rounded-full h-10 focus:bg-secondary focus:border-[#00c1f4]/50"
          />
        </div>
      </form>

      {/* Right Side */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden md:block">
          <CinevoLogo size="sm" variant="dark" />
        </div>

        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground">
          <Bell className="w-5 h-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:text-foreground hidden sm:flex"
        >
          <Settings className="w-5 h-5" />
        </Button>

        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00c1f4] to-[#13b97e] flex items-center justify-center cursor-pointer ring-2 ring-border hover:ring-[#00c1f4]/50 transition-all">
          <span className="text-xs font-bold text-background">{userInitials}</span>
        </div>
      </div>
    </header>
  )
}
