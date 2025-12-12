import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { LibraryView } from "@/components/library-view"
import { DashboardHeader } from "@/components/dashboard-header"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <DashboardHeader user={user} />
      <main className="container mx-auto px-4 py-8">
        <LibraryView userId={user.id} />
      </main>
    </div>
  )
}
