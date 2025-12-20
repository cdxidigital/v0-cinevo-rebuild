"use client"

interface CinevoLogoProps {
  variant?: "light" | "dark" | "auto"
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
  className?: string
}

export function CinevoLogo({ variant = "auto", size = "md", showTagline = false, className = "" }: CinevoLogoProps) {
  const sizes = {
    sm: { icon: 28, text: "text-base", tagline: "text-[10px]" },
    md: { icon: 36, text: "text-xl", tagline: "text-xs" },
    lg: { icon: 48, text: "text-2xl", tagline: "text-sm" },
  }

  const config = sizes[size]
  const strokeColor = variant === "light" ? "#1a1a2e" : "#00C1F4"
  const textColor = variant === "light" ? "#1a1a2e" : "#00C1F4"

  return (
    <div className={`flex items-center gap-2 group ${className}`}>
      <div className="relative transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 100 100" width={config.icon} height={config.icon} className="transition-all duration-300">
          <path
            d="M50 10 A40 40 0 1 0 50 90 A40 40 0 0 0 80 50"
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path d="M45 35 L45 65 L70 50 Z" fill={strokeColor} />
        </svg>
      </div>

      <div className="flex flex-col">
        <span
          className={`${config.text} font-black tracking-wider transition-all duration-300 group-hover:opacity-80`}
          style={{ color: textColor }}
        >
          CINEVO
        </span>
        {showTagline && (
          <p className={`${config.tagline} font-medium text-muted-foreground -mt-1`}>Cinema, Reinvented</p>
        )}
      </div>
    </div>
  )
}
