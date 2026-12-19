import Link from "next/link"

export function Brand() {
  return (
    <Link
      href="/"
      aria-label="PixelMart home"
      className="group flex shrink-0 items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className="relative grid size-8 place-items-center overflow-hidden rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-4.5"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" fill="currentColor" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.55" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.55" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-foreground">
        Pixel<span className="text-primary">Mart</span>
      </span>
    </Link>
  )
}
