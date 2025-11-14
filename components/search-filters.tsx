"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { sectors, regions } from "@/lib/startup-data"
import { Search, X, Sparkles, ChevronDown, Check } from 'lucide-react'

interface SearchFiltersProps {
  onFiltersChange: (filters: {
    search: string
    sector: string | null
    region: string | null
    ipoStatus: string | null
  }) => void
}

export function SearchFilters({ onFiltersChange }: SearchFiltersProps) {
  const [search, setSearch] = useState("")
  const [sector, setSector] = useState<string | null>(null)
  const [region, setRegion] = useState<string | null>(null)
  const [ipoStatus, setIpoStatus] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const filterRef = useRef<HTMLDivElement>(null)

  // Trigger filter changes whenever any filter value changes
  useEffect(() => {
    onFiltersChange({
      search: search.toLowerCase(),
      sector: sector || null,
      region: region || null,
      ipoStatus: ipoStatus || null
    })
  }, [search, sector, region, ipoStatus, onFiltersChange])

  // Close filters when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        // Check if the click is on a Select dropdown (Radix Portal)
        const target = event.target as HTMLElement
        const isSelectDropdown = target.closest('[role="listbox"]') || 
                                 target.closest('[data-radix-select-content]') ||
                                 target.closest('[data-radix-popper-content-wrapper]')
        
        if (!isSelectDropdown) {
          setShowFilters(false)
        }
      }
    }

    if (showFilters) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showFilters])

  const handleReset = () => {
    setSearch("")
    setSector(null)
    setRegion(null)
    setIpoStatus(null)
  }

  const handleApply = () => {
    setShowFilters(false)
  }

  const activeFiltersCount = [sector, region, ipoStatus].filter(Boolean).length

  return (
    <div className="space-y-2">
      {/* Search bar and filter button */}
      <div className="flex gap-3 items-start">
        <div className="flex-1 max-w-md relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60 group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Search startups..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-11 border-border/60 focus-visible:border-primary focus-visible:ring-primary/30 bg-card rounded-lg transition-all duration-300"
          />
        </div>

        <div className="relative" ref={filterRef}>
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant={showFilters ? "default" : "outline"}
            size="default"
            className={`h-11 px-4 transition-all duration-300 ${
              showFilters
                ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg"
                : "hover:border-primary/50 hover:bg-secondary/50"
            }`}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="ml-2 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold bg-accent/20 text-accent rounded-full">
                {activeFiltersCount}
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 ml-2 transition-transform duration-300 ${showFilters ? "rotate-180" : ""}`}
            />
          </Button>

          {showFilters && (
            <div 
              className="absolute top-0 left-full ml-3 w-80 z-50 glass rounded-xl p-5 border border-primary/20 shadow-2xl animate-in fade-in slide-in-from-left-2 duration-300"
              onMouseDown={(e) => {
                // Prevent the panel from closing when clicking inside it
                e.stopPropagation()
              }}
            >
              {/* Filter title */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/30">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Refine Results
                </h3>
                {activeFiltersCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="h-7 text-xs hover:text-destructive"
                  >
                    <X className="w-3 h-3 mr-1" />
                    Clear
                  </Button>
                )}
              </div>

              {/* Filter options */}
              <div className="space-y-4">
                {/* Sector Filter */}
                <div>
                  <label className="text-xs font-medium text-foreground/70 mb-2 block uppercase tracking-wide">
                    Sector
                  </label>
                  <Select
                    value={sector || "all"}
                    onValueChange={(v) => setSector(v === "all" ? null : v)}
                  >
                    <SelectTrigger className="h-10 border-border/60 focus:border-primary focus:ring-primary/30 bg-background/50">
                      <SelectValue placeholder="All Sectors" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sectors</SelectItem>
                      {sectors.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Region Filter */}
                <div>
                  <label className="text-xs font-medium text-foreground/70 mb-2 block uppercase tracking-wide">
                    Region
                  </label>
                  <Select
                    value={region || "all"}
                    onValueChange={(v) => setRegion(v === "all" ? null : v)}
                  >
                    <SelectTrigger className="h-10 border-border/60 focus:border-primary focus:ring-primary/30 bg-background/50">
                      <SelectValue placeholder="All Regions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      {regions.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* IPO Status Filter */}
                <div>
                  <label className="text-xs font-medium text-foreground/70 mb-2 block uppercase tracking-wide">
                    Status
                  </label>
                  <Select
                    value={ipoStatus || "all"}
                    onValueChange={(v) => setIpoStatus(v === "all" ? null : v)}
                  >
                    <SelectTrigger className="h-10 border-border/60 focus:border-primary focus:ring-primary/30 bg-background/50">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Public">Public</SelectItem>
                      <SelectItem value="Private">Private</SelectItem>
                      <SelectItem value="Acquired">Acquired</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Apply button */}
              {/* <div className="mt-5 pt-4 border-t border-border/30">
                <Button
                  onClick={handleApply}
                  className="w-full h-10 bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all duration-300"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Apply Filters
                </Button>
              </div> */}

              {/* Active filters summary */}
              {activeFiltersCount > 0 && (
                <div className="mt-3 text-center">
                  <div className="text-xs text-muted-foreground">
                    {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
