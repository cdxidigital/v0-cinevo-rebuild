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
    <footer className="border-t border-border/40 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div>
            <CinevoLogo variant="auto" size="md" className="mb-4" />
            <p className="text-sm text-muted-foreground font-medium">Cinema, Reinvented.</p>
          </div>

          <div>
            <h4 className="font-black text-base mb-4">Product</h4>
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
            <h4 className="font-black text-base mb-4">Company</h4>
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
            <h4 className="font-black text-base mb-4">Legal</h4>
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

        <div className="border-t border-border/40 pt-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground font-medium text-center lg:text-left">
            © 2025 CINEVO. All rights reserved. Made with{" "}
            <Heart className="w-4 h-4 inline fill-accent-red text-accent-red" /> for cinema lovers.
          </p>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-muted/50 hover:text-primary transition-all"
              aria-label="GitHub"
              asChild
            >
              <a href="https://github.com/cinevo" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-muted/50 hover:text-primary transition-all"
              aria-label="Twitter"
              asChild
            >
              <a href="https://twitter.com/cinevo" target="_blank" rel="noopener noreferrer">
                <Twitter className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-muted/50 hover:text-primary transition-all"
              aria-label="Email"
              asChild
            >
              <a href="mailto:hello@cinevo.app">
                <Mail className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
