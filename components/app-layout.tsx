"use client"

import type React from "react"
import { LeftSidebar } from "@/components/left-sidebar"
import { RightSidebar } from "@/components/right-sidebar"
import { BottomPlayer } from "@/components/bottom-player"

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background">
      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <LeftSidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto smooth-scroll pb-24">{children}</main>

        {/* Right Sidebar - hidden on mobile/tablet */}
        <RightSidebar />
      </div>

      {/* Bottom Player */}
      <BottomPlayer />
    </div>
  )
}
