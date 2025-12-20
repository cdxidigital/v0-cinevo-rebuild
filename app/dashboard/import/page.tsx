import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { MainHeader } from "@/components/main-header"
import { ImportContent } from "@/components/import-content"

export default async function ImportPage() {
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
      <ImportContent />
    </AppLayout>
  )
}
