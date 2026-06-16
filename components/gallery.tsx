import Image from "next/image"

const SHOTS = [
  {
    src: "/car-glossy.png",
    alt: "Wypolerowany czarny sportowy samochód",
    title: "Korekta + ceramika",
    sub: "BMW M4",
  },
  {
    src: "/interior-clean.png",
    alt: "Wyczyszczone wnętrze samochodu",
    title: "Detailing wnętrza",
    sub: "Audi RS6",
  },
  {
    src: "/hero-detailer.png",
    alt: "Detailer przy pracy",
    title: "Pełen pakiet KINGPIN",
    sub: "Mercedes AMG",
  },
]

export function Gallery() {
  return (
    <section id="galeria" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="mb-10">
        <span className="font-sans text-sm font-bold uppercase tracking-[0.25em] text-accent">
          Akta z roboty
        </span>
        <h2 className="mt-2 font-display text-5xl tracking-wide text-stamp md:text-6xl">
          GALERIA <span className="text-primary">EFEKTÓW</span>
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SHOTS.map((shot, i) => (
          <figure
            key={shot.title}
            className={[
              "group relative aspect-[4/3] overflow-hidden border-4 border-black shadow-[6px_6px_0_rgba(0,0,0,0.5)]",
              i === 0 ? "md:col-span-2 md:aspect-[16/9]" : "",
            ].join(" ")}
          >
            <Image
              src={shot.src || "/placeholder.svg"}
              alt={shot.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/90 to-transparent p-4">
              <span className="font-display text-2xl tracking-wide text-foreground">
                {shot.title}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                {shot.sub}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
