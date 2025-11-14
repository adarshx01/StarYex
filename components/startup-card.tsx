"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/startup-data"
import { ArrowUpRight, Twitter, Linkedin, Globe } from 'lucide-react'

interface StartupCardProps {
  id: string
  name: string
  slug: string
  tagline: string
  logo: string | null
  sector: string
  fundingTotal: number | null
  lastFundingRound: {
    valuation: number | null
  } | null
  ipoStatus: string
  website?: string
  socialMedia?: {
    twitter?: string | null
    linkedin?: string | null
  }
}

export function StartupCard({
  slug,
  name,
  tagline,
  logo,
  sector,
  fundingTotal,
  lastFundingRound,
  ipoStatus,
  website,
  socialMedia,
}: StartupCardProps) {
  return (
    <Link href={`/startup/${slug}`}>
      <Card className="h-full hover:shadow-2xl py-0 hover:border-primary/60 transition-all duration-500 cursor-pointer overflow-hidden hover:-translate-y-2 group border-border/60 glow-pulse">
        <div className="px-6 py-12  flex flex-col h-full bg-gradient-to-br from-card via-card to-secondary/30 group-hover:via-secondary/20 group-hover:to-secondary/40 transition-all duration-500">
          {/* Logo and Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            {logo ? (
              <img
                src={logo || "/placeholder.svg"}
                alt={name}
                className="w-14 h-14 rounded-xl object-contain bg-muted p-2 ring-2 ring-border/40 group-hover:ring-primary/60 group-hover:scale-110 transition-all duration-300 float"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = "none"
                }}
              />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm ring-2 ring-border/40 group-hover:ring-accent/60 group-hover:scale-110 transition-all float">
                {name.substring(0, 2).toUpperCase()}
              </div>
            )}
            <Badge
              className={`text-xs font-semibold ${
                ipoStatus === "Public"
                  ? "bg-accent/20 text-accent ring-2 ring-accent/40 glow-pulse"
                  : ipoStatus === "Acquired"
                    ? "bg-primary/20 text-primary ring-2 ring-primary/40"
                    : "bg-secondary text-secondary-foreground ring-2 ring-secondary/40"
              }`}
            >
              {ipoStatus}
            </Badge>
          </div>

          {/* Content */}
          <div className="flex-1 mb-4">
            <h3 className="font-bold text-lg mb-1 line-clamp-2 text-foreground group-hover:text-primary transition-colors duration-300">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{tagline}</p>
          </div>

          {/* Footer */}
          <div className="space-y-3 border-t border-border/30 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Sector</span>
              <Badge
                variant="outline"
                className="text-xs font-semibold border-accent/50 text-accent bg-accent/10 hover:bg-accent/20 transition-colors"
              >
                {sector}
              </Badge>
            </div>

            {fundingTotal && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                  Total Funding
                </span>
                <span className="font-bold text-sm text-primary">{formatCurrency(fundingTotal)}</span>
              </div>
            )}

            {lastFundingRound?.valuation && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Valuation</span>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-sm text-accent">{formatCurrency(lastFundingRound.valuation)}</span>
                  <ArrowUpRight className="w-3 h-3 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>
              </div>
            )}

            {(socialMedia?.twitter || socialMedia?.linkedin || website) && (
              <div className="flex gap-2 pt-2 border-t border-border/20">
                {website && (
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      window.open(website, '_blank')
                    }}
                    className="flex-1 h-10 rounded-lg bg-accent/10 hover:bg-accent/20 flex items-center justify-center transition-colors"
                  >
                    <Globe className="w-4.5 h-4.5 text-accent" />
                  </button>
                )}
                {socialMedia?.twitter && (
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      window.open(socialMedia.twitter, '_blank')
                    }}
                    className="flex-1 h-10 rounded-lg bg-accent/10 hover:bg-accent/20 flex items-center justify-center transition-colors"
                  >
                    <Twitter className="w-4.5 h-4.5 text-accent" />
                  </button>
                )}
                {socialMedia?.linkedin && (
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      window.open(socialMedia.linkedin, '_blank')
                    }}
                    className="flex-1 h-10 rounded-lg bg-accent/10 hover:bg-accent/20 flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-4.5 h-4.5 text-accent" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  )
}
