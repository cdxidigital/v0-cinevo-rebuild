"use client"

import { Search, Bell, User, Menu, Settings, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CinevoLogo } from "@/components/cinevo-logo"
import { useState } from "react"
import Link from "next/link"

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
  const [activeNav, setActiveNav] = useState("Home")

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/5 shadow-xl">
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

              <Link href="/" className="flex items-center" onClick={() => setActiveNav("Home")}>
                <CinevoLogo variant="dark" size="md" showTagline />
              </Link>

              <nav className="hidden lg:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveNav(item.label)}
                    className={`text-sm font-medium transition-all relative py-2 ${
                      activeNav === item.label
                        ? "text-[#00C1F4] font-semibold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {activeNav === item.label && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00C1F4] rounded-full" />
                    )}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-2 lg:gap-3">
              {isSearchOpen ? (
                <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-5 duration-300 w-48 sm:w-72">
                  <Input
                    placeholder="Search movies, series..."
                    className="bg-black/50 border-white/10 font-medium text-sm h-10 focus:border-[#00C1F4]/50 focus:ring-2 focus:ring-[#00C1F4]/20 transition-all"
                    autoFocus
                    onBlur={() => setIsSearchOpen(false)}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(false)}
                    className="hover:bg-white/10 transition-all duration-300"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(true)}
                  className="hover:bg-white/10 hover:text-[#00C1F4] transition-all duration-300"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-white/10 hover:text-[#00C1F4] relative transition-all duration-300"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-white/10 hover:text-[#00C1F4] transition-all duration-300"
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
                className="hidden sm:flex hover:bg-white/10 hover:text-[#00C1F4] transition-all duration-300"
                aria-label="Profile"
                asChild
              >
                <Link href="/auth/login">
                  <User className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <nav className="absolute top-16 left-0 right-0 bg-card/95 backdrop-blur-xl border-b border-white/5 p-4 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.label)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`px-4 py-3 rounded-lg font-medium transition-all ${
                    activeNav === item.label
                      ? "bg-[#00C1F4]/10 text-[#00C1F4]"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <hr className="border-white/10 my-2" />
              <Link
                href="/auth/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-lg font-medium text-[#00C1F4] hover:bg-[#00C1F4]/10 transition-all"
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
