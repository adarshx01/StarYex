"use client"

import { use, useMemo } from "react"
import Link from "next/link"
import { startupsData, formatCurrency } from "@/lib/startup-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Globe, MapPin, Calendar, Users } from 'lucide-react'
import { ThemeToggle } from "@/components/theme-toggle"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default function StartupDetailPage({ params }: PageProps) {
  const { slug } =  use(params);
  // const slug = useMemo(async () => {
  //   const p = await params
  //   return p.slug
  // }, [params])

  // const startup = useMemo(() => {
  //   const p = params as any
  //   const slug = p.slug
  //   return startupsData.find((s) => s.slug === slug)
  // }, [params])
  
  const startup = startupsData.find((s) => s.slug === slug)

  if (!startup) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Directory
            </Button>
          </Link>
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">Startup not found.</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Mesh gradient overlay */}
      <div className="sticky top-0 z-40 border-b border-border/30 bg-background/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 hover:bg-secondary/50 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Directory
            </Button>
          </Link>
          <ThemeToggle />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header Card */}
        <Card className="mb-8 p-8 md:p-10 border-border/60 card-3d bg-gradient-to-br from-card via-card to-secondary/20 glow-pulse">
          <div className="flex gap-6 items-start mb-6 stagger-item">
            {startup.logo ? (
              <img
                src={startup.logo || "/placeholder.svg"}
                alt={startup.name}
                className="w-20 h-20 rounded-xl object-contain bg-muted p-2 ring-2 ring-primary/40 glow-pulse float"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = "none"
                }}
              />
            ) : (
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-2xl ring-2 ring-accent/40 glow-pulse float">
                {startup.name.substring(0, 2)}
              </div>
            )}

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">
                  {startup.name}
                </h1>
                <Badge
                  className={`text-xs font-semibold ${
                    startup.ipoStatus === "Public"
                      ? "bg-accent/20 text-accent ring-2 ring-accent/40 glow-pulse"
                      : startup.ipoStatus === "Acquired"
                        ? "bg-primary/20 text-primary ring-2 ring-primary/40"
                        : "bg-secondary text-secondary-foreground ring-2 ring-secondary/40"
                  }`}
                >
                  {startup.ipoStatus}
                </Badge>
              </div>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">{startup.tagline}</p>
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="border-primary/40 text-primary bg-primary/10 hover:bg-primary/20 transition-colors"
                >
                  {startup.sector}
                </Badge>
                {startup.industries.slice(0, 2).map((ind) => (
                  <Badge
                    key={ind}
                    variant="secondary"
                    className="text-xs bg-accent/15 text-accent border-accent/40 hover:bg-accent/25 transition-colors"
                  >
                    {ind}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border/30 pt-6 stagger-item">
            <p className="text-foreground leading-relaxed mb-6">{startup.description}</p>

            {startup.website && (
              <Button className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all duration-300 glow-pulse">
                <a href={startup.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Visit Website
                </a>
              </Button>
            )}
          </div>
        </Card>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[
            {
              icon: MapPin,
              title: "Headquarters",
              content: `${startup.headquarters.city}${startup.headquarters.state ? `, ${startup.headquarters.state}` : ""}`,
              subtext: startup.headquarters.country,
            },
            {
              icon: Calendar,
              title: "Founded",
              content: startup.founded,
              subtext: `${new Date().getFullYear() - startup.founded} years ago`,
            },
            {
              icon: Users,
              title: "Employees",
              content: startup.employees,
              subtext: "Team members",
            },
            {
              icon: MapPin,
              title: "Region",
              content: startup.headquarters.region,
              subtext: "Operating region",
            },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <Card
                key={idx}
                className="p-6 border-border/60 card-3d bg-gradient-to-br from-card to-secondary/20 hover:border-primary/40 transition-all stagger-item"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground font-medium">{item.content}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.subtext}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Funding Information */}
        <Card className="p-8 border-border/60 card-3d bg-gradient-to-br from-card via-card to-secondary/20 glow-pulse stagger-item">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-8">
            Funding Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {startup.fundingTotal && (
              <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30 rounded-lg hover:border-primary/50 transition-all duration-300">
                <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-2">
                  Total Funding Raised
                </p>
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {formatCurrency(startup.fundingTotal)}
                </p>
                <p className="text-sm text-muted-foreground">Across {startup.fundingRounds} funding rounds</p>
              </div>
            )}

            {startup.lastFundingRound.valuation && (
              <div className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/30 rounded-lg hover:border-accent/50 transition-all duration-300">
                <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-2">
                  Current Valuation
                </p>
                <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {formatCurrency(startup.lastFundingRound.valuation)}
                </p>
                <p className="text-sm text-muted-foreground">
                  As of {new Date(startup.lastFundingRound.date).getFullYear()}
                </p>
              </div>
            )}
          </div>

          {/* Latest Round */}
          <div className="border-t border-border/30 pt-8">
            <h3 className="font-semibold text-foreground mb-6 text-lg">Latest Funding Round</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  label: "Round Type",
                  value: startup.lastFundingRound.type,
                  color: "primary",
                },
                {
                  label: "Amount Raised",
                  value: formatCurrency(startup.lastFundingRound.amount),
                  color: "accent",
                },
                {
                  label: "Date",
                  value: new Date(startup.lastFundingRound.date).toLocaleDateString(),
                  color: "primary",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 bg-gradient-to-br from-${item.color}/10 to-${item.color}/5 border border-${item.color}/30 rounded-lg hover:border-${item.color}/50 transition-all duration-300 stagger-item`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-2">
                    {item.label}
                  </p>
                  <p className={`font-semibold text-foreground text-lg`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}
