"use client"

import { Search, Bell, User, Menu, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/40 shadow-xl">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-8">
            <button className="lg:hidden hover:opacity-70 transition-opacity">
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center neon-glow transition-all duration-300 group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-background fill-current">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div>
                <span
                  className="text-xl font-black tracking-wider hidden sm:block transition-all duration-300 group-hover:text-primary"
                  style={{ color: "#00C1F4" }}
                >
                  CINEVO
                </span>
                <p className="text-xs font-medium text-muted-foreground hidden sm:block">Cinema, Reinvented</p>
              </div>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              <a
                href="#"
                className="text-sm font-semibold text-primary transition-all hover:text-accent-orange relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary after:scale-x-100 after:origin-left after:transition-transform"
              >
                Home
              </a>
              <a
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                Movies
              </a>
              <a
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                Series
              </a>
              <a
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                My Library
              </a>
              <a
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                AI Picks
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
            {isSearchOpen ? (
              <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-5 duration-300 w-72">
                <Input
                  placeholder="Search movies, series, people..."
                  className="bg-muted/50 border-border/50 font-medium text-sm h-10 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(false)}
                  className="hover:bg-muted/50 transition-all duration-300"
                >
                  <Search className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                className="hover:bg-muted/50 hover:text-primary transition-all duration-300"
              >
                <Search className="w-5 h-5" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-muted/50 hover:text-primary relative transition-all duration-300"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-red animate-pulse" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex hover:bg-muted/50 hover:text-primary transition-all duration-300"
            >
              <Settings className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex hover:bg-muted/50 hover:text-primary transition-all duration-300"
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
