const STATS = [
  { value: "4200+", label: "Wypolerowanych aut" },
  { value: "11 lat", label: "Na rynku" },
  { value: "4.9★", label: "Ocena klientów" },
  { value: "24h", label: "Express na telefon" },
]

export function StatsBar() {
  return (
    <section className="hazard-stripes border-y-2 border-black">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-black md:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center justify-center bg-background px-4 py-6 text-center"
          >
            <span className="font-display text-4xl tracking-wide text-primary md:text-5xl">
              {s.value}
            </span>
            <span className="mt-1 font-sans text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
