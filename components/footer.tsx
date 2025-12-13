"use client"

import { Github, Twitter, Mail, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CinevoLogo } from "@/components/cinevo-logo"
import Link from "next/link"

const footerLinks = {
  product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Download", href: "/download" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-10">
          <div className="col-span-2 md:col-span-1">
            <CinevoLogo variant="dark" size="md" className="mb-4" />
            <p className="text-sm text-muted-foreground font-medium">Cinema, Reinvented.</p>
          </div>

          <div>
            <h4 className="font-black text-sm sm:text-base mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm sm:text-base mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm sm:text-base mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground font-medium text-center lg:text-left">
            © 2025 CINEVO. All rights reserved. Made with{" "}
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 inline fill-rose-500 text-rose-500" /> for cinema lovers.
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-white/10 hover:text-[#00C1F4] transition-all h-9 w-9"
              aria-label="GitHub"
              asChild
            >
              <a href="https://github.com/cinevo" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-white/10 hover:text-[#00C1F4] transition-all h-9 w-9"
              aria-label="Twitter"
              asChild
            >
              <a href="https://twitter.com/cinevo" target="_blank" rel="noopener noreferrer">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-white/10 hover:text-[#00C1F4] transition-all h-9 w-9"
              aria-label="Email"
              asChild
            >
              <a href="mailto:hello@cinevo.app">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
