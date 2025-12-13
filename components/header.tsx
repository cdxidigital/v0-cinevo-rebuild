"use client"

import type React from "react"

import { Search, Bell, User, Menu, Settings, X, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CinevoLogo } from "@/components/cinevo-logo"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Movies", href: "/movies" },
  { label: "Series", href: "/series" },
  { label: "My Library", href: "/dashboard" },
  { label: "AI Picks", href: "/ai-picks" },
]

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
      setIsSearchOpen(false)
      setSearchQuery("")
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/40 shadow-xl">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-8">
              <button
                className="lg:hidden hover:opacity-70 transition-opacity"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <Link href="/" className="flex items-center">
                <CinevoLogo variant="dark" size="md" showTagline />
              </Link>

              <nav className="hidden lg:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-sm font-medium transition-all relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 text-muted-foreground hover:text-foreground after:w-0 hover:after:w-full"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-2 lg:gap-3">
              {isSearchOpen ? (
                <form
                  onSubmit={handleSearch}
                  className="flex items-center gap-2 animate-in fade-in slide-in-from-right-5 duration-300 w-72"
                >
                  <Input
                    placeholder="Search movies, series, people..."
                    className="bg-muted/50 border-border/50 font-medium text-sm h-10 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => !searchQuery && setIsSearchOpen(false)}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(false)}
                    className="hover:bg-muted/50 transition-all duration-300"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </form>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(true)}
                  className="hover:bg-muted/50 hover:text-primary transition-all duration-300"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-muted/50 hover:text-primary relative transition-all duration-300"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-red animate-pulse" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-muted/50 hover:text-primary transition-all duration-300"
                aria-label="Settings"
                asChild
              >
                <Link href="/dashboard/settings">
                  <Settings className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-muted/50 hover:text-primary transition-all duration-300"
                aria-label="Login"
                asChild
              >
                <Link href="/auth/login">
                  <LogIn className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-muted/50 hover:text-primary transition-all duration-300"
                aria-label="Profile"
                asChild
              >
                <Link href="/dashboard">
                  <User className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <nav className="absolute top-16 left-0 right-0 bg-card border-b border-border/40 p-4 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg font-medium transition-all text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/auth/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-lg font-medium transition-all bg-primary/10 text-primary hover:bg-primary/20"
              >
                Sign In
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
