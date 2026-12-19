"use client"

import { Moon, Sun } from "lucide-react"
import { motion } from "motion/react"

/**
 * Dark/light mode toggle button.
 *
 * UI only for now — functionality is intentionally not implemented yet.
 * When wiring it up, connect it to next-themes (`useTheme`) and persist
 * the choice; the icon crossfade is already prepared below.
 */
export function ThemeToggle() {
  return (
    <motion.button
      type="button"
      aria-label="Toggle theme"
      title="Toggle theme"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="relative grid size-9 place-items-center rounded-lg border border-border bg-background/60 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Sun className="size-4.5 scale-100 rotate-0 transition-all duration-300 dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-4.5 scale-0 rotate-90 transition-all duration-300 dark:scale-100 dark:rotate-0" />
      <span className="sr-only">Toggle theme</span>
    </motion.button>
  )
}
