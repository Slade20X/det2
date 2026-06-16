import { Check } from "lucide-react"

const PACKAGES = [
  {
    name: "STREET",
    price: "299",
    tag: "Na co dzień",
    featured: false,
    features: [
      "Mycie detailingowe 2 wiadra",
      "Dekontaminacja chemiczna",
      "Czyszczenie felg i opon",
      "Woskowanie quick detailer",
      "Odkurzanie wnętrza",
    ],
  },
  {
    name: "HEIST",
    price: "899",
    tag: "Najczęściej wybierany",
    featured: true,
    features: [
      "Wszystko z pakietu STREET",
      "Jednoetapowa korekta lakieru",
      "Powłoka ceramiczna 12 miesięcy",
      "Pełny detailing wnętrza",
      "Renowacja plastików",
      "Dezynfekcja ozonem",
    ],
  },
  {
    name: "KINGPIN",
    price: "1899",
    tag: "Pełen pakiet",
    featured: false,
    features: [
      "Wszystko z pakietu HEIST",
      "Wieloetapowa korekta lakieru",
      "Powłoka ceramiczna 5 lat",
      "Folia PPF na front",
      "Renowacja reflektorów",
      "Door-to-door odbiór auta",
    ],
  },
]

export function Pricing() {
  return (
    <section id="cennik" className="border-y-2 border-black/60 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="mb-12 text-center">
          <span className="font-sans text-sm font-bold uppercase tracking-[0.25em] text-accent">
            Cennik
          </span>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-stamp md:text-6xl">
            WYBIERZ <span className="text-primary">PAKIET</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-sans text-muted-foreground">
            Ceny od. Finalna wycena po obejrzeniu auta — bez ukrytych prowizji,
            bez naciągania.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <article
              key={p.name}
              className={[
                "relative flex flex-col border-4 bg-card p-6 shadow-[6px_6px_0_rgba(0,0,0,0.5)]",
                p.featured
                  ? "border-primary lg:-translate-y-4"
                  : "border-black",
              ].join(" ")}
            >
              {p.featured && (
                <span className="clip-tag absolute -top-4 right-4 bg-accent px-3 py-1 font-sans text-xs font-bold uppercase tracking-widest text-accent-foreground">
                  Bestseller
                </span>
              )}
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                {p.tag}
              </span>
              <h3 className="mt-1 font-display text-5xl tracking-wide">
                {p.name}
              </h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="font-mono text-2xl font-bold text-primary">
                  od
                </span>
                <span className="font-display text-6xl leading-none text-primary">
                  {p.price}
                </span>
                <span className="mb-1 font-mono text-xl font-bold text-primary">
                  zł
                </span>
              </div>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-sans text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#kontakt"
                className={[
                  "mt-8 inline-flex items-center justify-center px-5 py-3 font-display text-2xl tracking-wide transition-transform hover:-translate-y-0.5",
                  p.featured
                    ? "bg-primary text-primary-foreground"
                    : "border-2 border-foreground text-foreground hover:bg-foreground hover:text-background",
                ].join(" ")}
              >
                ZAMÓW
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
