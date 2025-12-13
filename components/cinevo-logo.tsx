"use client"

interface CinevoLogoProps {
  variant?: "light" | "dark" | "auto"
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
  className?: string
}

export function CinevoLogo({ variant = "auto", size = "md", showTagline = false, className = "" }: CinevoLogoProps) {
  // Size configurations
  const sizes = {
    sm: { icon: 32, text: "text-lg", tagline: "text-[10px]" },
    md: { icon: 40, text: "text-xl", tagline: "text-xs" },
    lg: { icon: 56, text: "text-3xl", tagline: "text-sm" },
  }

  const config = sizes[size]

  // Determine which logo version to show based on variant
  // "auto" will use CSS to handle light/dark backgrounds
  // For the dark theme app, we default to the blue/light version (for dark backgrounds)
  const useDarkLogo = variant === "light" // Dark logo for light backgrounds
  const useLightLogo = variant === "dark" || variant === "auto" // Light/blue logo for dark backgrounds

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <div className="relative transition-transform duration-300 group-hover:scale-105">
        {variant === "auto" ? (
          <>
            {/* Light version (blue) for dark backgrounds - default in our dark theme */}
            <div className="block">
              <svg
                viewBox="0 0 100 100"
                width={config.icon}
                height={config.icon}
                className="transition-all duration-300"
              >
                {/* C shape */}
                <path
                  d="M50 10 A40 40 0 1 0 50 90 A40 40 0 0 0 80 50"
                  fill="none"
                  stroke="#00C1F4"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Play triangle */}
                <path d="M45 35 L45 65 L70 50 Z" fill="#00C1F4" />
              </svg>
            </div>
          </>
        ) : (
          <svg viewBox="0 0 100 100" width={config.icon} height={config.icon} className="transition-all duration-300">
            {/* C shape */}
            <path
              d="M50 10 A40 40 0 1 0 50 90 A40 40 0 0 0 80 50"
              fill="none"
              stroke={useDarkLogo ? "#1a1a2e" : "#00C1F4"}
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Play triangle */}
            <path d="M45 35 L45 65 L70 50 Z" fill={useDarkLogo ? "#1a1a2e" : "#00C1F4"} />
          </svg>
        )}
      </div>

      <div className="hidden sm:block">
        <span
          className={`${config.text} font-black tracking-wider transition-all duration-300 group-hover:text-[#00C1F4]`}
          style={{ color: variant === "light" ? "#1a1a2e" : "#00C1F4" }}
        >
          CINEVO
        </span>
        {showTagline && <p className={`${config.tagline} font-medium text-muted-foreground`}>Cinema, Reinvented</p>}
      </div>
    </div>
  )
}
