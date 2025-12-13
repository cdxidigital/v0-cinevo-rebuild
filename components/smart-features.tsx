"use client"

import { Sparkles, Zap, Brain, TrendingUp, Shield, Gauge } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    icon: Brain,
    title: "AI Recommendations",
    description: "Learns your taste and surfaces content you'll absolutely love",
    stat: "94% accuracy",
  },
  {
    icon: Zap,
    title: "Instant Streaming",
    description: "Lightning-fast playback with adaptive quality for you",
    stat: "4K ready",
  },
  {
    icon: Sparkles,
    title: "Smart Collections",
    description: "Auto-organized libraries with intelligent metadata matching",
    stat: "Real-time sync",
  },
  {
    icon: TrendingUp,
    title: "Trending Insights",
    description: "Real-time popularity metrics and personalized feeds",
    stat: "Live updating",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Complete privacy. No ads. No subscriptions. Your data stays yours",
    stat: "100% private",
  },
  {
    icon: Gauge,
    title: "Performance",
    description: "Optimized for every device with zero lag playback",
    stat: "Zero latency",
  },
]

export function SmartFeatures() {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
      <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 text-balance tracking-tight">
          Smarter Than Ever
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed font-medium">
          CINEVO uses cutting-edge AI and private-first technology to deliver a streaming experience that adapts to you.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-16 lg:mb-20">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.title}
              className="group relative rounded-xl sm:rounded-2xl p-6 sm:p-8 glossy-card hover:scale-[1.02] transition-all duration-300 border border-white/5 hover:border-[#00C1F4]/30"
            >
              <div className="mb-4 p-3 sm:p-4 rounded-xl bg-[#00C1F4]/10 border border-[#00C1F4]/20 w-fit group-hover:bg-[#00C1F4]/15 transition-colors">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#00C1F4]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black mb-2 sm:mb-3 text-balance">{feature.title}</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4 font-medium">
                {feature.description}
              </p>
              <div className="pt-4 border-t border-white/5">
                <span className="text-xs sm:text-sm font-bold text-[#00C1F4]">{feature.stat}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="relative rounded-xl sm:rounded-2xl glossy-card border border-[#00C1F4]/30 p-6 sm:p-8 lg:p-12 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00C1F4]/10 via-transparent to-transparent" />
        <div className="relative space-y-4 sm:space-y-6">
          <p className="text-lg sm:text-xl font-black text-foreground">Cinema, Reinvented.</p>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground font-bold">
            Better than Plex. Smarter than Netflix. Yours forever.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-4">
            <Button
              size="lg"
              className="font-bold bg-[#00C1F4] text-black hover:bg-[#00C1F4]/90 transition-all duration-300 hover:scale-105 shadow-lg shadow-[#00C1F4]/30"
              asChild
            >
              <Link href="/auth/sign-up">Get Started Free</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-bold border-white/10 bg-black/30 hover:bg-white/10 transition-all duration-300"
              asChild
            >
              <Link href="/features">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
