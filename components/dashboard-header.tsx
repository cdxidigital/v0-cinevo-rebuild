"use client"

import type { User } from "@supabase/supabase-js"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface DashboardHeaderProps {
  user: User
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold">
            C
          </div>
          <span className="font-bold text-white">CINEVO</span>
        </Link>
        <nav className="flex items-center space-x-4">
          <Link href="/dashboard/import">
            <Button variant="ghost" className="text-purple-300 hover:text-cyan-400">
              Import Media
            </Button>
          </Link>
          <Link href="/dashboard/collections">
            <Button variant="ghost" className="text-purple-300 hover:text-cyan-400">
              Collections
            </Button>
          </Link>
          <Link href="/dashboard/servers">
            <Button variant="ghost" className="text-purple-300 hover:text-cyan-400">
              Servers
            </Button>
          </Link>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-400">{user.email}</span>
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="border-purple-500/20 text-purple-300 hover:bg-purple-500/20 bg-transparent"
            >
              Sign Out
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
