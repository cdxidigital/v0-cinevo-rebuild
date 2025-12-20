import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { MainHeader } from "@/components/main-header"
import { ServersContent } from "@/components/servers-content"

export default async function ServersPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  return (
    <AppLayout>
      <MainHeader />
      <ServersContent userId={user.id} />
    </AppLayout>
  )
}
