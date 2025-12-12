"use client"

import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function BetaBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/50 backdrop-blur-sm p-3 rounded-lg mx-4 mt-4 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-white font-medium text-sm">CINEVO Beta</p>
        <p className="text-gray-300 text-xs mt-1">
          You're using CINEVO 1.0 BETA. Features may change. Report issues to help us improve.
        </p>
      </div>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => setDismissed(true)}
        className="text-gray-400 hover:text-white flex-shrink-0"
      >
        ✕
      </Button>
    </div>
  )
}
