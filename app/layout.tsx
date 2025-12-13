import type React from "react"
import type { Metadata, Viewport } from "next"
import { Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
})

export const metadata: Metadata = {
  title: "CINEVO - Cinema, Reinvented",
  description:
    "Your personal streaming platform with full control. Better than Plex. Smarter than Netflix. Yours forever.",
  icons: {
    icon: "/icon.svg",
  },
  generator: "v0.app",
  keywords: ["streaming", "media center", "movies", "series", "CINEVO", "plex alternative"],
}

export const viewport: Viewport = {
  themeColor: "#00C1F4",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth ${montserrat.variable}`}>
      <body className="antialiased font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
