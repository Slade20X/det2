import Image from "next/image"
import { Star } from "lucide-react"

export function Hero() {
  return (
    <section className="scanlines relative overflow-hidden border-b-2 border-black/60">
      {/* Sky gradient backdrop, GTA Los Santos sunset */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_120%_at_70%_-10%,oklch(0.32_0.08_60)_0%,var(--background)_55%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-[1.1fr_1fr] md:px-8 md:py-20">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 bg-accent px-3 py-1 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground">
            <Star className="size-3 fill-current" /> Auto Detailing · Est. 2013
          </span>

          <h1 className="mt-5 font-display text-6xl leading-[0.86] tracking-wide text-stamp sm:text-7xl md:text-8xl">
            TWOJA BRYKA
            <br />
            <span className="text-primary">JAK Z SALONU</span>
          </h1>

          <p className="mt-6 max-w-md font-sans text-lg leading-relaxed text-muted-foreground">
            Korekta lakieru, powłoki ceramiczne i detailing wnętrza na poziomie,
            którego nie powstydziłby się żaden gangster z Los Santos. Wjeżdżasz
            brudny — wyjeżdżasz jak milioner.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cennik"
              className="bg-primary px-6 py-3 font-display text-2xl tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              ZOBACZ PAKIETY
            </a>
            <a
              href="#galeria"
              className="border-2 border-foreground px-6 py-3 font-display text-2xl tracking-wide text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              GALERIA ROBÓT
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden border-4 border-black shadow-[8px_8px_0_rgba(0,0,0,0.6)]">
            <Image
              src="/hero-detailer.png"
              alt="Detailer w stylu GTA V polerujący sportowy samochód"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="hazard-stripes absolute inset-x-0 bottom-0 h-3" />
          </div>
          <div className="absolute -bottom-4 -left-4 rotate-[-4deg] bg-accent px-4 py-2 font-display text-xl tracking-wide text-accent-foreground shadow-[4px_4px_0_rgba(0,0,0,0.5)]">
            100% RĘCZNA ROBOTA
          </div>
        </div>
      </div>
    </section>
  )
}
