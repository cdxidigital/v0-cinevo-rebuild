"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

interface MediaImportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
}

export function MediaImportDialog({ open, onOpenChange, onSuccess }: MediaImportDialogProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoading(true)
    setError(null)

    try {
      const file = e.target.files?.[0]
      if (!file) return

      const formData = new FormData()
      formData.append("file", file)
      formData.append("title", file.name.replace(/\.[^/.]+$/, ""))
      formData.append("mediaType", "movie")

      const response = await fetch("/api/media/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      onOpenChange(false)
      onSuccess?.()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-slate-800/95 border-purple-500/20">
        <DialogHeader>
          <DialogTitle className="text-white">Import Media</DialogTitle>
          <DialogDescription className="text-purple-300">Add media to your library</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="border-2 border-dashed border-purple-500/30 rounded-lg p-8 text-center hover:border-purple-500/60 transition">
            <input
              type="file"
              accept="video/*"
              onChange={handleFileUpload}
              disabled={loading}
              className="hidden"
              id="media-file"
            />
            <label htmlFor="media-file" className="block cursor-pointer">
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <Spinner className="w-4 h-4" />
                  <span className="text-white">Uploading...</span>
                </div>
              ) : (
                <>
                  <p className="text-white font-semibold">Click to select or drag and drop</p>
                  <p className="text-gray-400 text-sm mt-1">MP4, MKV, AVI, MOV</p>
                </>
              )}
            </label>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full border-purple-500/20 text-purple-300"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
