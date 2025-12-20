"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Users, MessageCircle, Gift, Clock, Library } from "lucide-react"

const friendActivity = [
  {
    name: "Alex Johnson",
    watching: "Interstellar",
    status: "Watching now",
  },
  {
    name: "Sarah Chen",
    watching: "The Bear S3",
    status: "Episode 4",
  },
  {
    name: "Mike Williams",
    watching: null,
    status: "Online",
  },
]

const quickActions = [
  {
    title: "Your Collection",
    subtitle: "Access your library",
    icon: Library,
    color: "bg-[#00c1f4]",
    label: "LIBRARY",
  },
  {
    title: "Share the love!",
    subtitle: "Gift a subscription",
    icon: Gift,
    color: "bg-[#13b97e]",
    label: "GIFT",
  },
  {
    title: "Free 8 for 30 Days!",
    subtitle: "Premium trial",
    icon: Clock,
    color: "bg-[#f26c3a]",
    label: "RENT",
  },
  {
    title: "Invite friends!",
    subtitle: "Watch together",
    icon: MessageCircle,
    color: "bg-[#ed4133]",
    label: "CHAT",
  },
]

export function RightSidebar() {
  const [user] = useState({
    name: "Jonathan Mitchell",
    title: "Cinema Enthusiast",
  })

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  return (
    <aside className="w-72 bg-card/50 border-l border-border/50 flex-col h-full hidden xl:flex overflow-y-auto hide-scrollbar">
      {/* User Profile */}
      <div className="p-4 border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00c1f4] to-[#13b97e] flex items-center justify-center ring-2 ring-[#00c1f4]/30">
            <span className="text-sm font-bold text-background">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm truncate">{user.name}</h4>
            <p className="text-xs text-[#00c1f4]">{user.title}</p>
          </div>
        </div>
      </div>

      {/* Friend Activity */}
      <div className="p-4 border-b border-border/30">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Friend Activity</h3>
        <div className="space-y-3">
          {friendActivity.map((friend, i) => {
            const friendInitials = friend.name
              .split(" ")
              .map((n) => n[0])
              .join("")
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <span className="text-xs font-medium">{friendInitials}</span>
                  </div>
                  <div
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${friend.watching ? "bg-[#13b97e]" : "bg-muted-foreground"}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{friend.name}</p>
                  {friend.watching ? (
                    <p className="text-xs text-[#00c1f4] truncate">{friend.watching}</p>
                  ) : (
                    <p className="text-xs text-muted-foreground">{friend.status}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <Button variant="outline" className="w-full mt-4 border-border/50 hover:bg-secondary bg-transparent">
          <Users className="w-4 h-4 mr-2" />
          Find Friends
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="p-4 flex-1">
        <div className="space-y-3">
          {quickActions.map((action, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center">
                <action.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{action.title}</p>
                <p className="text-xs text-muted-foreground truncate">{action.subtitle}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-bold text-white ${action.color}`}>{action.label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
