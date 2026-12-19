"use client"

import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"

export default function Home() {
  const reduceMotion = useReducedMotion()
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)

  // Close search on escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowSearch(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [showSearch])

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pb-12 pt-20 relative overflow-hidden bg-background text-foreground"
    >
      {/* Decorative floating shapes background */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="absolute -inset-4 -bottom-4 w-full h-full bg-primary/5 rounded-3xl opacity-20 blur-20 shrink-0 transition-transform duration-500 ease-in-out"
        style={{ willChange: "transform" }}
      />
      
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-xl opacity-80 shrink-0"
        style={{ willChange: "transform" }}
      />

      <div className="max-w-5xl w-full mx-4 text-center">
        {/* Animated headline */}
        <motion.h1
          className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
          whileHover={{ color: "var(--primary)" }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          {/* PixelMart */}
          <span className="relative">
            Pixel<span className="absolute inset-0 -bottom-1 -left-1 bg-primary/10 rounded-full opacity-30"></span>Mart
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="mb-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto transition-colors duration-300"
          whileHover={{ color: "var(--foreground)" }}
        >
          Discover, buy, and sell beautifully crafted digital assets. Join thousands of creators and buyers on the marketplace built for digital creativity.
        </motion.p>

        {/* Search & CTA area */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto w-full">
          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
            className="relative flex-1 rounded-lg border border-border bg-background/80 backdrop-blur-sm overflow-hidden focus-within:border-primary focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search digital assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSearch(true)}
              onBlur={() => setTimeout(() => setShowSearch(false), 200)}
              className="w-full rounded-lg py-2.5 pl-10 pr-4 text-sm outline-none bg-transparent placeholder:text-muted-foreground"
              aria-label="Search digital assets"
            />
          </motion.div>

          {/* CTA Button */}
          <motion.button
            type="button"
            onClick={() => {
              // Navigate to explore - in real app use router.push
              // For now, just show the search is active
              if (searchQuery.trim()) {
                // Would redirect: router.push(`/explore?search=${encodeURIComponent(searchQuery)}`)
              }
            }}
            className={cn(
              "flex items-center gap-2 rounded-lg px-5 py-2.5 bg-primary text-primary-foreground font-medium transition-all hover:bg-primary/90 active:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              reduceMotion ? "" : "hover:scale-[1.02]",
              "shadow-lg shadow-primary/10"
            )}
          >
            <span>Explore Products</span>
            <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>

        {/* Feature highlights - 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 300 }}
            className="group rounded-xl border border-border bg-surface p-6 hover:bg-card hover:shadow-lg transition-all group-hover:shadow-xl"
          >
            <Search className="size-6 mb-3 text-primary group-hover:text-primary-foreground transition-colors" />
            <h3 className="font-medium mb-2">Curated Selection</h3>
            <p className="text-sm text-muted-foreground">Only approved, high-quality digital assets</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
            className="group rounded-xl border border-border bg-surface p-6 hover:bg-card hover:shadow-lg transition-all group-hover:shadow-xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 mb-3" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5" fill="current" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" fill="current" opacity="0.55" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" fill="current" opacity="0.55" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" fill="current" />
            </svg>
            <h3 className="font-medium mb-2">Verified Quality</h3>
            <p className="text-sm text-muted-foreground">Every product reviewed and approved</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, type: "spring", stiffness: 300 }}
            className="group rounded-xl border border-border bg-surface p-6 hover:bg-card hover:shadow-lg transition-all group-hover:shadow-xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 mb-3" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <h3 className="font-medium mb-2">Secure Downloads</h3>
            <p className="text-sm text-muted-foreground">Protected, private file delivery</p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
