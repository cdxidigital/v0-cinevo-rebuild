"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CollectionsPage() {
  const [collections, setCollections] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    const fetchCollections = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      const { data } = await supabase
        .from("collections")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      setCollections(data || [])
    }

    fetchCollections()
  }, [supabase])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">My Collections</h1>
          <Button className="bg-gradient-to-r from-cyan-500 to-purple-500">New Collection</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {collections.map((collection) => (
            <Card key={collection.id} className="bg-slate-800/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">{collection.title}</CardTitle>
                <CardDescription className="text-purple-300">{collection.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-purple-500/20 text-purple-300 bg-transparent"
                >
                  <Link href={`/dashboard/collections/${collection.id}`}>View</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
