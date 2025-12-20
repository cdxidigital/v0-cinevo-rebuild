import { Button } from "@/components/ui/button"
import { Play, Plus, Share2, Star, Clock, Calendar, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function MoviePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Full width, no sidebars */}
      <section className="relative h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`/.jpg?height=1080&width=1920&query=${encodeURIComponent(title + " cinematic movie poster dark")}`}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/50 to-transparent" />
        </div>

        {/* Back Button */}
        <div className="absolute top-6 left-6 z-10">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 bg-background/30 backdrop-blur-md hover:bg-background/50"
            asChild
          >
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
          </Button>
        </div>

        <div className="relative h-full flex items-end pb-16 px-8 lg:px-16">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl lg:text-7xl font-black tracking-tight">{title}</h1>

            <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium flex-wrap">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#f26c3a] text-[#f26c3a]" />
                <span className="text-foreground font-bold">8.7</span>
              </div>
              <span className="text-border">•</span>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>2024</span>
              </div>
              <span className="text-border">•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>2h 15m</span>
              </div>
              <span className="text-border">•</span>
              <span>Sci-Fi, Action</span>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              An epic journey through time and space, where the fate of humanity rests in the hands of an unlikely hero.
              Experience breathtaking visuals and a story that will keep you on the edge of your seat.
            </p>

            <div className="flex items-center gap-3 pt-4">
              <Button
                size="lg"
                className="gap-2 text-base px-8 h-14 font-bold gradient-cyan-green text-background"
                asChild
              >
                <Link href={`/watch/${slug}`}>
                  <Play className="w-5 h-5 fill-current" />
                  Play Now
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base px-6 h-14 font-bold border-border/50 bg-background/30 backdrop-blur-md hover:bg-background/50"
              >
                <Plus className="w-5 h-5" />
                Add to Library
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 w-14 p-0 border-border/50 bg-background/30 backdrop-blur-md hover:bg-background/50"
              >
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="px-8 lg:px-16 py-12">
        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
              <p className="text-muted-foreground leading-relaxed">
                In a world where technology has advanced beyond imagination, one person discovers a secret that could
                change everything. As they navigate through a web of conspiracies and unexpected alliances, they must
                choose between saving themselves or saving humanity.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Cast & Crew</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Director", "Lead Actor", "Lead Actress", "Producer"].map((role) => (
                  <div key={role} className="p-4 rounded-xl bg-card/50 border border-border/40">
                    <p className="text-xs text-muted-foreground mb-1">{role}</p>
                    <p className="font-medium">John Smith</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card/50 border border-border/40">
              <h3 className="font-bold mb-4">Details</h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Genre</dt>
                  <dd className="font-medium">Sci-Fi, Action</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Release Year</dt>
                  <dd className="font-medium">2024</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Duration</dt>
                  <dd className="font-medium">2h 15m</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Quality</dt>
                  <dd className="font-medium text-[#00c1f4]">4K HDR</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
