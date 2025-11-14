"use client"

import { useState, useMemo, useCallback } from "react"
import { startupsData } from "@/lib/startup-data"
import { SearchFilters } from "@/components/search-filters"
import { StartupCard } from "@/components/startup-card"
import { ThemeToggle } from "@/components/theme-toggle"
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll"
import Image from "next/image"

const ITEMS_PER_PAGE = 12

export default function Home() {
  const [filters, setFilters] = useState({
    search: "",
    sector: null as string | null,
    region: null as string | null,
    ipoStatus: null as string | null,
  })
  
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE)

  const filteredStartups = useMemo(() => {
    return startupsData.filter((startup) => {
      if (filters.search && !startup.name.toLowerCase().includes(filters.search)) {
        return false
      }
      if (filters.sector && startup.sector !== filters.sector) {
        return false
      }
      if (filters.region && startup.headquarters.region !== filters.region) {
        return false
      }
      if (filters.ipoStatus && startup.ipoStatus !== filters.ipoStatus) {
        return false
      }
      return true
    })
  }, [filters])

  const displayedStartups = useMemo(() => {
    return filteredStartups.slice(0, displayCount)
  }, [filteredStartups, displayCount])

  const handleLoadMore = useCallback(() => {
    setDisplayCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredStartups.length))
  }, [filteredStartups.length])

  const observerTarget = useInfiniteScroll({ onLoadMore: handleLoadMore })

  const handleFiltersChange = useCallback(
    (newFilters: typeof filters) => {
      setFilters(newFilters)
      setDisplayCount(ITEMS_PER_PAGE)
    },
    []
  )

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Animated blobs */}
        <div className="absolute -top-32 -right-32 w-72 h-72 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blob-morph blur-3xl opacity-40" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-accent/15 to-primary/15 rounded-full blob-morph blur-3xl opacity-30 animation-delay-2000" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-gradient-to-br from-primary/10 to-secondary/20 rounded-full blob-morph blur-3xl opacity-20 animation-delay-4000" />

        {/* Mesh gradient overlay */}
        <div className="absolute inset-0 mesh-background opacity-10" />
      </div>

      <div className="sticky top-0 z-40 border-b border-border/30 bg-background/80 backdrop-blur-md">
        <div className="px-4 md:px-6 py-4 max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-pulse"> */}
              <Image src="https://crystalpng.com/wp-content/uploads/2025/01/startup-india-logo-gradient-circle.png" alt="StarYex Logo" className="w-8 h-8 md:w-12 md:h-12" width={12} height={12} />
            {/* </div> */}
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              StarYex
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-4 md:px-6 pt-12 md:pt-20 pb-12 md:pb-16 relative">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 stagger-item">
            <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full border border-primary/30 backdrop-blur-sm float">
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Discover Top Funded Startups
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent gradient-shift leading-tight">
              Explore 200 Leading Startups
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl leading-relaxed">
              Discover and explore the most well-funded startups globally. Search by name, sector, region, and funding
              status to find your next opportunity.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="mt-8 stagger-item relative z-20">
            <SearchFilters onFiltersChange={handleFiltersChange} />
          </div>

          {/* Results Count */}
          <div className="mt-8 flex items-center justify-between stagger-item">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-primary">{displayedStartups.length}</span> of{" "}
              <span className="font-bold text-accent">{filteredStartups.length}</span> startups
            </p>
          </div>
        </div>
      </div>

      {/* Startup Grid */}
      <div className="px-4 md:px-6 py-0 md:py-0">
        <div className="max-w-6xl mx-auto">
          {displayedStartups.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedStartups.map((startup, idx) => (
                  <div key={startup.id} className="card-3d stagger-item" style={{ animationDelay: `${idx * 50}ms` }}>
                    <StartupCard {...startup} />
                  </div>
                ))}
              </div>
              
              {displayedStartups.length < filteredStartups.length && (
                <div ref={observerTarget} className="flex justify-center py-12">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="text-sm text-muted-foreground">Loading more startups...</p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 stagger-item">
              <div className="inline-block mb-4 p-4 bg-secondary/50 rounded-full float">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center" />
              </div>
              <p className="text-lg font-semibold text-foreground mb-2">No startups found</p>
              <p className="text-muted-foreground">
                Try adjusting your search criteria to find what you're looking for.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
