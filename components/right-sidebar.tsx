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

  return (
    <aside className="w-64 bg-card/50 border-l border-border/50 flex-col h-full hidden xl:flex overflow-y-auto hide-scrollbar">
      {/* User Profile */}
      <div className="p-4 border-b border-border/30">
        <div className="flex items-center gap-3">
          <img
            src="/professional-man-avatar.png"
            alt={user.name}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-[#00c1f4]/30"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm truncate">{user.name}</h4>
            <p className="text-xs text-[#00c1f4]">{user.title}</p>
          </div>
        </div>
      </div>

      {/* Friend Activity */}
      <div className="p-4 border-b border-border/30">
        <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Friend Activity
        </h3>
        <div className="space-y-3">
          {friendActivity.map((friend, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={`/diverse-avatars.png?height=40&width=40&query=avatar+${friend.name.split(" ")[0].toLowerCase()}`}
                  alt={friend.name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-card ${friend.watching ? "bg-[#13b97e]" : "bg-muted-foreground"}`}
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
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full mt-4 border-border/50 hover:bg-secondary bg-transparent h-8 text-xs"
        >
          <Users className="w-3.5 h-3.5 mr-2" />
          Find Friends
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="p-4 flex-1">
        <div className="space-y-2.5">
          {quickActions.map((action, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-card flex items-center justify-center">
                <action.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{action.title}</p>
                <p className="text-[11px] text-muted-foreground truncate">{action.subtitle}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${action.color}`}>
                {action.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
