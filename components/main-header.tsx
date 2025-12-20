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

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-4 px-6 py-3 bg-background/80 backdrop-blur-xl border-b border-border/30">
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
          className="h-8 w-8 rounded-full bg-secondary/80 hover:bg-secondary"
          onClick={() => router.forward()}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex-1 max-w-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50 rounded-full h-9 text-sm focus:bg-secondary focus:border-[#00c1f4]/50"
          />
        </div>
      </form>

      {/* Right Side */}
      <div className="flex items-center gap-2">
        <div className="hidden md:block">
          <CinevoLogo size="sm" variant="dark" />
        </div>

        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Bell className="w-4 h-4" />
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Settings className="w-4 h-4" />
        </Button>

        <img
          src="/professional-man-headshot.png"
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover ring-2 ring-border cursor-pointer hover:ring-[#00c1f4]/50 transition-all"
        />
      </div>
    </header>
  )
}
