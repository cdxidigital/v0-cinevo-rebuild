"use client"

import { Button } from "@/components/ui/button"
import { CinevoLogo } from "@/components/cinevo-logo"
import { Mail, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
          <CinevoLogo size="lg" variant="dark" />
        </div>

        <div className="bg-card/50 border border-border/40 rounded-2xl p-8">
          <div className="w-16 h-16 rounded-full bg-[#13b97e]/10 border border-[#13b97e]/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-[#13b97e]" />
          </div>

          <h1 className="text-2xl font-bold mb-2">Check your email</h1>
          <p className="text-muted-foreground mb-6">We've sent you a confirmation link to verify your account.</p>

          <div className="flex items-center justify-center gap-2 p-4 rounded-xl bg-secondary/50 mb-6">
            <Mail className="w-5 h-5 text-[#00c1f4]" />
            <span className="text-sm">Please verify your email to activate CINEVO</span>
          </div>

          <Link href="/auth/login">
            <Button className="w-full h-12 font-bold gradient-cyan-green text-background">Back to Sign In</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
