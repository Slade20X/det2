"use client"

import { Star, Navigation } from "lucide-react"

export function HudOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 hidden md:block">
      {/* Top-right: cash + wanted stars, GTA HUD style */}
      <div className="absolute right-4 top-4 flex flex-col items-end gap-1.5">
        <div className="rounded-sm bg-black/70 px-3 py-1 font-mono text-lg font-bold tracking-tight text-primary tabular-nums">
          $1.250.000
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={
                i < 4
                  ? "size-5 fill-accent text-accent drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]"
                  : "size-5 text-muted-foreground/40"
              }
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          poziom czystości
        </span>
      </div>

      {/* Bottom-left: minimap blip */}
      <div className="absolute bottom-4 left-4">
        <div className="relative size-28 overflow-hidden rounded-full border-2 border-black bg-secondary shadow-[0_0_0_3px_rgba(0,0,0,0.6)]">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(90deg,var(--border)_1px,transparent_1px),linear-gradient(var(--border)_1px,transparent_1px)] [background-size:14px_14px]" />
          <div className="absolute left-1/2 top-1/2 h-10 w-1 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-primary/70" />
          <div className="absolute left-1/2 top-1/2 h-1 w-12 -translate-x-1/2 -translate-y-1/2 -rotate-12 bg-primary/70" />
          <Navigation
            className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 fill-accent text-accent"
            aria-hidden="true"
          />
        </div>
        <span className="mt-1 block text-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          studio · los santos
        </span>
      </div>
    </div>
  )
}
