"use client"

import { Sparkles, Zap, Brain, TrendingUp, Shield, Gauge } from "lucide-react"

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
    <section className="container mx-auto px-4 lg:px-8 py-20 lg:py-28">
      <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
        <h2 className="text-5xl lg:text-6xl font-black mb-4 text-balance tracking-tight">Smarter Than Ever</h2>
        <p className="text-xl lg:text-2xl text-muted-foreground text-pretty leading-relaxed font-medium">
          CINEVO uses cutting-edge AI and private-first technology to deliver a streaming experience that adapts to you.
          No algorithms selling your data.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.title}
              className="group relative rounded-2xl p-8 glossy-card hover:scale-105 transition-all duration-300 border border-border/40 hover:border-primary/40 hover:neon-glow"
            >
              <div className="mb-4 p-4 rounded-xl bg-gradient-primary/20 border border-primary/30 w-fit group-hover:bg-gradient-primary/30 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-black mb-3 text-balance">{feature.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-4 font-medium">{feature.description}</p>
              <div className="pt-4 border-t border-border/40">
                <span className="text-sm font-bold text-primary">{feature.stat}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="relative rounded-2xl glossy-card border border-primary/40 p-8 lg:p-12 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
        <div className="relative">
          <p className="text-lg lg:text-xl font-black text-foreground mb-2">Cinema, Reinvented.</p>
          <p className="text-base lg:text-lg text-muted-foreground font-bold">
            Better than Plex. Smarter than Netflix. Yours forever.
          </p>
        </div>
      </div>
    </section>
  )
}
