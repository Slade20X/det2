import { Droplets, Sparkles, ShieldCheck, Car, Wind, Wrench } from "lucide-react"

const SERVICES = [
  {
    icon: Droplets,
    code: "MISJA 01",
    title: "Mycie detailingowe",
    desc: "Bezpieczna metoda dwóch wiader, dekontaminacja i osuszanie bez rys.",
  },
  {
    icon: Sparkles,
    code: "MISJA 02",
    title: "Korekta lakieru",
    desc: "Usuwamy hologramy, swirle i rysy. Głębia koloru jak prosto z fabryki.",
  },
  {
    icon: ShieldCheck,
    code: "MISJA 03",
    title: "Powłoki ceramiczne",
    desc: "Ochrona do 5 lat, efekt hydrofobowy i lakier, którego nie tknie brud.",
  },
  {
    icon: Car,
    code: "MISJA 04",
    title: "Detailing wnętrza",
    desc: "Pranie tapicerki, skóra, plastiki i dezynfekcja ozonem. Zero zapachów.",
  },
  {
    icon: Wind,
    code: "MISJA 05",
    title: "Renowacja reflektorów",
    desc: "Matowe klosze znów krystaliczne. Lepsze światło i wygląd auta.",
  },
  {
    icon: Wrench,
    code: "MISJA 06",
    title: "Folie ochronne PPF",
    desc: "Niewidzialna tarcza na maskę i zderzaki. Odporna na odpryski.",
  },
]

export function Services() {
  return (
    <section id="uslugi" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-sans text-sm font-bold uppercase tracking-[0.25em] text-accent">
            Wybierz zlecenie
          </span>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-stamp md:text-6xl">
            NASZE <span className="text-primary">USŁUGI</span>
          </h2>
        </div>
        <p className="max-w-sm font-sans text-muted-foreground">
          Każda usługa to osobna misja. Wybierasz cel, my dostarczamy efekt — bez
          gwiazdek poszukiwania.
        </p>
      </div>

      <div className="grid gap-px bg-black sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => {
          const Icon = s.icon
          return (
            <article
              key={s.title}
              className="group relative bg-card p-6 transition-colors hover:bg-secondary"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-12 items-center justify-center border-2 border-primary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {s.code}
                </span>
              </div>
              <h3 className="mt-5 font-display text-3xl tracking-wide">{s.title}</h3>
              <p className="mt-2 font-sans leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
