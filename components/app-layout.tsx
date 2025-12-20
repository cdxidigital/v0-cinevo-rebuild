"use client"

import type React from "react"
import { useState } from "react"
import { LeftSidebar } from "@/components/left-sidebar"
import { RightSidebar } from "@/components/right-sidebar"
import { BottomPlayer } from "@/components/bottom-player"
import { MobileNav } from "@/components/mobile-nav"

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background">
      {/* Mobile Navigation */}
      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - hidden on mobile */}
        <LeftSidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto smooth-scroll pb-24">{children}</main>

        {/* Right Sidebar - hidden on mobile/tablet */}
        <RightSidebar />
      </div>

      {/* Bottom Player */}
      <BottomPlayer onMenuClick={() => setMobileNavOpen(true)} />
    </div>
  )
}
